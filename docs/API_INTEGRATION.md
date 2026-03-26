# API Integration Guide

This guide explains how to integrate the E-Learning Platform with your backend API.

## Current Architecture

The platform currently uses mock data. To connect with a real API, follow these steps.

## API Endpoints Needed

### Authentication Endpoints

```
POST /api/auth/login
Request: { email: string, password: string }
Response: { user: User, token: string }

POST /api/auth/signup
Request: { email: string, name: string, password: string }
Response: { user: User, token: string }

POST /api/auth/logout
Response: { success: boolean }

GET /api/auth/profile
Response: { user: User }
```

### Course Endpoints

```
GET /api/courses
Response: Course[]

GET /api/courses/:courseId
Response: Course

GET /api/courses/:courseId/lessons
Response: Lesson[]

GET /api/courses/:courseId/lessons/:lessonId
Response: Lesson

POST /api/courses/:courseId/enroll
Request: { userId: string }
Response: { success: boolean, enrollment: Enrollment }
```

### Progress Endpoints

```
GET /api/users/:userId/progress
Response: Progress[]

GET /api/users/:userId/course/:courseId/progress
Response: Progress

POST /api/users/:userId/courses/:courseId/lessons/:lessonId/complete
Request: { completedAt: Date }
Response: { lessonProgress: LessonProgress }

PUT /api/users/:userId/courses/:courseId/lessons/:lessonId/progress
Request: { watchedDuration: number }
Response: { lessonProgress: LessonProgress }
```

## Implementation Steps

### Step 1: Update Auth Utils

Edit `src/utils/index.ts`:

```typescript
export const authUtils = {
  async login(email: string, password: string) {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    
    if (!response.ok) throw new Error('Login failed');
    
    const data = await response.json();
    localStorage.setItem('auth_token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    return data;
  },

  async signup(email: string, name: string, password: string) {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name, password }),
    });
    
    if (!response.ok) throw new Error('Signup failed');
    
    const data = await response.json();
    localStorage.setItem('auth_token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    return data;
  },

  async logout() {
    const token = localStorage.getItem('auth_token');
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  getStoredAuth() {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('user');
    
    return token && user ? {
      token,
      user: JSON.parse(user),
    } : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem('auth_token');
  },
};
```

### Step 2: Update Course Utils

```typescript
export const courseUtils = {
  async getCourses() {
    const response = await fetch('/api/courses');
    return response.json();
  },

  async getCourseLessons(courseId: string) {
    const response = await fetch(`/api/courses/${courseId}/lessons`);
    return response.json();
  },

  async enrollCourse(userId: string, courseId: string) {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`/api/courses/${courseId}/enroll`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId }),
    });
    
    if (!response.ok) throw new Error('Enrollment failed');
    return response.json();
  },
};
```

### Step 3: Update Hooks

Modify `src/hooks/index.ts` to use the API:

```typescript
export const useCourses = () => {
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    const fetchCourses = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        const courses = await courseUtils.getCourses();
        dispatch({ type: 'SET_COURSES', payload: courses });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    fetchCourses();
  }, [dispatch]);

  // ... rest of hook
};
```

## Token Management

### Storing Tokens

Use secure storage (not localStorage in production):

```typescript
// localStorage (demo)
localStorage.setItem('auth_token', token);

// sessionStorage (slightly better)
sessionStorage.setItem('auth_token', token);

// httpOnly cookies (best for production)
// Handled server-side
```

### Sending Tokens

Always include token in Authorization header:

```typescript
const headers = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json',
};

fetch(url, { headers, ... });
```

## Error Handling

Implement proper error handling:

```typescript
async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        ...options.headers,
      },
    });

    if (response.status === 401) {
      // Token expired, redirect to login
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
```

## CORS Configuration

Your backend should return appropriate CORS headers:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

## Testing API Integration

```typescript
// Mock API responses in tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ success: true }),
  })
);
```

## Production Considerations

1. Use environment variables for API URLs
2. Implement request/response interceptors
3. Add request timeouts
4. Implement retry logic
5. Use API versioning
6. Monitor API performance
7. Implement rate limiting handling
8. Add request logging
