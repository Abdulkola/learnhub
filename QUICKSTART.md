# Quick Start Guide

Get the E-Learning Platform up and running in minutes!

## Prerequisites

- Node.js 16 or higher
- npm (comes with Node.js)
- A code editor (VS Code recommended)

## Installation (2 minutes)

1. **Navigate to project directory**
   ```bash
   cd "path/to/New folder"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## Demo Flow (3 minutes)

Follow this path to experience the complete platform:

### 1. Home Page
- View welcome screen
- See featured courses
- Click "Get Started"

### 2. Authentication
- **Sign Up**: Create account with fake email (test@example.com, password: test123)
- Or **Login**: Use your created account

### 3. Course Catalog
- Browse 4 available courses
- Filter by difficulty level or category
- View course details

### 4. Enrollment
- Click "Enroll Now" on any course
- See progress bar appear (0% completion)
- View lesson list

### 5. Watch Lessons
- Click "Continue Learning" or "Watch Lesson"
- Video player loads (placeholder video)
- Click "Mark as Complete" to progress
- Navigate between lessons

### 6. Track Progress
- Return to course detail page
- See progress percentage update
- View completed lessons with checkmarks

### 7. Logout
- Click user menu in header
- Click "Logout"
- Redirected to home page

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for linting errors
npm run lint
```

## Development Tips

### Add a New Course
Edit `src/hooks/index.ts` in the `useCourses` hook's mock data:
```typescript
const mockCourses = [
  // ... existing courses
  {
    id: 'course_5',
    title: 'Your Course Title',
    // ... other fields
  }
];
```

### Add Course Lessons
Edit `src/utils/index.ts` in `courseUtils.getCourseLessons()`:
```typescript
course_5: [
  {
    id: 'lesson_5_1',
    title: 'Lesson Title',
    // ... other fields
  }
];
```

### Modify Styling
- Edit component-specific CSS files (e.g., `src/components/Header.css`)
- Edit global styles in `src/App.css`
- Use CSS variables from App.css for theming

### Check Types
All functions are TypeScript typed. Check interfaces in `src/types/index.ts`

## Project Structure

```
src/
├── components/    # Reusable UI components
├── pages/         # Page components (routes)
├── hooks/         # Custom React hooks
├── store/         # State management
├── types/         # TypeScript types
├── utils/         # Helper functions
├── App.tsx        # Main app with routing
└── main.tsx       # Entry point
```

## Helpful Keyboard Shortcuts

**VS Code:**
- `Ctrl + Shift + F` - Find in files
- `Ctrl + K, Ctrl + F` - Format document
- `Ctrl + /` - Toggle comment
- `Alt + Up/Down` - Move line

**Browser DevTools:**
- `F12` - Open DevTools
- `Ctrl + Shift + I` - Inspect element
- `Ctrl + Shift + J` - Open console

## Troubleshooting

### Port 5173 already in use
```bash
# Use different port
npm run dev -- --port 3000
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Components not showing
- Check browser console for errors
- Verify CSS imports in component files
- Ensure component is exported properly

### Protected routes redirecting
- Check that you're logged in
- Check useAuth() hook returns isAuthenticated = true
- Verify localStorage has auth token

## Next Steps

1. **Explore the code**
   - Open files in editor
   - Read component comments
   - Check type definitions

2. **Make modifications**
   - Add new course
   - Change colors in App.css
   - Modify button text

3. **Deploy**
   - Build: `npm run build`
   - See docs/DEPLOYMENT.md for hosting options
   - Current host options: Vercel, Netlify, GitHub Pages, AWS, Docker

4. **Integrate with Backend**
   - Update API utilities in `src/utils/index.ts`
   - See docs/API_INTEGRATION.md for details
   - Connect to real authentication server

5. **Customize**
   - Add more courses
   - Implement additional features
   - Integrate real video hosting
   - Add more styling

## Resources

- 📖 [README.md](./README.md) - Full project documentation
- 🎨 [docs/STYLING.md](./docs/STYLING.md) - Design system guide
- 🔐 [docs/AUTHENTICATION.md](./docs/AUTHENTICATION.md) - Auth system
- 🚀 [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) - How to deploy
- 🔌 [docs/API_INTEGRATION.md](./docs/API_INTEGRATION.md) - Connect backend
- 📚 [docs/COURSES.md](./docs/COURSES.md) - Course management
- 🪝 [docs/HOOKS.md](./docs/HOOKS.md) - Custom hooks guide
- 🏗️ [docs/STATE_AND_ROUTING.md](./docs/STATE_AND_ROUTING.md) - Architecture

## Support

- Check documentation in `/docs` folder
- Review code comments
- Open GitHub issues for problems
- Check browser console for error messages

---

**Happy Learning! 📚**

Ready to start? Run `npm run dev` and visit http://localhost:5173!
