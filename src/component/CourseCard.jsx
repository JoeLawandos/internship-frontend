
import { useNavigate } from 'react-router-dom';

function CourseCard({ course, onEnroll, enrolled }) {
    const navigate = useNavigate();
    return (
        <div className="course-card" style={{ borderRadius: '16px', boxShadow: '0 2px 8px #e0e0e0', padding: 20, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img src={course.thumbnail} alt={course.title} className="course-card__image" style={{ width: '100%', borderRadius: '12px', marginBottom: 12 }} />
            <h3 style={{ margin: '8px 0 4px 0' }}>{course.title}</h3>
            <div className="course-card__instructor" style={{ color: '#666', fontSize: 14, marginBottom: 8 }}>
                {course.instructor_name}
            </div>
            {/* Optional: Progress bar placeholder */}
            {/* <div className="course-card__progress"><progress value={course.progress} max="100" /></div> */}
            <button
                className="course-card__view-btn"
                style={{ marginTop: 12, background: '#4F6AFB', color: '#fff', border: 'none', borderRadius: 20, padding: '8px 24px', fontWeight: 500, fontSize: 16, cursor: 'pointer' }}
                onClick={() => navigate(`/courses/${course.id}`)}
            >
                View Course
            </button>
        </div>
    );
}

export default CourseCard;