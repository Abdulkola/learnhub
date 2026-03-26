import { useParams, Link, useNavigate } from 'react-router-dom';
import { LessonPlayer } from '../components/LessonPlayer';
import { useProgress } from '../hooks';
import { courseUtils } from '../utils';
import './LessonPage.css';

export const LessonPage: React.FC = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const { completeLesson } = useProgress(courseId || '');
  const navigate = useNavigate();

  const lessons = courseId ? courseUtils.getCourseLessons(courseId) : [];
  const currentLesson = lessons.find((l) => l.id === lessonId);
  const currentLessonIndex = lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = currentLessonIndex < lessons.length - 1 ? lessons[currentLessonIndex + 1] : null;
  const previousLesson = currentLessonIndex > 0 ? lessons[currentLessonIndex - 1] : null;

  if (!currentLesson) {
    return (
      <div className="error-message">
        Lesson not found. <Link to={`/course/${courseId}`}>Back to course</Link>
      </div>
    );
  }

  const handleCompleteLesson = (completedLessonId: string) => {
    completeLesson(completedLessonId);
  };

  const handleNextLesson = () => {
    if (nextLesson) {
      navigate(`/course/${courseId}/lesson/${nextLesson.id}`);
    }
  };

  const handlePreviousLesson = () => {
    if (previousLesson) {
      navigate(`/course/${courseId}/lesson/${previousLesson.id}`);
    }
  };

  return (
    <div className="lesson-page">
      <div className="lesson-container">
        <div className="lesson-content">
          <LessonPlayer
            lesson={currentLesson}
            onLessonComplete={handleCompleteLesson}
          />

          <div className="lesson-navigation">
            {previousLesson && (
              <button onClick={handlePreviousLesson} className="nav-btn prev-btn">
                ← Previous Lesson: {previousLesson.title}
              </button>
            )}

            <Link to={`/course/${courseId}`} className="nav-btn back-btn">
              Back to Course
            </Link>

            {nextLesson && (
              <button onClick={handleNextLesson} className="nav-btn next-btn">
                Next Lesson: {nextLesson.title} →
              </button>
            )}
          </div>
        </div>

        <aside className="lesson-sidebar">
          <div className="lessons-outline">
            <h3>Course Lessons</h3>
            <div className="lessons-mini-list">
              {lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/course/${courseId}/lesson/${lesson.id}`}
                  className={`lesson-mini-item ${lesson.id === lessonId ? 'active' : ''}`}
                >
                  <span className="lesson-mini-number">{lesson.order}</span>
                  <span className="lesson-mini-title">{lesson.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
