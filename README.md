![academic-planner](./public/banner.svg)

# Academic Planner - Research Project Management Platform

A comprehensive web application for managing academic research projects, facilitating communication between students and supervisors, and tracking progress throughout the academic journey.

## 🚀 Features

### For Students
- **Dashboard Overview** - Track project progress, milestones, and upcoming deadlines
- **Project Management** - Manage research projects with timeline and task tracking
- **Communication Hub** - Real-time messaging with supervisors
- **Submissions** - Upload assignments and view feedback
- **Calendar & Meetings** - Schedule and manage supervision meetings
- **Resources** - Access academic templates and research tools

### For Lecturers/Supervisors
- **Student Management** - Overview of all supervised students
- **Progress Tracking** - Monitor student progress and milestones
- **Feedback Center** - Review submissions and provide feedback
- **Meeting Management** - Schedule and manage supervision meetings
- **Analytics** - Performance metrics and progress reports
- **Communication Tools** - Bulk messaging and announcements

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with App Router
- **UI Framework**: Tailwind CSS + shadcn/ui
- **Authentication**: Custom JWT-based auth system
- **State Management**: React Context API
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd academic-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Authentication

The application includes a complete authentication system with demo accounts:

### Demo Accounts

| Role | Email | Password | Access |
|------|-------|----------|--------|
| Student | `runda@university.edu` | `password123` | Student Dashboard |
| Lecturer | `snow@university.edu` | `password123` | Lecturer Dashboard |
| Admin | `admin@university.edu` | `password123` | Admin Panel |

### Login Flow
1. Visit `/login` or click "Sign In" on the homepage
2. Use demo credentials or create a new account
3. Automatically redirected to appropriate dashboard based on role

## 📁 Project Structure

```
academic-planner/
├── app/                    # Next.js App Router pages
│   ├── login/             # Authentication pages
│   ├── student/           # Student-specific pages
│   ├── lecturer/          # Lecturer-specific pages
│   └── layout.tsx         # Root layout with AuthProvider
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   ├── protected-route.tsx # Authentication wrapper
│   └── [feature].tsx     # Feature-specific components
├── lib/                   # Utility libraries
│   ├── auth.ts           # Authentication service
│   ├── auth-context.tsx  # React context for auth
│   └── data.ts           # Data management service
└── public/               # Static assets
```

## 🔧 Key Components

### Authentication System
- **AuthService**: Handles login, logout, and session management
- **AuthProvider**: React context for global auth state
- **ProtectedRoute**: Route protection based on user roles
- **Token Management**: JWT-based authentication with localStorage

### Data Management
- **DataService**: Centralized data operations
- **Mock Database**: In-memory data storage for development
- **Real-time Updates**: Live data synchronization

### User Roles & Permissions
- **Student**: Access to personal dashboard, projects, submissions
- **Lecturer**: Access to student management, feedback, analytics
- **Superadmin**: Full system access and user management

## 🎯 Core Features

### Project Management
- Timeline tracking with milestones
- Progress visualization
- Deadline management
- File uploads and organization

### Communication
- Real-time messaging between students and supervisors
- Meeting scheduling and management
- Announcements and notifications
- Video call integration (planned)

### Analytics & Reporting
- Progress tracking and visualization
- Performance metrics
- Export capabilities
- Custom report generation

### File Management
- Document upload and organization
- Version control
- Feedback and annotation system
- Citation management

## 🚀 Getting Started

### Quick Start
1. **Start the server**: `npm run dev`
2. **Visit the app**: http://localhost:3000
3. **Login with demo account**:
   - Student: `runda@university.edu` / `password123`
   - Lecturer: `snow@university.edu` / `password123`

### Development Workflow
1. **Authentication**: Users are automatically redirected to appropriate dashboards
2. **Data Persistence**: Mock data is stored in memory (reset on server restart)
3. **Real-time Updates**: Changes are reflected immediately across the application
4. **Role-based Access**: Different features available based on user role

## 🔄 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode**: Built-in theme switching
- **Accessibility**: WCAG compliant components
- **Modern UI**: Clean, professional interface
- **Loading States**: Smooth user experience with loading indicators

## 🔮 Future Enhancements

### Planned Features
- [ ] Real-time chat with WebSocket integration
- [ ] Calendar integration (Google Calendar, Outlook)
- [ ] Video conferencing integration
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reporting
- [ ] Integration with LMS systems
- [ ] Citation manager integration

### Technical Improvements
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] API development with FastAPI/Express
- [ ] Real-time notifications
- [ ] File storage (AWS S3, Google Cloud)
- [ ] Search functionality
- [ ] Advanced filtering and sorting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the component examples in `/components`

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
