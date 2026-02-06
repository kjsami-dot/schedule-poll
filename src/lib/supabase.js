import { createClient } from '@supabase/supabase-js';

// These come from your .env file
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// If Supabase isn't configured, we'll fall back to localStorage
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// --- Database helper functions ---

// Save a new poll to Supabase (or localStorage fallback)
export async function savePoll(poll) {
  if (supabase) {
    const { error } = await supabase.from('polls').insert(poll);
    if (error) throw new Error(`Failed to save poll: ${error.message}`);
  } else {
    // localStorage fallback for local development
    const polls = JSON.parse(localStorage.getItem('sp_polls') || '{}');
    polls[poll.id] = poll;
    localStorage.setItem('sp_polls', JSON.stringify(polls));
  }
}

// Fetch a poll by ID
export async function fetchPoll(pollId) {
  if (supabase) {
    const { data, error } = await supabase
      .from('polls')
      .select('*')
      .eq('id', pollId)
      .single();
    if (error) return null;
    return data;
  } else {
    const polls = JSON.parse(localStorage.getItem('sp_polls') || '{}');
    return polls[pollId] || null;
  }
}

// Save a vote to a poll
export async function saveVote(vote) {
  if (supabase) {
    const { error } = await supabase.from('votes').insert(vote);
    if (error) throw new Error(`Failed to save vote: ${error.message}`);
  } else {
    const votes = JSON.parse(localStorage.getItem('sp_votes') || '[]');
    votes.push(vote);
    localStorage.setItem('sp_votes', JSON.stringify(votes));
  }
}

// Fetch all votes for a poll
export async function fetchVotes(pollId) {
  if (supabase) {
    const { data, error } = await supabase
      .from('votes')
      .select('*')
      .eq('poll_id', pollId)
      .order('voted_at', { ascending: true });
    if (error) return [];
    return data || [];
  } else {
    const votes = JSON.parse(localStorage.getItem('sp_votes') || '[]');
    return votes.filter((v) => v.poll_id === pollId);
  }
}
