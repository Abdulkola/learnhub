import { useState } from 'react';
import { useCourses, useProgress, useAuth } from '../hooks';
import { CourseCard } from '../components';
import './CoursesPage.css';

export const CourseCatalogPage: React.FC = () => {
  const { courses, isLoading, enrollCourse, isEnrolled } = useCourses();
  const { user } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCourses = courses.filter((course) => {
    const levelMatch = !selectedLevel || course.level === selectedLevel;
    const categoryMatch = !selectedCategory || course.category === selectedCategory;
    return levelMatch && categoryMatch;
  });

  const categories = [...new Set(courses.map((c) => c.category))];
  const levels = ['beginner', 'intermediate', 'advanced'];

  const handleEnroll = (courseId: string) => {
    enrollCourse(courseId);
  };

  if (isLoading) {
    return <div className="loading">Loading courses...</div>;
  }

  return (
    <div className="courses-page">
      <div className="page-header">
        <h1>Explore Courses</h1>
        <p>Discover and enroll in courses to enhance your skills</p>
      </div>

      <div className="courses-container">
        <aside className="filters">
          <h3>Filters</h3>

          <div className="filter-group">
            <h4>Level</h4>
            {levels.map((level) => (
              <label key={level} className="filter-option">
                <input
                  type="radio"
                  name="level"
                  value={level}
                  checked={selectedLevel === level}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                />
                <span>{level.charAt(0).toUpperCase() + level.slice(1)}</span>
              </label>
            ))}
            {selectedLevel && (
              <button
                onClick={() => setSelectedLevel(null)}
                className="clear-filter"
              >
                Clear
              </button>
            )}
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            {categories.map((category) => (
              <label key={category} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                />
                <span>{category}</span>
              </label>
            ))}
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="clear-filter"
              >
                Clear
              </button>
            )}
          </div>
        </aside>

        <main className="courses-grid">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => {
              const enrolled = isEnrolled(course.id);
              const { progressPercentage } = useProgress(course.id);

              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  isEnrolled={enrolled}
                  progressPercentage={progressPercentage}
                  onEnroll={() => handleEnroll(course.id)}
                />
              );
            })
          ) : (
            <div className="no-courses">No courses found matching your filters</div>
          )}
        </main>
      </div>
    </div>
  );
};
