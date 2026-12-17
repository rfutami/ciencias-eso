import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type { FamilyState } from '@/lib/store/family-store';
import type {
  CourseId,
  DifficultyLevel,
  ExerciseAttemptLog,
  Mission,
  StepAttemptRecord,
  StudentProfile,
  SubjectId,
} from '@/types/exercise';

interface ProfileRow {
  id: string;
  role: 'parent' | 'student';
  name: string;
  email: string;
  birth_date: string | null;
  course_id: CourseId | null;
  avatar_id: string;
  parent_id: string | null;
  stars: number;
  streak_days: number;
  created_at: string;
}

interface MissionRow {
  id: string;
  parent_id: string;
  student_id: string;
  subject_id: SubjectId;
  course_id: CourseId;
  topic_id: string;
  level: DifficultyLevel;
  target_count: number;
  completed_count: number;
  due_date: string | null;
  note: string;
  status: 'pending' | 'completed';
  created_at: string;
}

interface AttemptLogRow {
  id: string;
  student_id: string;
  subject_id: SubjectId;
  course_id: CourseId;
  topic_id: string;
  level: DifficultyLevel;
  completed: boolean;
  earned_star: boolean;
  duration_seconds: number;
  steps_log: StepAttemptRecord[];
  created_at: string;
}

export function mapProfileRow(row: ProfileRow): StudentProfile {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    defaultCourse: row.course_id ?? '1BACH',
    stars: row.stars,
    streakDays: row.streak_days,
    email: row.email,
    birthDate: row.birth_date ?? undefined,
    avatarId: row.avatar_id,
    parentId: row.parent_id,
  };
}

export function mapMissionRow(row: MissionRow): Mission {
  return {
    id: row.id,
    studentId: row.student_id,
    subjectId: row.subject_id,
    courseId: row.course_id,
    topicId: row.topic_id,
    level: row.level,
    targetCount: row.target_count,
    completedCount: row.completed_count,
    dueDate: row.due_date ?? '',
    note: row.note,
    status: row.status,
  };
}

export function mapAttemptLogRow(row: AttemptLogRow): ExerciseAttemptLog {
  return {
    id: row.id,
    studentId: row.student_id,
    subjectId: row.subject_id,
    courseId: row.course_id,
    topicId: row.topic_id,
    level: row.level,
    completed: row.completed,
    earnedStar: row.earned_star,
    durationSeconds: row.duration_seconds,
    stepsLog: Array.isArray(row.steps_log) ? row.steps_log : [],
    createdAt: row.created_at,
  };
}

export async function fetchProfile(userId: string): Promise<StudentProfile | null> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data ? mapProfileRow(data as ProfileRow) : null;
}

export async function fetchFamilyStateForParent(parentId: string): Promise<FamilyState> {
  const supabase = getSupabaseBrowserClient();
  const { data: profiles, error: profilesError } = await supabase
    .from('profiles')
    .select('*')
    .eq('parent_id', parentId)
    .eq('role', 'student')
    .order('created_at', { ascending: true });
  if (profilesError) throw profilesError;

  const mappedProfiles = ((profiles ?? []) as ProfileRow[]).map(mapProfileRow);
  const ids = mappedProfiles.map((p) => p.id);
  if (ids.length === 0) {
    return { profiles: mappedProfiles, missions: [], attemptLogs: [] };
  }

  const [missionsRes, logsRes] = await Promise.all([
    supabase
      .from('missions')
      .select('*')
      .in('student_id', ids)
      .order('created_at', { ascending: true }),
    supabase
      .from('attempt_logs')
      .select('*')
      .in('student_id', ids)
      .order('created_at', { ascending: true }),
  ]);
  if (missionsRes.error) throw missionsRes.error;
  if (logsRes.error) throw logsRes.error;

  return {
    profiles: mappedProfiles,
    missions: ((missionsRes.data ?? []) as MissionRow[]).map(mapMissionRow),
    attemptLogs: ((logsRes.data ?? []) as AttemptLogRow[]).map(mapAttemptLogRow),
  };
}

