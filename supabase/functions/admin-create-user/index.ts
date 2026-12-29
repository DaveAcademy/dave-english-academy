// Lets an already-authenticated administrator create a teacher or student
// login account with a randomly generated password. Never creates an
// 'administrator' account — that only happens once, via the First-Time
// Setup bootstrap flow (claim_first_admin RPC).

import { createClient } from "jsr:@supabase/supabase-js@2";
import { validateTeacherLevels } from "./validateLevels.ts";

const ALLOWED_ORIGINS = [
  "https://dave-english-academy.vercel.app",
  "http://localhost:5173",
];

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  // Vercel preview deployments for this project, e.g.
  // https://dave-english-academy-<hash>-student-management-system2.vercel.app
  return /^https:\/\/dave-english-academy-[a-z0-9]+-student-management-system2\.vercel\.app$/.test(
    origin,
  );
}

function corsHeaders(origin: string | null): HeadersInit {
  return {
    "Access-Control-Allow-Origin": isAllowedOrigin(origin) ? origin! : "",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

function randomPassword(length = 16): string {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*";
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("Origin");

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, origin);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return json({ error: "Missing Authorization header" }, 401, origin);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;

  // New-API-keys model (platform injects named-key JSON objects alongside the
  // legacy variables). Prefer the named publishable/secret keys; fall back to
  // the legacy variables until they are deactivated, so this function works
  // identically before, during, and after the API-key migration.
  const publishableKeys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") ?? "{}");
  const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
  const anonKey = publishableKeys["default"] ?? Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceRoleKey = secretKeys["default"] ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  // Scoped to the caller's own JWT — used ONLY to check is_admin(), never
  // to perform the privileged create-user call below.
  const callerClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });

  const { data: isAdminResult, error: isAdminError } = await callerClient.rpc(
    "is_admin",
  );

  // Fail closed: any error, null, or non-true result is a denial.
  if (isAdminError || isAdminResult !== true) {
    return json({ error: "Forbidden" }, 403, origin);
  }

  let body: { email?: string; full_name?: string; role?: string; student_id?: number; levels?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400, origin);
  }

  const { email, full_name } = body;
  const role = body.role;
  const studentId = role === "student" ? body.student_id : undefined;

  // Optional class levels for newly created teachers only. Omitted means
  // no assignments - never an automatic grant. Levels on a student (or
  // any other role) payload are rejected so a misbuilt client cannot
  // silently mis-provision an account.
  if (role !== "teacher" && body.levels !== undefined) {
    return json({ error: "levels is only accepted for role 'teacher'." }, 400, origin);
  }
  const levelsCheck = role === "teacher"
    ? validateTeacherLevels(body.levels)
    : { ok: true as const, levels: [] as never[] };
  if (!levelsCheck.ok) {
    return json({ error: levelsCheck.error }, 400, origin);
  }

  if (!email || typeof email !== "string") {
    return json({ error: "email is required" }, 400, origin);
  }
  if (!["teacher", "student"].includes(role ?? "")) {
    return json({ error: "role must be 'teacher' or 'student'" }, 400, origin);
  }
  if (studentId !== undefined && !Number.isSafeInteger(studentId)) {
    return json({ error: "student_id must be an integer" }, 400, origin);
  }

  const password = randomPassword();

  const adminClient = createClient(supabaseUrl, serviceRoleKey);

  const { data: created, error: createError } = await adminClient.auth.admin
    .createUser({
      email,
      password,
      email_confirm: true,
      // Only cosmetic identity data goes in user_metadata: it is
      // caller-forgeable on the public signup endpoint, so the signup
      // trigger (migration 20261216000000) seats every new account as
      // 'student' no matter what is stored here. The requested role is
      // applied below through the trusted service-role profiles update,
      // which the role-escalation trigger recognises as a genuine
      // server-side provisioning request.
      user_metadata: { full_name: full_name ?? "" },
      // Immutable recovery evidence (service-role-only app_metadata): the
      // student row this login was provisioned for. Students cannot read or
      // modify app_metadata; self-claim-student reads it server-side and only
      // links when it identifies exactly one eligible unlinked student.
      ...(role === "student" && studentId !== undefined ? { app_metadata: { student_id: studentId } } : {}),
    });

  if (createError) {
    const status = createError.status === 422 || /already registered/i.test(createError.message)
      ? 409
      : 400;
    return json({ error: createError.message }, status, origin);
  }

  // Assign the requested role through the trusted server-side path: the
  // signup trigger seats every account as 'student' (signup metadata is
  // caller-forgeable), so privileged roles are applied by this
  // service-role profiles update. prevent_role_escalation() allows it only
  // for verified service-role requests - never for client keys.
  if (created.user && role !== "student") {
    const { error: roleError, count: roleCount } = await adminClient
      .from("profiles")
      .update({ role }, { count: "exact" })
      .eq("id", created.user.id);

    if (roleError || roleCount === 0) {
      // Same convention as the warnings below: the login already exists,
      // so report success-with-warning instead of failing blindly. The
      // account keeps the student role until this is retried/fixed, which
      // fails closed - no privileged role is ever granted by accident.
      return json(
        {
          email: created.user.email ?? email,
          password,
          full_name: full_name ?? "",
          role: "student",
          roleWarning: "Account created, but assigning the " + role + " role failed" +
            (roleError ? " (" + roleError.message + ")" : " (profile row not found)") +
            ". The account currently has the student role - assign it in Settings or delete and recreate the account.",
        },
        200,
        origin,
      );
    }
  }

  // Invariant: every student-role login must end up pointing at exactly one
  // students row, created here if the caller didn't pick an existing one -
  // never left to a later, optional, manual step. There is no other path
  // in the app that can link an already-created orphaned account.
  if (role === "student" && created.user) {
    if (studentId !== undefined) {
      const { error: linkError, count } = await adminClient
        .from("students")
        .update({ profile_id: created.user.id }, { count: "exact" })
        .eq("id", studentId)
        .is("profile_id", null);

      if (linkError || count === 0) {
        // The login account already exists at this point - don't fail the
        // whole request, just report that linking didn't happen so the
        // admin can retry linking separately rather than losing the account.
        return json(
          {
            email: created.user.email ?? email,
            password,
            full_name: full_name ?? "",
            role,
            linkWarning: "Account created, but linking to that student failed (it may already be linked).",
          },
          200,
          origin,
        );
      }
    } else {
      // No existing roster row selected - create one instead of leaving
      // the login unlinked. level/payment_deadline take safe placeholder
      // defaults; monthly_fee/status/join_date fall back to their own
      // table defaults. Same shape as StudentForm's "Add Student" - an
      // admin can edit these afterward via the Students page.
      const { data: newStudent, error: createStudentError } = await adminClient
        .from("students")
        .insert({
          real_name: full_name,
          level: "A",
          payment_deadline: 1,
          profile_id: created.user.id,
        })
        .select("id")
        .single();

      if (createStudentError) {
        return json(
          {
            email: created.user.email ?? email,
            password,
            full_name: full_name ?? "",
            role,
            linkWarning: "Account created, but the student record could not be created automatically: " +
              createStudentError.message,
          },
          200,
          origin,
        );
      }

      // Stamp the same immutable recovery evidence for auto-created roster
      // rows. The account is already linked here; this only preserves the
      // association so a later-unlinked row can still be recovered exactly.
      const { error: evidenceError } = await adminClient.auth.admin.updateUserById(created.user.id, {
        app_metadata: { student_id: newStudent.id },
      });
      if (evidenceError) {
        return json(
          {
            email: created.user.email ?? email,
            password,
            full_name: full_name ?? "",
            role,
            claimWarning: "Account and student record are linked, but the recovery evidence could not be saved: " +
              evidenceError.message,
          },
          200,
          origin,
        );
      }
    }
  }

  // Teacher level assignments (migration 0017/0135): without a row here the
  // new teacher can neither save nor view attendance. Insert exactly the
  // explicitly requested levels - empty means none. Upsert on the unique
  // pair makes retries safe (no duplicate rows, ever).
  const assignedLevels: string[] = [];
  if (role === "teacher" && created.user && levelsCheck.levels.length > 0) {
    const { error: levelsError } = await adminClient
      .from("teacher_group_assignments")
      .upsert(
        levelsCheck.levels.map((level) => ({ teacher_id: created.user!.id, level })),
        { onConflict: "teacher_id,level", ignoreDuplicates: true },
      );
    if (levelsError) {
      // Same convention as student linkWarning below: the login already
      // exists, so report success-with-warning rather than failing blindly
      // or pretending the teacher is fully provisioned.
      return json(
        {
          email: created.user.email ?? email,
          password,
          full_name: full_name ?? "",
          role,
          levels: assignedLevels,
          levelsWarning: "Account created, but level assignments failed (" +
            levelsError.message +
            "). Assign levels in Settings → Teacher level assignments, or the teacher cannot take attendance.",
        },
        200,
        origin,
      );
    }
    assignedLevels.push(...levelsCheck.levels);
  }

  return json(
    {
      email: created.user?.email ?? email,
      password,
      full_name: full_name ?? "",
      role,
      ...(role === "teacher" ? { levels: assignedLevels } : {}),
    },
    200,
    origin,
  );
});
