// Pure helpers for group management: rosters, transfers, bulk assignment,
// and friendly error mapping. Level and group are independent dimensions -
// these helpers only ever read/plan group_id changes and never touch
// students.level, payments, attendance, exams, or points.

export function studentDisplayName(s) {
  return (s.english_name && s.english_name.trim()) || (s.real_name && s.real_name.trim()) || `#${s.id}`;
}

// The roster of one group, ordered by display name.
export function rosterFor(students, groupId) {
  return students
    .filter((s) => String(s.group_id) === String(groupId))
    .sort((a, b) => studentDisplayName(a).localeCompare(studentDisplayName(b)));
}

export function searchRoster(roster, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return roster;
  return roster.filter((s) => studentDisplayName(s).toLowerCase().includes(q));
}

export function studentsWithoutGroup(students) {
  return students.filter((s) => s.group_id == null || s.group_id === '');
}

// Validates a single transfer before anything is written.
export function planTransfer(students, studentId, targetGroupId) {
  const student = students.find((s) => String(s.id) === String(studentId));
  if (!student) return { ok: false, reason: 'student-not-found' };
  const current = student.group_id == null ? null : String(student.group_id);
  const target = targetGroupId == null ? null : String(targetGroupId);
  if (current === target) return { ok: false, student, reason: 'no-op' };
  return { ok: true, student, currentGroupId: current, targetGroupId: target };
}

// Validates a bulk assignment: dedupes the selection, skips students who
// are already in the destination group, and reports unknown ids - so the
// caller can apply one clean batched update with no partial surprises.
export function planBulkAssignment(students, studentIds, targetGroupId) {
  const target = targetGroupId == null ? null : String(targetGroupId);
  const wanted = [...new Set((studentIds || []).map(String))];
  const assignable = [];
  const alreadyInGroup = [];
  const notFound = [];
  for (const id of wanted) {
    const s = students.find((x) => String(x.id) === id);
    if (!s) { notFound.push(id); continue; }
    const current = s.group_id == null ? null : String(s.group_id);
    if (current === target) { alreadyInGroup.push(s); continue; }
    assignable.push(s);
  }
  return { assignable, alreadyInGroup, notFound, targetGroupId: target };
}

// Maps a raw Supabase/Postgres error to a stable, UI-friendly kind.
export function friendlyGroupError(err) {
  const msg = String((err && err.message) || err || '');
  const code = err && err.code;
  if (code === '23505' || /duplicate key|unique constraint/i.test(msg)) return 'duplicate';
  if (code === '42501' || /permission|row-level security/i.test(msg)) return 'permission';
  return 'unknown';
}

export function groupStudentCount(students, groupId) {
  let n = 0;
  for (const s of students) if (String(s.group_id ?? '') === String(groupId)) n += 1;
  return n;
}

export function summarizeGroups(groups, students) {
  // Only Active-status students are counted. Academy Levels are
  // students.level cohorts (distinct levels among active students);
  // custom groups are rows in the groups table. Total/Active headline
  // counts combine both kinds of group, while assigned counts each
  // student once (level OR custom group) to avoid double-counting.
  const actives = students.filter((s) => s.status === 'Active');
  const levels = new Set();
  let assigned = 0;
  for (const s of actives) {
    const lvl = s.level == null || s.level === '' ? null : String(s.level);
    const hasGroup = s.group_id != null && s.group_id !== '';
    if (lvl) levels.add(lvl);
    if (lvl || hasGroup) assigned += 1;
  }
  const customTotal = groups.length;
  const customActive = groups.filter((g) => g.active).length;
  return {
    total: levels.size + customTotal,
    active: levels.size + customActive,
    inactive: customTotal - customActive,
    levelsTotal: levels.size,
    levelsActive: levels.size,
    customTotal,
    customActive,
    assigned,
    ungrouped: actives.length - assigned,
  };
}

export function filterGroups(groups, { query = '', status = 'all' } = {}) {
  const q = query.trim().toLowerCase();
  return groups.filter((g) => {
    if (status === 'active' && !g.active) return false;
    if (status === 'inactive' && g.active) return false;
    if (q && !String(g.name || '').toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortGroups(groups, sortBy, groupStats) {
  const items = [...groups];
  const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''));
  const count = (id) => (groupStats && groupStats[id] && groupStats[id].students) || 0;
  const created = (g) => (g.created_at ? new Date(g.created_at).getTime() : 0);
  switch (sortBy) {
    case 'name_desc': items.sort((a, b) => byName(b, a)); break;
    case 'students_desc': items.sort((a, b) => count(b.id) - count(a.id) || byName(a, b)); break;
    case 'students_asc': items.sort((a, b) => count(a.id) - count(b.id) || byName(a, b)); break;
    case 'created_desc': items.sort((a, b) => created(b) - created(a) || byName(a, b)); break;
    case 'created_asc': items.sort((a, b) => created(a) - created(b) || byName(a, b)); break;
    case 'name_asc':
    default: items.sort(byName); break;
  }
  return items;
}

export function pickRosterIds(roster, selectedIds) {
  const set = new Set((selectedIds || []).map(String));
  return roster.filter((s) => set.has(String(s.id))).map((s) => s.id);
}
