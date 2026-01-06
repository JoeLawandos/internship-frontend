import React from 'react';

function LessonList({ lessons, onLessonClick, completedLessonIds }) {
    return (
        <div className="lesson-list" style={{ background: '#fff', borderRadius: 16, padding: 24, marginTop: 24 }}>
            <h3 style={{ marginBottom: 16 }}>Lessons</h3>
            {lessons.length === 0 ? (
                <div style={{ color: '#888', fontSize: 15 }}>No lessons available.</div>
            ) : (
                <ol style={{ paddingLeft: 20 }}>
                    {lessons.map((lesson, idx) => (
                        <li key={lesson.id} style={{ marginBottom: 12, color: completedLessonIds?.includes(lesson.id) ? '#4F6AFB' : '#222' }}>
                            <span
                                style={{ cursor: 'pointer', textDecoration: completedLessonIds?.includes(lesson.id) ? 'line-through' : 'none' }}
                                onClick={() => onLessonClick && onLessonClick(lesson)}
                            >
                                {lesson.title}
                            </span>
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}

export default LessonList;
