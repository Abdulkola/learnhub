export interface User {
  id: string;
  email: string;
  name: string;
  enrolledCourses: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  image: string;
  totalLessons: number;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in hours
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number; // in minutes
  order: number;
}

export interface Progress {
  userId: string;
  courseId: string;
  completedLessons: string[];
  enrolledAt: Date;
  lastAccessedAt: Date;
}

export interface LessonProgress {
  userId: string;
  lessonId: string;
  isCompleted: boolean;
  completedAt?: Date;
  watchedDuration: number; // in seconds
}
