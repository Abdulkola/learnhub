# Styling & Design System Guide

## Design Philosophy

The E-Learning Platform uses a modern, gradient-based design system with focus on:
- Clean, minimalist aesthetics
- Smooth animations and transitions
- Responsive mobile-first approach
- Accessible color contrast
- Consistent spacing and sizing

## Color Palette

### Primary Colors
- **Primary Gradient**: #667eea → #764ba2 (Purple)
  - Used for CTAs, primary buttons, highlights
  - Background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

### Semantic Colors
- **Success (Green)**: #10b981
  - Completed lessons, positive actions
- **Warning (Yellow)**: #f59e0b
  - Intermediate level, caution states
- **Danger (Red)**: #ef4444
  - Advanced level, error messages
- **Info/Neutral**: #6b7280 (Gray)
  - Text, secondary information

### Grayscale
```
--gray-50:   #f9fafb  (Lightest background)
--gray-100:  #f3f4f6  (Light sections)
--gray-200:  #e5e7eb  (Borders, dividers)
--gray-300:  #d1d5db  (Subtle elements)
--gray-700:  #374151  (Dark text)
--gray-900:  #1f2937  (Darkest text)
```

## Typography

### Font Stack
```css
font-family: 'Segoe UI', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Heading Scale
- **H1**: 2.5rem (40px), 800 weight - Page titles
- **H2**: 2rem (32px), 700 weight - Section titles
- **H3**: 1.5rem (24px), 700 weight - Subsection titles
- **Body**: 1rem (16px), 400 weight - Regular text
- **Small**: 0.875rem (14px), 400 weight - Helper text

### Font Weights
- **Light**: 300 (subtitles)
- **Regular**: 400 (body text)
- **Medium**: 500 (buttons)
- **Bold**: 700 (headings)
- **Extra Bold**: 800 (hero titles)

## Spacing System

8px grid system (multiples of 8px for consistency):

```css
/* Spacing scale */
0.5rem   (8px)   - xs padding
1rem     (16px)  - sm padding
1.5rem   (24px)  - md padding
2rem     (32px)  - lg padding
3rem     (48px)  - xl padding
4rem     (64px)  - 2xl padding
```

### Usage
- **Margin between sections**: 2rem-3rem
- **Padding inside cards**: 1.5rem-2rem
- **Gap between grid items**: 1rem-2rem
- **Component internal spacing**: 0.75rem-1rem

## Components Styling

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

/* Secondary Button */
.btn-secondary {
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 0.75rem 1.5rem;
}

.btn-secondary:hover {
  background: #667eea;
  color: white;
}
```

### Cards

```css
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
```

### Badges/Labels

```css
.badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge.beginner {
  background: #d1fae5;
  color: #045a4e;
}

.badge.intermediate {
  background: #fef3c7;
  color: #92400e;
}

.badge.advanced {
  background: #fee2e2;
  color: #991b1b;
}
```

### Progress Bar

```css
.progress-bar {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}
```

## Animations

### Transitions
```css
transition: all 0.3s ease;
transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.2s ease;
```

### Keyframes
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Apply animations */
.fade-in {
  animation: fadeIn 0.3s ease-out;
}
```

### Hover Effects
- **Scale**: `transform: scale(1.02)` for buttons
- **Translate**: `transform: translateY(-8px)` for cards
- **Opacity**: `opacity: 0.8` for links
- **Shadow**: Increase box-shadow on hover

## Responsive Design

### Breakpoints
```css
Mobile-first approach:
- 320px:    Extra small phones
- 640px:    Small phones and tablets
- 768px:    Tablets
- 1024px:   Small laptops
- 1200px:   Large screens
- 1400px:   Extra large screens
```

### Media Queries
```css
/* Tablet and up */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
  }
}

/* Large screens */
@media (min-width: 1200px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## Component Examples

### Card Component
```typescript
// CourseCard.tsx
<div className="course-card">
  <div className="course-image">
    <img src={course.image} alt={course.title} />
    <span className={`course-level ${course.level}`}>
      {course.level}
    </span>
  </div>
  <div className="course-content">
    <h3>{course.title}</h3>
    <p>{course.description}</p>
    <button className="btn-primary">Enroll</button>
  </div>
</div>
```

### Form Component
```typescript
// LoginForm.tsx
<form className="auth-form">
  <div className="form-group">
    <label>Email</label>
    <input type="email" placeholder="user@example.com" />
  </div>
  <button className="btn-submit">Sign In</button>
</form>
```

## CSS Organization

### File Structure
```
src/
├── App.css           # Global styles
├── index.css         # Base styles
└── components/
    ├── Header.css    # Component-specific styles
    ├── CourseCard.css
    └── LessonPlayer.css
```

### Best Practices
1. **Component-scoped CSS**: Each component has its own CSS file
2. **BEM Naming**: `.component__element--modifier`
3. **CSS Variables**: Use custom properties for theming
4. **Mobile-first**: Start with mobile, enhance for larger screens
5. **Accessibility**: Sufficient color contrast, focus states

## Dark Mode (Future)

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #1f2937;
    --text-primary: #f9fafb;
  }
}
```

## Accessibility

### Color Contrast
- All text meets WCAG AA standards (4.5:1 minimum)
- Focus states clearly visible
- Use semantic HTML

### Focus States
```css
button:focus-visible {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}
```

## Browser Support

Target modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Supports:
- CSS Grid
- Flexbox
- CSS Variables
- Gradients
- Animations
- Transforms