export async function fetchStudentState(studentId: string): Promise<FamilyState> {
  const supabase = getSupabaseBrowserClient();
  const [profileRes, missionsRes, logsRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', studentId).maybeSingle(),
    supabase
      .from('missions')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: true }),
    supabase
      .from('attempt_logs')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: true }),
  ]);
  if (profileRes.error) throw profileRes.error;
  if (missionsRes.error) throw missionsRes.error;
  if (logsRes.error) throw logsRes.error;

  return {
    profiles: profileRes.data ? [mapProfileRow(profileRes.data as ProfileRow)] : [],
    missions: ((missionsRes.data ?? []) as MissionRow[]).map(mapMissionRow),
    attemptLogs: ((logsRes.data ?? []) as AttemptLogRow[]).map(mapAttemptLogRow),
  };
}

export async function createMissionInSupabase(
  parentId: string,
  input: Omit<Mission, 'id' | 'completedCount' | 'status'>
): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from('missions').insert({
    parent_id: parentId,
    student_id: input.studentId,
    subject_id: input.subjectId,
    course_id: input.courseId,
    topic_id: input.topicId,
    level: input.level,
    target_count: input.targetCount,
    due_date: input.dueDate ? input.dueDate : null,
    note: input.note,
  });
  if (error) throw error;
}

function nextStreak(current: number, lastCompletedAt: string | undefined, nowIso: string): number {
  const dayStart = (iso: string) => {
    const d = new Date(iso);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  };
  if (!lastCompletedAt) return 1;
  const diffDays = Math.round((dayStart(nowIso) - dayStart(lastCompletedAt)) / 86_400_000);
  if (diffDays <= 0) return current;
  if (diffDays === 1) return current + 1;
  return 1;
}

export async function recordAttemptInSupabase(
  input: Omit<ExerciseAttemptLog, 'id' | 'createdAt'>
): Promise<void> {
  const supabase = getSupabaseBrowserClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const studentId = user?.id ?? input.studentId;
  const createdAt = new Date().toISOString();

  let previousCompletedAt: string | undefined;
  if (input.completed) {
    const { data: previous } = await supabase
      .from('attempt_logs')
      .select('created_at')
      .eq('student_id', studentId)
      .eq('completed', true)
      .order('created_at', { ascending: false })
      .limit(1);
    previousCompletedAt = (previous?.[0]?.created_at as string | undefined) ?? undefined;
  }

  const { error: insertError } = await supabase.from('attempt_logs').insert({
    student_id: studentId,
    subject_id: input.subjectId,
    course_id: input.courseId,
    topic_id: input.topicId,
    level: input.level,
    completed: input.completed,
    earned_star: input.earnedStar,
    duration_seconds: input.durationSeconds,
    steps_log: input.stepsLog,
    created_at: createdAt,
  });
  if (insertError) throw insertError;

  if (input.completed) {
    const { data: missions } = await supabase
      .from('missions')
      .select('id, completed_count, target_count')
      .eq('status', 'pending')
      .eq('student_id', studentId)
      .eq('subject_id', input.subjectId)
      .eq('topic_id', input.topicId)
      .eq('level', input.level)
      .limit(1);
    const mission = missions?.[0] as
      | { id: string; completed_count: number; target_count: number }
      | undefined;
    if (mission) {
      const completedCount = mission.completed_count + 1;
      await supabase
        .from('missions')
        .update({
          completed_count: completedCount,
          status: completedCount >= mission.target_count ? 'completed' : 'pending',
        })
        .eq('id', mission.id);
    }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('stars, streak_days')
    .eq('id', studentId)
    .maybeSingle();
  if (profile) {
    const current = profile as { stars: number; streak_days: number };
    const stars = current.stars + (input.earnedStar ? 1 : 0);
    const streakDays = input.completed
      ? nextStreak(current.streak_days, previousCompletedAt, createdAt)
      : current.streak_days;
    await supabase.from('profiles').update({ stars, streak_days: streakDays }).eq('id', studentId);
  }
}
