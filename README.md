# REX Club Management System

A modern, bilingual web application for managing a university club with an elegant 3D interface, animated video backgrounds, and comprehensive admin features.

## Features

### Public Website
- **Animated Landing Page** with video background and 3D effects
- **Bilingual Support**: Seamless switching between English and Arabic
- **Dark/Light Mode**: Persistent theme preferences
- **Club Information**: About, branches, and events pages
- **Member Registration**:
  - Smart form with OCR support for student ID cards
  - Automatic data extraction from uploaded images
  - QR code generation for digital membership cards
  - Real-time validation and error handling

### Admin Dashboard
- **Analytics Dashboard**: Real-time statistics and insights
- **Members Management**:
  - View, search, and filter members
  - Edit and delete member records
  - Export data to CSV
  - Track member status (active, pending, inactive)
- **Branches Management**:
  - Create and manage club branches
  - Bilingual branch information
  - Assign supervisors
- **Notification System**:
  - Real-time notifications for new registrations
  - Categorized alerts (info, success, warning, error)
  - Mark as read functionality
- **Secure Authentication**: JWT-based admin login with role management

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS with custom animations
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Routing**: React Router v6
- **OCR**: Tesseract.js for ID card scanning
- **QR Codes**: qrcode library
- **PDF Generation**: jsPDF + html2canvas

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`:
```
VITE_SUPABASE_URL=https://rxoxqxcqmtdlbvnizncb.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### First-Time Setup

#### Create Your First Admin Account

1. Visit your Supabase Dashboard: https://supabase.com/dashboard/project/rxoxqxcqmtdlbvnizncb
2. Go to **Authentication > Users**
3. Click **"Add User"** and create:
   - Email: `admin@rexclub.com` (or your preferred email)
   - Password: Your secure password
   - Check "Confirm email"

4. Copy the **User ID (UUID)** from the newly created user

5. Go to **SQL Editor** and run:
```sql
INSERT INTO admins (id, full_name, email, role)
VALUES (
  'YOUR_USER_ID_HERE',
  'Admin Name',
  'admin@rexclub.com',
  'super_admin'
);
```

6. You can now login at: `http://localhost:5173/admin/login`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation with language/theme toggles
│   └── VideoBackground.tsx  # Animated video background
├── contexts/           # React context providers
│   ├── AuthContext.tsx     # Admin authentication
│   ├── LanguageContext.tsx # i18n support
│   └── ThemeContext.tsx    # Dark/light mode
├── lib/
│   └── supabase.ts    # Supabase client and types
├── pages/
│   ├── HomePage.tsx        # Landing page
│   ├── AboutPage.tsx       # About club
│   ├── BranchesPage.tsx    # View branches
│   ├── EventsPage.tsx      # Events listing
│   ├── JoinPage.tsx        # Member registration
│   └── admin/              # Admin dashboard pages
│       ├── LoginPage.tsx
│       ├── DashboardPage.tsx
│       ├── MembersPage.tsx
│       ├── BranchesManagePage.tsx
│       └── NotificationsPage.tsx
├── App.tsx            # Main app with routing
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Database Schema

### Tables
- **admins**: Admin accounts with roles (super_admin, admin, moderator)
- **branches**: Club branches with bilingual names and descriptions
- **members**: Member profiles with complete information
- **notifications**: System-wide notification system
- **messages**: Internal admin messaging (future feature)
- **settings**: Global application settings

### Security
All tables are protected with Row Level Security (RLS):
- Public users can only register as members
- Admins can manage all data
- Members can view their own profiles via QR codes

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript checks
```

## Key Features Explained

### Bilingual Support
The application supports seamless switching between English and Arabic:
- Automatic RTL/LTR layout switching
- Persistent language preference
- All UI text translated
- Database content stored in both languages

### Theme Support
- Light and dark mode with smooth transitions
- Persistent preference across sessions
- Optimized for readability in both modes
- Custom color schemes for glassmorphism effects

### OCR Integration
The registration form includes intelligent OCR:
1. Users upload their student ID card
2. Tesseract.js extracts text automatically
3. System parses and fills form fields
4. Manual override available if extraction fails

### QR Code System
Each member receives a unique QR code:
- Generated during registration
- Links to member profile
- Can be printed on membership cards
- Future feature: Attendance tracking

## Deployment

### Build for Production
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Hosting
The app can be deployed to any static hosting service:
- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages
- Traditional web hosting

Configure the hosting service to:
1. Build command: `npm run build`
2. Output directory: `dist`
3. Node version: 18+

## Security Considerations

- All database operations use Row Level Security
- Admin authentication via Supabase Auth (JWT)
- Passwords are hashed and never exposed
- Input validation on all forms
- CORS properly configured
- Environment variables for sensitive data

## Future Enhancements

Planned features for future releases:
- [ ] Events management system
- [ ] Internal task assignment
- [ ] Member achievement system
- [ ] Attendance tracking via QR codes
- [ ] Email notifications
- [ ] PDF membership card generation
- [ ] Advanced analytics and reports
- [ ] Mobile application
- [ ] File upload for member documents
- [ ] Real-time chat between admins

## Support

For setup issues or questions:
1. Check the SETUP.md file
2. Review the database migrations
3. Verify environment variables
4. Check Supabase dashboard for errors

## License

This project is proprietary software developed for REX Club.

---

**Built with ❤️ for REX Club**
