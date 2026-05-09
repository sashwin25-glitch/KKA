import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Utility function to log AI fetches if you still want to log them from the frontend.
// Note: If RLS is enabled, the user must have insert privileges on ai_logs.
export async function logAIFetch(prompt: string, response: string, model: string) {
  try {
    await supabase.from('ai_logs').insert([{ prompt, response, model }]);
  } catch (err) {
    console.error('Failed to log AI fetch', err);
  }
}
