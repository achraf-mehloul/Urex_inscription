import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Admin = {
  id: string;
  full_name: string;
  email: string;
  avatar?: string;
  role: 'super_admin' | 'admin' | 'moderator';
  created_at: string;
};

export type Branch = {
  id: string;
  name_en: string;
  name_ar: string;
  description_en?: string;
  description_ar?: string;
  supervisor_id?: string;
  created_at: string;
};

export type Member = {
  id: string;
  serial_number: string;
  full_name: string;
  birth_date: string;
  birth_place: string;
  university_id?: string;
  email: string;
  phone: string;
  major: string;
  branch_id: string;
  skills: string[];
  join_reason: string;
  card_image_url?: string;
  qr_code: string;
  status: 'pending' | 'active' | 'inactive';
  created_at: string;
};

export type Notification = {
  id: string;
  title_en: string;
  title_ar: string;
  message_en: string;
  message_ar: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  admin_id?: string;
  created_at: string;
};

export type Message = {
  id: string;
  sender_id: string;
  receiver_id?: string;
  content: string;
  is_read: boolean;
  created_at: string;
};

export type Settings = {
  id: string;
  club_name_en: string;
  club_name_ar: string;
  logo_url?: string;
  background_video_url?: string;
  default_theme: 'light' | 'dark';
  default_language: 'en' | 'ar';
  updated_at: string;
};
