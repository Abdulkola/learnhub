import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks';
import './AuthPages.css';
import './LoginPage.css';

const featuredCourses = [
  {
    id: 'course_1',
    title: 'Introduction to React',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=200&fit=crop',
    level: 'beginner',
  },
  {
    id: 'course_2',
    title: 'Advanced TypeScript',
    image: 'https://images.unsplash.com/photo-1571846318949-4ffb75edc7d0?w=300&h=200&fit=crop',
    level: 'advanced',
  },
  {
    id: 'course_3',
    title: 'Web Design Fundamentals',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop',
    level: 'beginner',
  },
];

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      login(email, password);
      navigate('/courses');
    } catch (err) {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="auth-card">
          <h1>Welcome Back</h1>
          <p>Sign in to continue learning</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <button type="submit" disabled={isLoading} className="btn-submit">
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="auth-footer">
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </div>

        <div className="featured-courses-section">
          <h2>Featured Courses</h2>
          <p className="courses-subtitle">Learn from industry experts after you log in</p>
          <div className="featured-grid">
            {featuredCourses.map((course) => (
              <div key={course.id} className="featured-course-card">
                <img src={course.image} alt={course.title} />
                <h3>{course.title}</h3>
                <span className={`course-badge ${course.level}`}>
                  {course.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
