import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CourseInfoCard from '../component/CourseInfoCard';
import CourseDescription from '../component/CourseDescription';
import LessonList from '../component/LessonList';
import axios from 'axios';

function CourseViewPage() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [completedLessonIds, setCompletedLessonIds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // TODO: Replace with your JWT retrieval logic
    const jwt = localStorage.getItem('token');

    useEffect(() => {
        fetchCourse();
        fetchLessons();
        fetchCompletedLessons();
        // eslint-disable-next-line
    }, [id]);

    const fetchCourse = async () => {
        try {
            const res = await axios.get(`/api/courses/${id}`, {
                headers: { Authorization: `Bearer ${jwt}` },
            });
            setCourse(res.data);
        } catch (err) {
            setError('Failed to load course');
        } finally {
            setLoading(false);
        }
    };

    const fetchLessons = async () => {
        try {
            const res = await axios.get('/api/lessons', {
                params: { course_id: id },
                headers: { Authorization: `Bearer ${jwt}` },
            });
            setLessons(res.data);
        } catch (err) {
            setError('Failed to load lessons');
        }
    };

    const fetchCompletedLessons = async () => {
        try {
            const res = await axios.get('/api/lesson-completions', {
                params: { course_id: id },
                headers: { Authorization: `Bearer ${jwt}` },
            });
            setCompletedLessonIds(res.data.map(lc => lc.lessonId));
        } catch (err) {
            // ignore for now
        }
    };

    const handleLessonClick = async (lesson) => {
        // Mark lesson as completed
        try {
            await axios.post(`/api/lessons/${lesson.id}/complete`, {}, {
                headers: { Authorization: `Bearer ${jwt}` },
            });
            setCompletedLessonIds(prev => [...prev, lesson.id]);
        } catch (err) {
            setError('Failed to mark lesson as completed');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div style={{ color: 'red' }}>{error}</div>;
    if (!course) return null;

    return (
        <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #f5f7fa 0%, #e9ecf3 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: '100vw', boxSizing: 'border-box', padding: '5vw 0' }}>
            <div
                style={{
                    maxWidth: 1100,
                    width: '100%',
                    margin: '0 auto',
                    background: '#fff',
                    borderRadius: 24,
                    boxShadow: '0 4px 32px #e0e6f3',
                    padding: '5vw',
                    display: 'flex',
                    gap: 48,
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                }}
            >
                <div style={{ flex: 2, minWidth: 280 }}>
                    <h1 style={{ fontWeight: 700, fontSize: 36, marginBottom: 8 }}>{course.title}</h1>
                    <div style={{ color: '#4F6AFB', fontSize: 18, fontWeight: 500, marginBottom: 24 }}>
                        Instructor: {course.instructor_name}
                    </div>
                    <div style={{ marginBottom: 32 }}>
                        <div style={{ fontWeight: 600, fontSize: 22, marginBottom: 8 }}>Description</div>
                        <div style={{ color: '#444', fontSize: 16, lineHeight: 1.7 }}>{course.longDescription || course.long_description}</div>
                    </div>
                    <div>
                        <div style={{ fontWeight: 600, fontSize: 22, marginBottom: 16 }}>Lessons</div>
                        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e0e6f3', padding: 24, minWidth: 220 }}>
                            {lessons.length === 0 ? (
                                <div style={{ color: '#888', fontSize: 16 }}>No lessons available.</div>
                            ) : (
                                <ol style={{ paddingLeft: 24, margin: 0 }}>
                                    {lessons.map((lesson, idx) => (
                                        <li key={lesson.id} style={{ fontSize: 17, marginBottom: 12, color: '#222', borderBottom: idx < lessons.length - 1 ? '1px solid #f0f0f0' : 'none', paddingBottom: 8 }}>
                                            {lesson.title}
                                        </li>
                                    ))}
                                </ol>
                            )}
                        </div>
                    </div>
                </div>
                <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <CourseInfoCard course={course} />
                </div>
            </div>
            <div style={{ width: '100%', maxWidth: 1100, margin: '32px auto 0 auto', display: 'flex', justifyContent: 'center' }}>
                <button style={{ background: 'linear-gradient(90deg, #4F6AFB 0%, #6A8DFF 100%)', color: '#fff', border: 'none', borderRadius: 20, padding: '16px 48px', fontWeight: 600, fontSize: 20, cursor: 'pointer', boxShadow: '0 2px 8px #e0e6f3' }}>
                    Enroll in Course
                </button>
            </div>
            {/* Responsive styles */}
            <style>{`
                @media (max-width: 900px) {
                    .course-view-main {
                        flex-direction: column !important;
                        gap: 24px !important;
                        padding: 6vw !important;
                    }
                }
            `}</style>
        </div>
    );
}

export default CourseViewPage;
