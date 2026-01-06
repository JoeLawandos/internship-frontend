import React from 'react';

function CourseInfoCard({ course }) {
    return (
        <div className="course-info-card" style={{ background: '#fff', borderRadius: 16, padding: 24, display: 'flex', alignItems: 'center', gap: 24, boxShadow: '0 2px 8px #e0e0e0' }}>
            <img src={course.thumbnail || 'https://via.placeholder.com/120x80?text=No+Image'} alt={course.title || 'No Title'} style={{ width: 120, height: 80, borderRadius: 12, objectFit: 'cover' }} />
            <div>
                <div style={{ fontWeight: 600, fontSize: 18 }}>{course.title || 'No Title'}</div>
                <div style={{ color: '#666', fontSize: 15, margin: '4px 0' }}>{course.instructor_name || 'No Instructor'}</div>
                <button style={{ marginTop: 12, background: '#4F6AFB', color: '#fff', border: 'none', borderRadius: 20, padding: '8px 24px', fontWeight: 500, fontSize: 16, cursor: 'pointer' }}>
                    View Course
                </button>
            </div>
        </div>
    );
}

export default CourseInfoCard;
