import CourseCard from './CourseCard';
function CourseGrid({ courses, onEnroll, enrolledCourses }) {
    return (
        <div className="course-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 32,
            marginTop: 24,
        }}>
            {courses.map(course => (
                <CourseCard
                    key={course.id}
                    course={course}
                    onEnroll={onEnroll}
                    enrolled={enrolledCourses ? enrolledCourses.includes(course.id) : false}
                />
            ))}
        </div>
    );
}

export default CourseGrid;
