import React, { useEffect, useState } from 'react';
import SearchBar from '../component/SearchBar';
import CourseGrid from '../component/CourseGrid';
import axios from 'axios';

function CourseListPage() {
    const [courses, setCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [search, setSearch] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // TODO: Replace with your JWT retrieval logic
    const jwt = localStorage.getItem('token');

    useEffect(() => {
        fetchCategories();
        fetchCourses();
    }, []);

    useEffect(() => {
        filterCourses();
    }, [search, courses, selectedCategory, selectedDifficulty]);

    const fetchCategories = async () => {
        try {
            const res = await axios.get('/api/categories', {
                headers: { Authorization: `Bearer ${jwt}` },
            });
            setCategories(res.data);
        } catch (err) {
            setError('Failed to load categories');
        }
    };

    const fetchCourses = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.get('/api/courses', {
                headers: { Authorization: `Bearer ${jwt}` },
            });
            setCourses(res.data);
        } catch (err) {
            setError('Failed to load courses');
        } finally {
            setLoading(false);
        }
    };

    const filterCourses = () => {
        let filtered = courses;
        if (search) {
            filtered = filtered.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));
        }
        if (selectedCategory) {
            filtered = filtered.filter(c => c.category_id === selectedCategory);
        }
        if (selectedDifficulty) {
            filtered = filtered.filter(c => c.difficulty === selectedDifficulty);
        }
        setFilteredCourses(filtered);
    };

    return (
        <div style={{ minHeight: '100vh', width: '100vw', background: '#F6F8FB', padding: '32px 0' }}>
            <div style={{
                maxWidth: 1200,
                margin: '0 auto',
                background: '#fff',
                borderRadius: 24,
                boxShadow: '0 2px 16px #e0e0e0',
                padding: '40px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 32,
            }}>
                <h1 style={{ fontWeight: 700, fontSize: 36, marginBottom: 0, color: '#22314F' }}>Course Listing</h1>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 16,
                    marginTop: 8,
                    marginBottom: 8,
                }}>
                    <div style={{ flex: 2, minWidth: 220 }}>
                        <SearchBar value={search} onChange={setSearch} />
                    </div>
                    <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
                        style={{ borderRadius: 20, padding: '12px 24px', fontSize: 16, border: '1px solid #e0e0e0', minWidth: 180 }}>
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                    <select value={selectedDifficulty} onChange={e => setSelectedDifficulty(e.target.value)}
                        style={{ borderRadius: 20, padding: '12px 24px', fontSize: 16, border: '1px solid #e0e0e0', minWidth: 180 }}>
                        <option value="">All Difficulties</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>
                {loading && <div>Loading...</div>}
                {error && <div style={{ color: 'red' }}>{error}</div>}
                <CourseGrid courses={filteredCourses} />
            </div>
            <style>{`
                @media (max-width: 900px) {
                    .course-grid {
                        grid-template-columns: 1fr 1fr !important;
                    }
                }
                @media (max-width: 600px) {
                    .course-grid {
                        grid-template-columns: 1fr !important;
                    }
                    h1 {
                        font-size: 2rem !important;
                    }
                }
            `}</style>
        </div>
    );
}

export default CourseListPage;