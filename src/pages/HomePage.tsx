import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate(isAuthenticated ? '/courses' : '/login');
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to LearnHub</h1>
          <p>Master new skills with our comprehensive online courses</p>
          <button onClick={handleGetStarted} className="btn-cta">
            {isAuthenticated ? 'Browse Courses' : 'Get Started'}
          </button>
        </div>
      </section>

      <section className="features">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Expert Instructors</h3>
            <p>Learn from industry professionals with years of experience</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Structured Learning</h3>
            <p>Organized curriculum designed for progressive learning</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Track Progress</h3>
            <p>Monitor your learning journey with detailed progress tracking</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Complete Courses</h3>
            <p>Earn certificates upon successfully completing courses</p>
          </div>
        </div>
      </section>

      <section className="courses-preview">
        <h2>Popular Courses</h2>
        <div className="preview-grid">
          <div className="preview-card">
            <div className="preview-image">
              <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop" alt="React Course" />
            </div>
            <h3>Introduction to React</h3>
            <p>Learn to build interactive user interfaces with React</p>
            <span className="preview-level beginner">Beginner</span>
          </div>
          <div className="preview-card">
            <div className="preview-image">
              <img src="https://images.unsplash.com/photo-1571846318949-4ffb75edc7d0?w=500&h=300&fit=crop" alt="TypeScript Course" />
            </div>
            <h3>Advanced TypeScript</h3>
            <p>Master TypeScript for large-scale applications</p>
            <span className="preview-level advanced">Advanced</span>
          </div>
          <div className="preview-card">
            <div className="preview-image">
              <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop" alt="Design Course" />
            </div>
            <h3>Web Design Fundamentals</h3>
            <p>Create beautiful and user-friendly web designs</p>
            <span className="preview-level beginner">Beginner</span>
          </div>
        </div>
        <button onClick={handleGetStarted} className="btn-explore">
          Explore All Courses
        </button>
      </section>

      <section className="cta-final">
        <h2>Ready to start your learning journey?</h2>
        <button onClick={handleGetStarted} className="btn-cta-final">
          {isAuthenticated ? 'View Courses' : 'Sign Up Today'}
        </button>
      </section>
    </div>
  );
};
