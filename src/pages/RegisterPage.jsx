import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post('/api/register', {
                FullName: fullName,
                email,
                password, // <-- use 'password' not 'HashedPassword'
                Role: 'Student',
            });
            navigate('/login');
        } catch (err) {
            setError('Registration failed. Please check your details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F6F8FB', padding: 16 }}>
            <form
                onSubmit={handleSubmit}
                style={{
                    background: '#fff',
                    borderRadius: 24,
                    boxShadow: '0 2px 16px #e0e0e0',
                    padding: '40px 32px',
                    width: '100%',
                    maxWidth: 400,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20,
                }}
            >
                <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: 32, marginBottom: 8 }}>Register</h2>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    required
                    style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid #e0e0e0', fontSize: 16 }}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid #e0e0e0', fontSize: 16 }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid #e0e0e0', fontSize: 16 }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4, marginBottom: 4 }}>
                    <span style={{ fontWeight: 500, color: '#444', minWidth: 48 }}>Role</span>
                    <div style={{ display: 'flex', flex: 1, background: '#F6F8FB', borderRadius: 10, overflow: 'hidden', border: '1px solid #e0e0e0' }}>
                        <div style={{ flex: 1, padding: '8px 0', textAlign: 'center', background: '#fff', color: '#222', fontWeight: 600 }}>Student</div>
                        <div style={{ flex: 1, padding: '8px 0', textAlign: 'center', color: '#bbb', background: '#F6F8FB', fontWeight: 500, cursor: 'not-allowed' }}>Instructor</div>
                    </div>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    style={{ background: '#5B3CC4', color: '#fff', border: 'none', borderRadius: 20, padding: '14px 0', fontWeight: 700, fontSize: 20, cursor: 'pointer', marginTop: 8 }}
                >
                    {loading ? 'Registering...' : 'Register'}
                </button>
                {error && <div style={{ color: 'red', textAlign: 'center', marginTop: 8 }}>{error}</div>}
            </form>
        </div>
    );
}

export default RegisterPage;
