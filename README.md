# TaskTracker Pro

A full-stack task and time tracking application built with React, TypeScript, and Supabase. Features real-time time tracking, task management, and daily productivity summaries.

## 🚀 Features

- **Authentication**: Secure signup/login with Supabase Auth
- **Task Management**: Create, edit, delete, and organize tasks with status tracking
- **Real-Time Time Tracking**: Start/stop timers with live elapsed time display
- **Daily Summaries**: View productivity analytics and completion metrics
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-Time Updates**: Live timer updates and data synchronization

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, TailwindCSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📋 Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tasktracker-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Copy `.env.example` to `.env`
   - Add your Supabase URL and anon key to `.env`

4. **Run database migrations**
   - In your Supabase dashboard, go to SQL Editor
   - Run the migration script from `supabase/migrations/create_tasks_and_time_logs.sql`

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:5173`

## 🏗 Database Schema

### Tables

- **tasks**: Stores user tasks with title, description, status, and timestamps
- **time_logs**: Records time tracking sessions with start/end times and duration

### Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Authenticated access required for all operations

## 📖 Usage

1. **Sign up/Login**: Create an account or sign in with existing credentials
2. **Create Tasks**: Add new tasks with titles and optional descriptions
3. **Track Time**: Start/stop timers for any task to track work sessions
4. **Manage Tasks**: Update task status (Pending, In Progress, Completed)
5. **View Analytics**: Check the dashboard for daily summaries and overall statistics

## 🔒 Security Features

- JWT-based authentication
- Row-level security policies
- User data isolation
- Input validation and sanitization

## 🚀 Deployment

The application can be deployed on any platform that supports Node.js:

- **Netlify**: Connect your Git repository for automatic deployments
- **Vercel**: Import project and deploy with zero configuration
- **Railway**: One-click deployment with automatic HTTPS

### Environment Variables for Production

Make sure to set these environment variables in your deployment platform:

```
VITE_SUPABASE_URL=your_production_supabase_url
VITE_SUPABASE_ANON_KEY=your_production_supabase_anon_key
```

## 📝 API Endpoints

All data operations go through Supabase's auto-generated REST API:

- `GET /rest/v1/tasks` - Fetch user tasks
- `POST /rest/v1/tasks` - Create new task
- `PATCH /rest/v1/tasks?id=eq.{id}` - Update task
- `DELETE /rest/v1/tasks?id=eq.{id}` - Delete task
- `POST /rest/v1/time_logs` - Start time tracking
- `PATCH /rest/v1/time_logs?id=eq.{id}` - Stop time tracking

## 🎨 Design System

- **Primary Color**: Blue (#3B82F6)
- **Secondary Color**: Teal (#10B981)
- **Accent Color**: Orange (#F59E0B)
- **Typography**: System fonts with consistent hierarchy
- **Spacing**: 8px grid system
- **Components**: Reusable, accessible UI components

## 🧪 Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📄 License

MIT License - feel free to use this project for personal and commercial purposes.