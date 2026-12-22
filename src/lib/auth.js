import { supabase, supabaseConfigured } from './supabaseClient';

function requireConfig() {
  if (!supabaseConfigured) throw new Error('Authentication is unavailable because Supabase is not configured.');
}

export async function signUp({ email, password, fullName }) {
  requireConfig();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) throw error;
  return data; // { user, session } - session is null if email confirmation is required
}

export async function signInWithPassword({ email, password }) {
  requireConfig();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  if (!supabaseConfigured) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  if (!supabaseConfigured) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function onAuthStateChange(callback) {
  if (!supabaseConfigured) return { unsubscribe() {} };
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session));
  return data.subscription;
}

export async function getProfile(userId) {
  requireConfig();
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) throw error;
  return data;
}

export async function claimFirstAdmin() {
  requireConfig();
  const { error } = await supabase.rpc('claim_first_admin');
  if (error) throw error;
}

export async function isSetupComplete() {
  if (!supabaseConfigured) return true;
  const { data, error } = await supabase.rpc('is_setup_complete');
  if (error) throw error;
  return data === true;
}
