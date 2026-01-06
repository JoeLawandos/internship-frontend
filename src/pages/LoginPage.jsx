import React, { useState } from 'react';
import axios from 'axios';

function LoginPage({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post('/api/login', { email, password });
            const token = res.data.token || res.data.access_token;
            if (token) {
                localStorage.setItem('token', token);
                onLogin();
            } else {
                setError('No token received');
            }
        } catch (err) {
            setError('Invalid email or password');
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
                    padding: '40px 24px',
                    width: '100%',
                    maxWidth: 400,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                }}
            >
                <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: 28, marginBottom: 8 }}>Sign In</h2>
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
                <button
                    type="submit"
                    disabled={loading}
                    style={{ background: '#4F6AFB', color: '#fff', border: 'none', borderRadius: 20, padding: '12px 0', fontWeight: 600, fontSize: 18, cursor: 'pointer' }}
                >
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
                {error && <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>}
                <div style={{ textAlign: 'center', marginTop: 12, color: '#444', fontSize: 15 }}>
                    Don't have an account?{' '}
                    <a href="/register" style={{ color: '#4F6AFB', textDecoration: 'underline', fontWeight: 600 }}>Sign up</a>
                </div>
            </form>
        </div>
    );
}

export default LoginPage;
