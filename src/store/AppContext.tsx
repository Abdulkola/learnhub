import React, { createContext, useReducer, ReactNode, useCallback } from 'react';
import { User, Course, Progress, LessonProgress } from '../types';

export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  courses: Course[];
  userProgress: Record<string, Progress>;
  lessonProgress: Record<string, LessonProgress>;
  loading: boolean;
  error: string | null;
}

type AppAction =
  | { type: 'LOGIN_USER'; payload: User }
  | { type: 'LOGOUT_USER' }
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'ENROLL_COURSE'; payload: { userId: string; courseId: string } }
  | { type: 'SET_PROGRESS'; payload: Progress }
  | { type: 'COMPLETE_LESSON'; payload: { courseId: string; lessonId: string; userId: string } }
  | { type: 'SET_LESSON_PROGRESS'; payload: LessonProgress }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  courses: [],
  userProgress: {},
  lessonProgress: {},
  loading: false,
  error: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        error: null,
      };
    case 'LOGOUT_USER':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        userProgress: {},
        lessonProgress: {},
      };
    case 'SET_COURSES':
      return {
        ...state,
        courses: action.payload,
      };
    case 'ENROLL_COURSE':
      return {
        ...state,
        user: state.user
          ? {
              ...state.user,
              enrolledCourses: [...state.user.enrolledCourses, action.payload.courseId],
            }
          : null,
        userProgress: {
          ...state.userProgress,
          [action.payload.courseId]: {
            userId: action.payload.userId,
            courseId: action.payload.courseId,
            completedLessons: [],
            enrolledAt: new Date(),
            lastAccessedAt: new Date(),
          },
        },
      };
    case 'SET_PROGRESS':
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          [action.payload.courseId]: action.payload,
        },
      };
    case 'COMPLETE_LESSON':
      const currentProgress = state.userProgress[action.payload.courseId];
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          [action.payload.courseId]: {
            ...currentProgress,
            completedLessons: [...currentProgress.completedLessons, action.payload.lessonId],
            lastAccessedAt: new Date(),
          },
        },
      };
    case 'SET_LESSON_PROGRESS':
      return {
        ...state,
        lessonProgress: {
          ...state.lessonProgress,
          [action.payload.lessonId]: action.payload,
        },
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
}

export interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
