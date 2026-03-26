import { useState, useEffect } from 'react';
import { Lesson } from '../types';
import { useLessonProgress } from '../hooks';
import './LessonPlayer.css';

interface LessonPlayerProps {
  lesson: Lesson;
  onLessonComplete: (lessonId: string) => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson, onLessonComplete }) => {
  const { completeLesson } = useLessonProgress(lesson.id);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleCompleteLesson = () => {
    setIsCompleted(true);
    completeLesson();
    onLessonComplete(lesson.id);
  };

  return (
    <div className="lesson-player">
      <div className="video-container">
        <iframe
          width="100%"
          height="500"
          src={lesson.videoUrl}
          title={lesson.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <div className="lesson-details">
        <h2>{lesson.title}</h2>
        <p className="lesson-duration">⏱️ Duration: {lesson.duration} minutes</p>
        <p className="lesson-description">{lesson.description}</p>

        {isCompleted ? (
          <div className="lesson-completed">
            ✓ Lesson marked as completed
          </div>
        ) : (
          <button onClick={handleCompleteLesson} className="btn-complete">
            Mark as Complete
          </button>
        )}
      </div>
    </div>
  );
};
