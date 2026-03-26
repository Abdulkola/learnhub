import { Course } from '../types';
import { Link } from 'react-router-dom';
import './CourseCard.css';

interface CourseCardProps {
  course: Course;
  isEnrolled: boolean;
  progressPercentage?: number;
  onEnroll?: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isEnrolled,
  progressPercentage = 0,
  onEnroll,
}) => {
  return (
    <div className="course-card">
      <div className="course-image">
        <img src={course.image} alt={course.title} />
        <span className={`course-level ${course.level}`}>{course.level}</span>
      </div>

      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-instructor">by {course.instructor}</p>
        <p className="course-description">{course.description}</p>

        <div className="course-meta">
          <span className="course-category">📚 {course.category}</span>
          <span className="course-duration">⏱️ {course.duration}h</span>
          <span className="course-lessons">📝 {course.totalLessons} lessons</span>
        </div>

        {isEnrolled ? (
          <>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <p className="progress-text">{Math.round(progressPercentage)}% complete</p>
            <Link to={`/course/${course.id}`} className="btn btn-primary">
              Continue Learning
            </Link>
          </>
        ) : (
          <button onClick={onEnroll} className="btn btn-secondary">
            Enroll Now
          </button>
        )}
      </div>
    </div>
  );
};
