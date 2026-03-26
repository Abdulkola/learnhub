// Mock authentication utilities
// In a real app, these would communicate with a backend API

interface StoredAuth {
  user?: {
    id: string;
    email: string;
    name: string;
  };
  token?: string;
}

const STORAGE_KEY = 'elearning_auth';

export const authUtils = {
  // Simulate API call for login
  async login(email: string, _password: string) {
    // In real app: return fetch('/api/login', { method: 'POST', body: JSON.stringify(...) })
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = {
          id: `user_${Date.now()}`,
          email,
          name: email.split('@')[0],
        };
        const token = `token_${Date.now()}`;
        const authData: StoredAuth = { user, token };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
        resolve({ user, token });
      }, 500);
    });
  },

  // Simulate API call for signup
  async signup(email: string, name: string, _password: string) {
    // In real app: return fetch('/api/signup', { method: 'POST', body: JSON.stringify(...) })
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = {
          id: `user_${Date.now()}`,
          email,
          name,
        };
        const token = `token_${Date.now()}`;
        const authData: StoredAuth = { user, token };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
        resolve({ user, token });
      }, 500);
    });
  },

  // Get stored auth data
  getStoredAuth(): StoredAuth | null {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  },

  // Clear stored auth
  clearAuth() {
    localStorage.removeItem(STORAGE_KEY);
  },

  // Check if user has valid token
  isAuthenticated(): boolean {
    const auth = this.getStoredAuth();
    return !!(auth?.token && auth?.user);
  },
};

export const courseUtils = {
  // Get lessons for a course
  getCourseLessons(courseId: string) {
    // Mock lessons data
    const lessonsMap: Record<string, any[]> = {
      course_1: [
        {
          id: 'lesson_1_1',
          courseId: 'course_1',
          title: 'Getting Started with React',
          description: 'Learn what React is and why it\'s useful for building UIs',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 15,
          order: 1,
        },
        {
          id: 'lesson_1_2',
          courseId: 'course_1',
          title: 'JSX Basics',
          description: 'Understand JSX syntax and how to write React components',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 20,
          order: 2,
        },
        {
          id: 'lesson_1_3',
          courseId: 'course_1',
          title: 'Components and Props',
          description: 'Master functional components and prop passing',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 25,
          order: 3,
        },
        {
          id: 'lesson_1_4',
          courseId: 'course_1',
          title: 'Hooks Fundamentals',
          description: 'Learn useState, useEffect and other essential hooks',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 30,
          order: 4,
        },
        {
          id: 'lesson_1_5',
          courseId: 'course_1',
          title: 'Building Your First App',
          description: 'Put it all together and build a complete React application',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 35,
          order: 5,
        },
      ],
      course_2: [
        {
          id: 'lesson_2_1',
          courseId: 'course_2',
          title: 'TypeScript Setup',
          description: 'Configure TypeScript in your project',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 15,
          order: 1,
        },
        {
          id: 'lesson_2_2',
          courseId: 'course_2',
          title: 'Advanced Types',
          description: 'Explore generics, unions, and intersection types',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 25,
          order: 2,
        },
        {
          id: 'lesson_2_3',
          courseId: 'course_2',
          title: 'Type Guards and Narrowing',
          description: 'Master type safety techniques',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 20,
          order: 3,
        },
      ],
      course_3: [
        {
          id: 'lesson_3_1',
          courseId: 'course_3',
          title: 'Design Principles',
          description: 'Learn fundamental design principles',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 20,
          order: 1,
        },
        {
          id: 'lesson_3_2',
          courseId: 'course_3',
          title: 'UI/UX Best Practices',
          description: 'Create user-centric designs',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 25,
          order: 2,
        },
      ],
      course_4: [
        {
          id: 'lesson_4_1',
          courseId: 'course_4',
          title: 'Frontend Architecture',
          description: 'Structure your React applications properly',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 20,
          order: 1,
        },
        {
          id: 'lesson_4_2',
          courseId: 'course_4',
          title: 'Backend Basics',
          description: 'Introduction to Node.js and Express',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 30,
          order: 2,
        },
        {
          id: 'lesson_4_3',
          courseId: 'course_4',
          title: 'Database Design',
          description: 'Design efficient database schemas',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          duration: 25,
          order: 3,
        },
      ],
    };

    return lessonsMap[courseId] || [];
  },
};

export const progressUtils = {
  // Calculate progress percentage
  calculateProgress(completedLessons: number, totalLessons: number): number {
    if (totalLessons === 0) return 0;
    return Math.round((completedLessons / totalLessons) * 100);
  },

  // Format duration
  formatDuration(minutes: number): string {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  },

  // Get progress message
  getProgressMessage(progressPercentage: number): string {
    if (progressPercentage === 0) return 'Not started';
    if (progressPercentage === 100) return 'Completed';
    if (progressPercentage >= 75) return 'Almost done';
    if (progressPercentage >= 50) return 'Halfway through';
    return 'Just started';
  },
};
