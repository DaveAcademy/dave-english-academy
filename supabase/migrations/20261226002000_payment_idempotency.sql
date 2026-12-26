-- Payment idempotency (staging-first). Prevents duplicate payments on retry/double submit.
-- Existing rows unaffected. No policy/financial rule changes.

alter table public.payment_transactions
  add column if not exists idempotency_key uuid;

create unique index if not exists payment_transactions_idempotency_key_uidx
  on public.payment_transactions(idempotency_key)
  where idempotency_key is not null;

-- Replace old 10-arg signature (no idempotency key) with 11-arg version (defaulted).
drop function if exists public.record_student_payment(bigint,numeric,text,text,timestamp with time zone,uuid,date,date,text,text);

create or replace function public.record_student_payment(
  p_student_id bigint,
  p_amount numeric,
  p_transaction_type text,
  p_payment_method text default null,
  p_paid_at timestamp with time zone default null,
  p_created_by uuid default null,
  p_covers_period_start date default null,
  p_covers_period_end date default null,
  p_reference_number text default null,
  p_notes text default null,
  p_idempotency_key uuid default null
)
returns date
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_join_date date;
  v_semester_start_date date;
  v_paid_through_date date;
  v_billing_day integer;
  v_anchor date;
  v_new_paid_through date;
  v_paid_at timestamptz;
  v_existing public.payment_transactions%rowtype;
  v_inserted_id bigint;
begin
  if not public.is_admin() then
    raise exception 'Only administrators can record payments.' using errcode = '42501';
  end if;

  if p_amount is null or p_amount <= 0 then
    raise exception 'Amount must be positive.' using errcode = '23514';
  end if;

  if p_student_id is null then
    raise exception 'Student id is required.' using errcode = '23502';
  end if;

  select s.join_date, s.semester_start_date, s.paid_through_date, s.payment_deadline
    into v_join_date, v_semester_start_date, v_paid_through_date, v_billing_day
    from public.students s
    where s.id = p_student_id;

  if not found then
    raise exception 'Student % not found', p_student_id using errcode = 'P0002';
  end if;

  if p_idempotency_key is not null then
    select * into v_existing
    from public.payment_transactions
    where idempotency_key = p_idempotency_key
    limit 1;

    if found then
      if v_existing.student_id is distinct from p_student_id
        or v_existing.amount is distinct from p_amount
        or v_existing.transaction_type is distinct from p_transaction_type
        or v_existing.payment_method is distinct from p_payment_method
        or v_existing.covers_period_start is distinct from p_covers_period_start
        or v_existing.covers_period_end is distinct from p_covers_period_end
        or v_existing.reference_number is distinct from p_reference_number
        or v_existing.notes is distinct from p_notes
      then
        raise exception 'Idempotency key reused with different payment parameters.' using errcode = '23505';
      end if;
      -- Same request retry: do not create duplicate or mutate paid_through.
      return (select paid_through_date from public.students where id = p_student_id);
    end if;
  end if;

  -- Explicit anchor: existing paid_through has priority.
  if v_paid_through_date is not null then
    v_anchor := v_paid_through_date;
  else
    v_anchor := coalesce(v_semester_start_date, v_join_date);
  end if;

  v_new_paid_through := public.next_billing_date(v_anchor, v_billing_day);
  v_paid_at := coalesce(p_paid_at, now());

  insert into public.payment_transactions (
    student_id, amount, transaction_type, payment_method,
    covers_period_start, covers_period_end, paid_at,
    reference_number, notes, created_by, source, idempotency_key
  ) values (
    p_student_id, p_amount, p_transaction_type, p_payment_method,
    p_covers_period_start, p_covers_period_end, v_paid_at,
    p_reference_number, p_notes, p_created_by, 'manual', p_idempotency_key
  )
  on conflict (idempotency_key) where idempotency_key is not null do nothing
  returning id into v_inserted_id;

  if v_inserted_id is null and p_idempotency_key is not null then
    -- Concurrent request won the unique index race; validate and return idempotently.
    select * into v_existing from public.payment_transactions where idempotency_key = p_idempotency_key limit 1;
    if found then
      if v_existing.student_id is distinct from p_student_id
        or v_existing.amount is distinct from p_amount
        or v_existing.transaction_type is distinct from p_transaction_type
        or v_existing.payment_method is distinct from p_payment_method
        or v_existing.covers_period_start is distinct from p_covers_period_start
        or v_existing.covers_period_end is distinct from p_covers_period_end
        or v_existing.reference_number is distinct from p_reference_number
        or v_existing.notes is distinct from p_notes
      then
        raise exception 'Idempotency key reused with different payment parameters.' using errcode = '23505';
      end if;
    end if;
    return (select paid_through_date from public.students where id = p_student_id);
  end if;

  update public.students
    set paid_through_date = v_new_paid_through
    where id = p_student_id;

  return v_new_paid_through;
end;
$function$;

-- Keep existing callers working (old 10-arg signature). New callers pass idempotency key.
grant execute on function public.record_student_payment(bigint,numeric,text,text,timestamp with time zone,uuid,date,date,text,text,uuid) to authenticated, service_role;
revoke all on function public.record_student_payment(bigint,numeric,text,text,timestamp with time zone,uuid,date,date,text,text,uuid) from public, anon;
