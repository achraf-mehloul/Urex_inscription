/*
  # REX Club Database Schema

  ## Overview
  Complete database structure for REX Club management system with multi-language support,
  member management, branches, notifications, and messaging.

  ## New Tables

  ### 1. `admins`
  Admin user accounts with authentication
  - `id` (uuid, primary key) - Unique admin identifier
  - `full_name` (text) - Admin's full name
  - `email` (text, unique) - Login email
  - `password` (text) - Hashed password
  - `avatar` (text, nullable) - Avatar URL
  - `role` (text) - Admin role (super_admin, admin, moderator)
  - `created_at` (timestamptz) - Account creation timestamp
  
  ### 2. `branches`
  Club branches/departments
  - `id` (uuid, primary key) - Unique branch identifier
  - `name_en` (text) - Branch name in English
  - `name_ar` (text) - Branch name in Arabic
  - `description_en` (text, nullable) - Description in English
  - `description_ar` (text, nullable) - Description in Arabic
  - `supervisor_id` (uuid, nullable) - Reference to supervising member
  - `created_at` (timestamptz) - Branch creation timestamp
  
  ### 3. `members`
  Club members with full profile data
  - `id` (uuid, primary key) - Unique member identifier
  - `serial_number` (text, unique) - Auto-generated serial ID
  - `full_name` (text) - Member's full name
  - `birth_date` (date) - Date of birth
  - `birth_place` (text) - Place of birth
  - `university_id` (text, nullable) - University ID number
  - `email` (text, unique) - Contact email
  - `phone` (text) - Phone number
  - `major` (text) - Study major/department
  - `branch_id` (uuid) - Foreign key to branches
  - `skills` (text[]) - Array of skills/tags
  - `join_reason` (text) - Why they want to join
  - `card_image_url` (text, nullable) - URL to uploaded student card
  - `qr_code` (text) - Generated QR code data
  - `status` (text) - Member status (pending, active, inactive)
  - `created_at` (timestamptz) - Registration timestamp
  
  ### 4. `notifications`
  System notifications and alerts
  - `id` (uuid, primary key) - Unique notification identifier
  - `title_en` (text) - Notification title in English
  - `title_ar` (text) - Notification title in Arabic
  - `message_en` (text) - Message in English
  - `message_ar` (text) - Message in Arabic
  - `type` (text) - Notification type (info, success, warning, error)
  - `is_read` (boolean) - Read status
  - `admin_id` (uuid, nullable) - Target admin (null = broadcast)
  - `created_at` (timestamptz) - Creation timestamp
  
  ### 5. `messages`
  Internal messaging between admins
  - `id` (uuid, primary key) - Unique message identifier
  - `sender_id` (uuid) - Foreign key to admins (sender)
  - `receiver_id` (uuid, nullable) - Foreign key to admins (null = broadcast)
  - `content` (text) - Message content
  - `is_read` (boolean) - Read status
  - `created_at` (timestamptz) - Message timestamp
  
  ### 6. `settings`
  Global system settings
  - `id` (uuid, primary key) - Single row identifier
  - `club_name_en` (text) - Club name in English
  - `club_name_ar` (text) - Club name in Arabic
  - `logo_url` (text) - Logo image URL
  - `background_video_url` (text) - Background video URL
  - `default_theme` (text) - Default theme (light/dark)
  - `default_language` (text) - Default language (en/ar)
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  
  All tables have RLS enabled with appropriate policies:
  - Public can register as members
  - Only authenticated admins can manage data
  - Members can view their own data via QR code
*/

-- Create admins table
CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  avatar text,
  role text NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator')),
  created_at timestamptz DEFAULT now()
);

-- Create branches table
CREATE TABLE IF NOT EXISTS branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en text NOT NULL,
  name_ar text NOT NULL,
  description_en text,
  description_ar text,
  supervisor_id uuid,
  created_at timestamptz DEFAULT now()
);

