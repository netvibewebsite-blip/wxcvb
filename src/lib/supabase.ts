import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserProfile = {
  id: string;
  user_id: string;
  capital: number;
  profit_goal: number;
  duration_days: number;
  email: string;
  current_balance: number;
  created_at: string;
  updated_at: string;
};

export type Trade = {
  id: string;
  user_id: string;
  entry_price: number;
  tp1: number;
  tp2: number | null;
  sl: number;
  lot_size: number;
  status: 'pending' | 'tp' | 'sl' | 'closed';
  pair: string;
  created_at: string;
  closed_at: string | null;
};
