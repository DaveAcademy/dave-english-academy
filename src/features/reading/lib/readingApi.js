import { supabase } from '../../../lib/supabaseClient';

export async function getReadingLibrary() {
  const { data, error } = await supabase.rpc('get_reading_library');
  if (error) throw error;
  return data;
}

export async function getReadingExercise(exerciseId) {
  const { data, error } = await supabase.rpc('get_reading_exercise', { p_exercise_id: exerciseId });
  if (error) throw error;
  return data;
}

export async function startReadingAttempt(exerciseId) {
  const { data, error } = await supabase.rpc('start_reading_attempt', { p_exercise_id: exerciseId });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}

export async function saveReadingAnswer(attemptId, questionId, answer) {
  const { error } = await supabase.rpc('save_reading_answer', {
    p_attempt_id: attemptId,
    p_question_id: questionId,
    p_answer: answer,
  });
  if (error) throw error;
  return true;
}

export async function submitReadingAttempt(attemptId) {
  const { data, error } = await supabase.rpc('submit_reading_attempt', { p_attempt_id: attemptId });
  if (error) throw error;
  return data;
}

export async function getReadingAttempt(attemptId) {
  const { data, error } = await supabase.rpc('get_reading_attempt', { p_attempt_id: attemptId });
  if (error) throw error;
  return data;
}

export async function listMyReadingAttempts(exerciseId) {
  const { data, error } = await supabase.rpc('list_my_reading_attempts', { p_exercise_id: exerciseId });
  if (error) throw error;
  return data || [];
}

export async function listReadingStaffOverview() {
  const { data, error } = await supabase.rpc('list_reading_staff_overview');
  if (error) throw error;
  return data;
}

export async function listReadingStaffResults(exerciseId) {
  const { data, error } = await supabase.rpc('list_reading_staff_results', { p_exercise_id: exerciseId });
  if (error) throw error;
  return data;
}
