import React from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { Routes, Route, useNavigate } from 'react-router-dom';
import CourseListPage from './pages/CourseListPage';

import CourseViewPage from './pages/CourseViewPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(!!localStorage.getItem('token'));
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate('/courses');
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/courses" element={isAuthenticated ? <CourseListPage /> : <LoginPage onLogin={handleLogin} />} />
      <Route path="/courses/:id" element={isAuthenticated ? <CourseViewPage /> : <LoginPage onLogin={handleLogin} />} />
      <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
    </Routes>
  );
}

export default App;
