import { useParams, Link } from 'react-router-dom';
import { useCourses, useProgress, useAuth } from '../hooks';
import { courseUtils, progressUtils } from '../utils';
import './CourseDetailPage.css';

export const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { courses, enrollCourse, isEnrolled } = useCourses();
  const { progressPercentage, isLessonCompleted } = useProgress(courseId || '');
  const { user } = useAuth();

  const course = courses.find((c) => c.id === courseId);
  const lessons = courseId ? courseUtils.getCourseLessons(courseId) : [];
  const enrolled = courseId ? isEnrolled(courseId) : false;

  if (!course) {
    return (
      <div className="error-message">
        Course not found. <Link to="/courses">Back to courses</Link>
      </div>
    );
  }

  const handleEnroll = () => {
    enrollCourse(course.id);
  };

  return (
    <div className="course-detail">
      <div className="course-hero">
        <img src={course.image} alt={course.title} />
        <div className="hero-overlay">
          <div className="hero-content">
            <span className={`level-badge ${course.level}`}>{course.level}</span>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
            <div className="course-meta-hero">
              <span>👨‍🏫 {course.instructor}</span>
              <span>📚 {course.totalLessons} lessons</span>
              <span>⏱️ {course.duration} hours</span>
            </div>
          </div>
        </div>
      </div>

      <div className="course-content">
        <div className="course-main">
          {enrolled ? (
            <>
              <div className="progress-section">
                <h2>Your Progress</h2>
                <div className="progress-bar-large">
                  <div
                    className="progress-fill-large"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <p className="progress-info">
                  {Math.round(progressPercentage)}% complete ({lessons.length - (lessons.length - Math.round(progressPercentage / (100 / lessons.length)))} of {lessons.length} lessons completed)
                </p>
              </div>

              <div className="lessons-section">
                <h2>📚 Course Lessons</h2>
                <div className="lessons-list">
                  {lessons.map((lesson) => {
                    const isCompleted = isLessonCompleted(lesson.id);
                    return (
                      <div key={lesson.id} className={`lesson-item ${isCompleted ? 'completed' : ''}`}>
                        <div className="lesson-header">
                          <div className="lesson-info">
                            <div className="lesson-number">{lesson.order}</div>
                            <div className="lesson-details">
                              <h3>{lesson.title}</h3>
                              <p>{lesson.description}</p>
                              <span className="lesson-duration">⏱️ {lesson.duration} min</span>
                            </div>
                          </div>
                          <div className="lesson-actions">
                            {isCompleted ? (
                              <span className="completed-badge">✓ Completed</span>
                            ) : (
                              <Link
                                to={`/course/${courseId}/lesson/${lesson.id}`}
                                className="lesson-btn"
                              >
                                Watch Lesson
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="enrollment-prompt">
                <h2>Ready to start learning?</h2>
                <p>Enroll in this course to access all lessons and track your progress.</p>
                <button onClick={handleEnroll} className="btn-enroll">
                  Enroll Now
                </button>
              </div>

              <div className="course-overview">
                <h2>Course Overview</h2>
                <div className="overview-item">
                  <strong>Instructor:</strong> {course.instructor}
                </div>
                <div className="overview-item">
                  <strong>Level:</strong> {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                </div>
                <div className="overview-item">
                  <strong>Total Lessons:</strong> {course.totalLessons}
                </div>
                <div className="overview-item">
                  <strong>Duration:</strong> {course.duration} hours
                </div>
                <div className="overview-item">
                  <strong>Category:</strong> {course.category}
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="course-sidebar">
          <div className="sidebar-card">
            <h3>Course Info</h3>
            <div className="info-item">
              <span className="label">Instructor</span>
              <span className="value">{course.instructor}</span>
            </div>
            <div className="info-item">
              <span className="label">Level</span>
              <span className={`badge ${course.level}`}>{course.level}</span>
            </div>
            <div className="info-item">
              <span className="label">Lessons</span>
              <span className="value">{course.totalLessons}</span>
            </div>
            <div className="info-item">
              <span className="label">Duration</span>
              <span className="value">{course.duration}h</span>
            </div>
            <div className="info-item">
              <span className="label">Category</span>
              <span className="value">{course.category}</span>
            </div>
          </div>

          {enrolled && (
            <div className="sidebar-card">
              <h3>Navigation</h3>
              <Link to="/courses" className="nav-btn">
                ← Back to Courses
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
