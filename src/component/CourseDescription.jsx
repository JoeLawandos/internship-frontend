import React from 'react';

function CourseDescription({ description }) {
    return (
        <div className="course-description" style={{ marginTop: 32, marginBottom: 32 }}>
            <h3>Description</h3>
            <p style={{ color: '#444', fontSize: 16, marginTop: 8 }}>{description || 'No description available.'}</p>
        </div>
    );
}

export default CourseDescription;
