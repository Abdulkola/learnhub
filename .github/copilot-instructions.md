# E-Learning Platform Development Guide

This document contains environment-specific instructions for developing the E-Learning Platform.

## Project Overview

A modern React-based E-Learning platform with course browsing, enrollment, lesson watching, and progress tracking. Built with React Hooks, TypeScript, React Router v6, and Context API state management.

## Tech Stack

- **Frontend Framework**: React 18 with Hooks
- **Language**: TypeScript
- **Routing**: React Router v6 (with nested routes)
- **Build Tool**: Vite
- **State Management**: React Context API + useReducer
- **Styling**: CSS3 with custom properties
- **Package Manager**: npm

## Key Features

- Authentication & protected routes
- Course catalog with filtering
- Course enrollment system
- Lesson player with video support
- Progress tracking with percentage completion
- Custom hooks for state management
- Responsive, modern UI design

## Development Workflow

### Starting Development
```bash
npm install      # Install dependencies
npm run dev      # Start dev server (localhost:5173)
```

### Building for Production
```bash
npm run build    # Build optimized bundle
npm run preview  # Preview production build locally
```

### Code Quality
```bash
npm run lint     # Run ESLint checks
```

## Project Structure

```
src/
├── components/    # Reusable UI components (Header, CourseCard, etc.)
├── pages/         # Route components (Home, Login, Courses, etc.)
├── hooks/         # Custom React hooks for logic
├── store/         # Context and state management
├── types/         # TypeScript type definitions
├── utils/         # Helper functions and utilities
├── App.tsx        # Root component with routing
└── main.tsx       # Entry point
```

## Custom Hooks

- **useAuth()** - Authentication and user management
- **useProgress(courseId)** - Course progress tracking
- **useCourses()** - Course fetching and enrollment
- **useLessonProgress(lessonId)** - Individual lesson tracking

## State Management Pattern

Using React Context API with useReducer for centralized state:
- Global context in `src/store/AppContext.tsx`
- Actions for user, courses, progress
- Custom hooks expose dispatcher functions
- No external state management library needed

## Routes

- `/` - Home page
- `/login` - Login page
- `/signup` - Sign up page
- `/courses` - Course catalog (protected)
- `/course/:courseId` - Course details (protected)
- `/course/:courseId/lesson/:lessonId` - Lesson player (protected)

## Component Architecture

Components are organized by function:
- **Layout**: Header
- **Card Components**: CourseCard for displaying course previews
- **Forms**: Auth pages for login/signup
- **Players**: LessonPlayer for video content
- **Route Guards**: ProtectedRoute for auth-required pages

## Styling Approach

- Component-scoped CSS files (e.g., Header.tsx with Header.css)
- CSS variables in App.css for theming
- Utility classes for common patterns
- Mobile-first responsive design
- Gradient-based color scheme

## Common Development Tasks

### Adding a New Page
1. Create component in `src/pages/`
2. Add corresponding CSS file
3. Create routing configuration in `App.tsx`
4. Export from `src/pages/index.ts`

### Adding a New Component
1. Create in `src/components/`
2. Add component-specific CSS
3. Export from `src/components/index.ts`

### Updating Data Models
1. Update types in `src/types/index.ts`
2. Update Context actions if needed in `src/store/AppContext.tsx`
3. Update mock data in `src/utils/index.ts`

### Integrating with Backend APIs
Mock data is in `src/utils/index.ts`. Replace fetch calls to connect real APIs:
- `authUtils.login()` - User authentication
- `courseUtils.getCourseLessons()` - Get course lessons
- Any action dispatch in hooks for state updates

## Git Workflow

This project maintains:
- Multiple branches for features and development
- Clean commit history with descriptive messages
- Production-ready `main` branch
- Feature branches for new development

Typical branch names:
- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature development
- `bugfix/*` - Bug fixes

## Debugging Tips

- React DevTools for component inspection
- Browser DevTools for styling and network
- Console logs in hooks for state changes
- Check Context value with `useAppContext()`

## Performance Considerations

- Components are function-based with Hooks
- Context is used selectively for global state
- Lazy loading for routes (can be added)
- Image optimization needed for production

## Browser Support

Targets modern browsers with ES2020+ support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Common Issues & Solutions

**Issue**: Routes not working
- **Solution**: Verify BrowserRouter wraps all Routes in App.tsx

**Issue**: Context not updating component
- **Solution**: Check that component is using `useAppContext()` hook correctly

**Issue**: Styling not applied
- **Solution**: Ensure CSS file is imported in component file

**Issue**: Protected route redirecting
- **Solution**: Verify `useAuth()` returns correct `isAuthenticated` value

## Environment Variables

Currently using mock data. To add environment variables:
1. Create `.env` file in project root
2. Add variables like `VITE_API_URL=...`
3. Access via `import.meta.env.VITE_API_URL`

## Documentation Files

- **README.md** - User-facing project documentation
- **package.json** - Project metadata and dependencies
- **tsconfig.json** - TypeScript configuration
- **vite.config.ts** - Vite build configuration

## Helpful Resources

- [React Documentation](https://react.dev)
- [React Router v6 Guide](https://reactrouter.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Docs](https://vitejs.dev)

## Code Style Guidelines

- Use TypeScript for all files (`.tsx`, `.ts`)
- Components as arrow functions with FC type
- Props passed as typed interfaces
- Hooks for shared logic
- Meaningful variable and function names
- JSDoc comments for complex logic

---

For development questions or issues, refer to the main README.md file.
