# 📚 E-Learning Platform

A modern, professional E-Learning platform built with React, TypeScript, and React Router. Learn new skills with course browsing, enrollment, lesson watching, and progress tracking.

## 🎯 Features

### Core Features
- **Authentication & Protected Routes** - Secure login/signup with persistent sessions
- **Course Catalog** - Browse courses by category and difficulty level
- **Course Details** - View comprehensive course information and lessons
- **Enrollment System** - Enroll in courses and start learning
- **Lesson Player** - Watch lessons and mark them as complete
- **Progress Tracking** - Monitor your learning progress with percentage completion
- **Nested Routing** - Seamless navigation through courses and lessons

### Engineering Highlights
- **Custom Hooks** - `useAuth`, `useProgress`, `useCourses`, `useLessonProgress`
- **State Management** - React Context API + useReducer pattern
- **Responsive Design** - Mobile-first approach with modern CSS
- **Type Safety** - Full TypeScript support throughout
- **Component Architecture** - Reusable, modular components
- **Clean Code** - Well-organized folder structure

## 📋 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── CourseCard.tsx  # Course preview card
│   ├── LessonPlayer.tsx # Video lesson player
│   └── ProtectedRoute.tsx
├── pages/              # Page components (routes)
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── CourseCatalogPage.tsx
│   ├── CourseDetailPage.tsx
│   └── LessonPage.tsx
├── hooks/              # Custom React hooks
│   ├── useAuth.ts      # Authentication logic
│   ├── useProgress.ts  # Progress tracking
│   ├── useCourses.ts   # Course management
│   └── useLessonProgress.ts
├── store/              # State management
│   └── AppContext.tsx  # Global app context
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── authUtils.ts
│   ├── courseUtils.ts
│   └── progressUtils.ts
├── App.tsx             # Root app component with routing
└── main.tsx            # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd elearning-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔑 Key Technologies

- **React 18** - UI library with Hooks
- **TypeScript** - Type-safe JavaScript
- **React Router v6** - Client-side routing with nested routes
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with gradients and animations

## 📱 Demo Flow

The complete learning flow:

1. **Home Page** - Welcome screen with course previews
2. **Authentication** - Sign up or log in
3. **Course Catalog** - Browse and filter courses
   - Filter by difficulty level (Beginner, Intermediate, Advanced)
   - Filter by category (Web Development, Design, etc.)
4. **Course Detail** - View all lessons in a course
   - See your progress
   - Enroll if not already enrolled
5. **Lesson Player** - Watch and complete lessons
   - Video player
   - Mark as complete
   - Navigate to next/previous lessons
6. **Progress Tracking** - Monitor completion percentage

## 🎨 Design System

The platform uses a modern, gradient-based design system:

- **Primary Colors**: Purple gradient (#667eea → #764ba2)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Yellow)
- **Danger**: #ef4444 (Red)
- **Typography**: Clean, modern sans-serif
- **Spacing**: Consistent 8px grid system
- **Shadows**: Subtle, professional elevation

## 🔐 Authentication

The app includes simulated authentication:
- Login with email and password
- Sign up with name, email, and password
- Session stored in localStorage
- Protected routes for authenticated users only

**Demo Credentials:**
- Any email/password combination works (for demo purposes)

## 📊 Custom Hooks

### useAuth()
Authentication management and user state

```typescript
const { user, isAuthenticated, login, logout, signup } = useAuth();
```

### useProgress(courseId)
Track course and lesson progress

```typescript
const { progress, progressPercentage, completeLesson } = useProgress(courseId);
```

### useCourses()
Fetch and manage courses

```typescript
const { courses, enrollCourse, isEnrolled } = useCourses();
```

### useLessonProgress(lessonId)
Track individual lesson progress

```typescript
const { updateProgress, completeLesson } = useLessonProgress(lessonId);
```

## 🌐 API Integration

Currently uses mock data. To integrate with a real backend, update the utilities in `src/utils/index.ts`:

```typescript
// Replace mock API calls with real ones
export const authUtils = {
  async login(email: string, password: string) {
    // Change from mock to: return fetch('/api/login', ...)
  },
  // ...
};
```

## 📈 Future Enhancements

- [ ] Video upload and streaming
- [ ] Certificate generation
- [ ] Discussion forums
- [ ] Instructor dashboard
- [ ] Payment integration
- [ ] Social learning features
- [ ] Advanced analytics
- [ ] Search functionality

## 🤝 Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Create a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development Tips

### Adding a New Course
Update the mock courses in `src/hooks/index.ts` in the `useCourses` hook

### Adding Lessons
Update the lessons map in `src/utils/index.ts` in the `courseUtils.getCourseLessons()` function

### Styling Components
- Use component-specific CSS files (e.g., `Header.css`)
- Follow BEM naming convention
- Use CSS variables from App.css

### Creating New Pages
1. Create component in `src/pages/`
2. Create corresponding CSS file
3. Add route in `App.tsx`
4. Export from `src/pages/index.ts`

## 📞 Support

For questions or issues, please open an Issue on the repository.

---

**Built with ❤️ for learning and growth**
