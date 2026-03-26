import { useAuth } from '../hooks';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">📚</span>
          LearnHub
        </Link>

        <nav className="nav">
          {isAuthenticated ? (
            <>
              <Link to="/courses" className="nav-link">
                Courses
              </Link>
              <div className="user-menu">
                <span className="user-name">Welcome, {user?.name}</span>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signup" className="nav-link signup-btn">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
