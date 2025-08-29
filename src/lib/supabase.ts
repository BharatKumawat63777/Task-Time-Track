import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Task = {
  id: string
  user_id: string
  title: string
  description: string
  status: 'pending' | 'in_progress' | 'completed'
  created_at: string
  updated_at: string
}

export type TimeLog = {
  id: string
  user_id: string
  task_id: string
  start_time: string
  end_time: string | null
  duration_seconds: number
  created_at: string
}

export type TaskWithTimeLogs = Task & {
  time_logs: TimeLog[]
  total_time: number
  active_log?: TimeLog
}