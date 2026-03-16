/*
  # Create users profiles and trading data tables
  
  1. New Tables
    - `user_profiles` - Stores user profile information and trading parameters
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `capital` (numeric) - Initial capital
      - `profit_goal` (numeric) - Target profit
      - `duration_days` (integer) - Duration to reach goal
      - `email` (text) - User email
      - `current_balance` (numeric) - Current balance
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `trades` - Records of generated trades
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `entry_price` (numeric)
      - `tp1` (numeric)
      - `tp2` (numeric)
      - `sl` (numeric)
      - `lot_size` (numeric)
      - `status` (text) - 'pending', 'tp', 'sl', 'closed'
      - `pair` (text) - Trading pair (EURUSD)
      - `created_at` (timestamp)
      - `closed_at` (timestamp)
  
  2. Security
    - Enable RLS on both tables
    - Users can only see their own data
*/

-- Create user profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  capital numeric NOT NULL,
  profit_goal numeric NOT NULL,
  duration_days integer NOT NULL,
  email text NOT NULL,
  current_balance numeric NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

-- Create trades table
CREATE TABLE IF NOT EXISTS trades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  entry_price numeric NOT NULL,
  tp1 numeric NOT NULL,
  tp2 numeric,
  sl numeric NOT NULL,
  lot_size numeric NOT NULL,
  status text DEFAULT 'pending',
  pair text DEFAULT 'EURUSD',
  created_at timestamptz DEFAULT now(),
  closed_at timestamptz,
  CONSTRAINT valid_status CHECK (status IN ('pending', 'tp', 'sl', 'closed'))
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE trades ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for user_profiles
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for trades
CREATE POLICY "Users can view own trades"
  ON trades FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own trades"
  ON trades FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own trades"
  ON trades FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_trades_user_id ON trades(user_id);
CREATE INDEX IF NOT EXISTS idx_trades_status ON trades(status);
