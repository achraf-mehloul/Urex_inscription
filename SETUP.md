# REX Club Setup Guide

## Initial Setup

### 1. Create Your First Admin Account

To create an admin account, you need to:

1. Go to your Supabase Dashboard: https://rxoxqxcqmtdlbvnizncb.supabase.co
2. Navigate to Authentication > Users
3. Click "Add User" and create a new user with:
   - Email: admin@rexclub.com (or your preferred email)
   - Password: Your secure password
   - Confirm email: Check this box

4. Copy the User ID (UUID) from the created user

5. Go to SQL Editor and run this query (replace `YOUR_USER_ID` with the copied UUID):

```sql
INSERT INTO admins (id, full_name, email, role)
VALUES (
  'YOUR_USER_ID',
  'Admin Name',
  'admin@rexclub.com',
  'super_admin'
);
```

### 2. Login to Admin Dashboard

1. Start the development server: `npm run dev`
2. Navigate to: `http://localhost:5173/admin/login`
3. Login with your admin credentials
4. You should now have access to the dashboard!

## Features

### Public Website
- **Home**: Animated landing page with video background
- **About**: Club information and values
- **Branches**: View all available branches
- **Events**: Upcoming events (placeholder)
- **Join Us**: Registration form with OCR support for student cards

### Admin Dashboard
- **Dashboard**: Analytics and statistics
- **Members Management**: View, edit, delete members, export to CSV
- **Branches Management**: Create, edit, delete branches
- **Notifications**: View system notifications

### Key Features
- ✅ Bilingual support (English/Arabic)
- ✅ Dark/Light theme toggle
- ✅ Animated UI with Framer Motion
- ✅ OCR support for student card scanning
- ✅ QR code generation for members
- ✅ Secure admin authentication
- ✅ Row Level Security on all tables
- ✅ Responsive design

## Technology Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **OCR**: Tesseract.js
- **QR Codes**: qrcode library
- **PDF Generation**: jsPDF + html2canvas

## Database Schema

- `admins` - Admin user accounts
- `branches` - Club branches/departments
- `members` - Club members with full profiles
- `notifications` - System notifications
- `messages` - Internal admin messaging
- `settings` - Global system settings

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Notes

- The video background is served from a public CDN (Mixkit)
- All sensitive data is protected with Row Level Security
- Admin authentication is required for dashboard access
- Member registration is public and creates notifications for admins
