import { useContext, useCallback, useEffect, useState } from 'react';
import { AppContext, AppContextType } from '../store/AppContext';

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const useAuth = () => {
  const { state, dispatch } = useAppContext();

  const login = useCallback(
    (email: string, _password: string) => {
      // Simulated authentication - in real app, this would call an API
      dispatch({ type: 'SET_LOADING', payload: true });

      setTimeout(() => {
        const user = {
          id: `user_${Date.now()}`,
          email,
          name: email.split('@')[0],
          enrolledCourses: [],
        };
        dispatch({ type: 'LOGIN_USER', payload: user });
        dispatch({ type: 'SET_LOADING', payload: false });
      }, 500);
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT_USER' });
  }, [dispatch]);

  const signup = useCallback(
    (email: string, name: string, _password: string) => {
      dispatch({ type: 'SET_LOADING', payload: true });

      setTimeout(() => {
        const user = {
          id: `user_${Date.now()}`,
          email,
          name,
          enrolledCourses: [],
        };
        dispatch({ type: 'LOGIN_USER', payload: user });
        dispatch({ type: 'SET_LOADING', payload: false });
      }, 500);
    },
    [dispatch]
  );

  return {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.loading,
    error: state.error,
    login,
    logout,
    signup,
  };
};

export const useProgress = (courseId: string) => {
  const { state, dispatch } = useAppContext();

  const progress = state.userProgress[courseId];
  const course = state.courses.find((c) => c.id === courseId);

  const progressPercentage = course
    ? ((progress?.completedLessons.length || 0) / course.totalLessons) * 100
    : 0;

  const completeLesson = useCallback(
    (lessonId: string) => {
      if (state.user) {
        dispatch({
          type: 'COMPLETE_LESSON',
          payload: {
            courseId,
            lessonId,
            userId: state.user.id,
          },
        });
      }
    },
    [state.user, courseId, dispatch]
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) => {
      return progress?.completedLessons.includes(lessonId) || false;
    },
    [progress]
  );

  return {
    progress,
    progressPercentage,
    completeLesson,
    isLessonCompleted,
  };
};

export const useCourses = () => {
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    // Load courses on component mount
    dispatch({ type: 'SET_LOADING', payload: true });

    setTimeout(() => {
      const mockCourses = [
        {
          id: 'course_1',
          title: 'Introduction to React',
          description: 'Learn the fundamentals of React and build interactive UIs',
          instructor: 'Sarah Mitchell',
          image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
          totalLessons: 12,
          category: 'Web Development',
          level: 'beginner' as const,
          duration: 20,
        },
        {
          id: 'course_2',
          title: 'Advanced TypeScript',
          description: 'Master TypeScript for large-scale application development',
          instructor: 'John Developer',
          image: 'https://images.unsplash.com/photo-1571846318949-4ffb75edc7d0?w=400&h=300&fit=crop',
          totalLessons: 15,
          category: 'Web Development',
          level: 'advanced' as const,
          duration: 25,
        },
        {
          id: 'course_3',
          title: 'Web Design Fundamentals',
          description: 'Create beautiful and user-friendly web designs',
          instructor: 'Emma Design',
          image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
          totalLessons: 10,
          category: 'Design',
          level: 'beginner' as const,
          duration: 15,
        },
        {
          id: 'course_4',
          title: 'Full Stack Development',
          description: 'Build complete web applications from frontend to backend',
          instructor: 'Mike Full Stack',
          image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
          totalLessons: 20,
          category: 'Web Development',
          level: 'intermediate' as const,
          duration: 35,
        },
      ];

      dispatch({ type: 'SET_COURSES', payload: mockCourses });
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 500);
  }, [dispatch]);

  const enrollCourse = useCallback(
    (courseId: string) => {
      if (state.user) {
        dispatch({
          type: 'ENROLL_COURSE',
          payload: {
            userId: state.user.id,
            courseId,
          },
        });
      }
    },
    [state.user, dispatch]
  );

  const isEnrolled = useCallback(
    (courseId: string) => {
      return state.user?.enrolledCourses.includes(courseId) || false;
    },
    [state.user]
  );

  return {
    courses: state.courses,
    isLoading: state.loading,
    enrollCourse,
    isEnrolled,
  };
};

export const useLessonProgress = (lessonId: string) => {
  const { state, dispatch } = useAppContext();
  const [watchedDuration, setWatchedDuration] = useState(0);

  const lessonProgress = state.lessonProgress[lessonId];

  const updateProgress = useCallback(
    (duration: number) => {
      setWatchedDuration(duration);
      if (state.user) {
        dispatch({
          type: 'SET_LESSON_PROGRESS',
          payload: {
            userId: state.user.id,
            lessonId,
            isCompleted: false,
            watchedDuration: duration,
          },
        });
      }
    },
    [lessonId, state.user, dispatch]
  );

  const completeLesson = useCallback(() => {
    if (state.user) {
      dispatch({
        type: 'SET_LESSON_PROGRESS',
        payload: {
          userId: state.user.id,
          lessonId,
          isCompleted: true,
          completedAt: new Date(),
          watchedDuration,
        },
      });
    }
  }, [lessonId, state.user, watchedDuration, dispatch]);

  return {
    lessonProgress,
    watchedDuration,
    updateProgress,
    completeLesson,
  };
};