-- Create members table
CREATE TABLE IF NOT EXISTS members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  serial_number text UNIQUE NOT NULL,
  full_name text NOT NULL,
  birth_date date NOT NULL,
  birth_place text NOT NULL,
  university_id text,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  major text NOT NULL,
  branch_id uuid REFERENCES branches(id) ON DELETE SET NULL,
  skills text[] DEFAULT '{}',
  join_reason text NOT NULL,
  card_image_url text,
  qr_code text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('pending', 'active', 'inactive')),
  created_at timestamptz DEFAULT now()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ar text NOT NULL,
  message_en text NOT NULL,
  message_ar text NOT NULL,
  type text NOT NULL DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
  is_read boolean DEFAULT false,
  admin_id uuid REFERENCES admins(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid REFERENCES admins(id) ON DELETE CASCADE NOT NULL,
  receiver_id uuid REFERENCES admins(id) ON DELETE CASCADE,
  content text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create settings table (single row)
CREATE TABLE IF NOT EXISTS settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  club_name_en text NOT NULL DEFAULT 'REX Club',
  club_name_ar text NOT NULL DEFAULT 'نادي ريكس',
  logo_url text,
  background_video_url text,
  default_theme text NOT NULL DEFAULT 'dark' CHECK (default_theme IN ('light', 'dark')),
  default_language text NOT NULL DEFAULT 'en' CHECK (default_language IN ('en', 'ar')),
  updated_at timestamptz DEFAULT now()
);

-- Add supervisor foreign key after members table exists
ALTER TABLE branches ADD CONSTRAINT fk_supervisor 
  FOREIGN KEY (supervisor_id) REFERENCES members(id) ON DELETE SET NULL;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_members_branch ON members(branch_id);
CREATE INDEX IF NOT EXISTS idx_members_email ON members(email);
CREATE INDEX IF NOT EXISTS idx_members_serial ON members(serial_number);
CREATE INDEX IF NOT EXISTS idx_notifications_admin ON notifications(admin_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver ON messages(receiver_id);

-- Enable Row Level Security
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for admins table
CREATE POLICY "Admins can view all admin accounts"
  ON admins FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Super admins can insert new admins"
  ON admins FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.id = auth.uid()
      AND admins.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can update admin accounts"
  ON admins FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.id = auth.uid()
      AND admins.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can delete admin accounts"
  ON admins FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.id = auth.uid()
      AND admins.role = 'super_admin'
    )
  );

-- RLS Policies for branches table
CREATE POLICY "Anyone can view branches"
  ON branches FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage branches"
  ON branches FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins WHERE admins.id = auth.uid()
    )
  );

-- RLS Policies for members table
CREATE POLICY "Anyone can view active members"
  ON members FOR SELECT
  TO anon, authenticated
  USING (status = 'active');

CREATE POLICY "Anyone can register as member"
  ON members FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Admins can view all members"
  ON members FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins WHERE admins.id = auth.uid()
    )
  );

CREATE POLICY "Admins can update members"
  ON members FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins WHERE admins.id = auth.uid()
    )
  );

CREATE POLICY "Admins can delete members"
  ON members FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins WHERE admins.id = auth.uid()
    )
  );

-- RLS Policies for notifications table
CREATE POLICY "Admins can view their notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (
    admin_id = auth.uid() OR admin_id IS NULL
  );

CREATE POLICY "Admins can create notifications"
  ON notifications FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins WHERE admins.id = auth.uid()
    )
  );

CREATE POLICY "Admins can update their notifications"
  ON notifications FOR UPDATE
  TO authenticated
  USING (admin_id = auth.uid() OR admin_id IS NULL);

-- RLS Policies for messages table
CREATE POLICY "Admins can view their messages"
  ON messages FOR SELECT
  TO authenticated
  USING (
    sender_id = auth.uid() OR receiver_id = auth.uid() OR receiver_id IS NULL
  );

CREATE POLICY "Admins can send messages"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Admins can update their received messages"
  ON messages FOR UPDATE
  TO authenticated
  USING (receiver_id = auth.uid());

-- RLS Policies for settings table
CREATE POLICY "Anyone can view settings"
  ON settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can update settings"
  ON settings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins WHERE admins.id = auth.uid()
    )
  );

-- Insert default settings row
INSERT INTO settings (club_name_en, club_name_ar, default_theme, default_language)
VALUES ('REX Club', 'نادي ريكس', 'dark', 'en')
ON CONFLICT DO NOTHING;

-- Function to generate serial numbers
CREATE OR REPLACE FUNCTION generate_serial_number()
RETURNS text AS $$
DECLARE
  new_serial text;
  counter int;
BEGIN
  SELECT COUNT(*) + 1 INTO counter FROM members;
  new_serial := 'REX' || LPAD(counter::text, 6, '0');
  RETURN new_serial;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate serial number
CREATE OR REPLACE FUNCTION set_serial_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.serial_number IS NULL OR NEW.serial_number = '' THEN
    NEW.serial_number := generate_serial_number();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER members_serial_trigger
  BEFORE INSERT ON members
  FOR EACH ROW
  EXECUTE FUNCTION set_serial_number();