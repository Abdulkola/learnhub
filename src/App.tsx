import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import { Header } from './components';
import { ProtectedRoute } from './components/ProtectedRoute';
import {
  HomePage,
  LoginPage,
  SignupPage,
  CourseCatalogPage,
  CourseDetailPage,
  LessonPage,
} from './pages';
import './App.css';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            {/* Protected Routes */}
            <Route
              path="/courses"
              element={
                <ProtectedRoute>
                  <CourseCatalogPage />
                </ProtectedRoute>
              }
            />
            
            {/* Nested Routes for Course and Lessons */}
            <Route
              path="/course/:courseId"
              element={
                <ProtectedRoute>
                  <CourseDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/course/:courseId/lesson/:lessonId"
              element={
                <ProtectedRoute>
                  <LessonPage />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </Router>
    </AppProvider>
  );
};

export default App;
