import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [currentView, setCurrentView] = useState('login');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // Verify token and get user info
            axios.get('/api/v1/auth/me')
                .then(response => {
                    setUser(response.data);
                    setCurrentView('dashboard');
                })
                .catch(() => {
                    localStorage.removeItem('token');
                    setToken(null);
                    setCurrentView('login');
                });
        }
    }, [token]);

    const handleLogin = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
        localStorage.setItem('token', authToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        setCurrentView('dashboard');
        setMessage('Login successful!');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleRegister = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
        localStorage.setItem('token', authToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        setCurrentView('dashboard');
        setMessage('Registration successful!');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleLogout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
        setCurrentView('login');
        setMessage('Logged out successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    const showMessage = (msg, type = 'success') => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="app">
            <h1>Task Management System</h1>
            {message && (
                <div className={`message ${message.includes('error') || message.includes('failed') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}

            {!user ? (
                <div>
                    <div>
                        <button
                            className={`btn ${currentView === 'login' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setCurrentView('login')}
                        >
                            Login
                        </button>
                        <button
                            className={`btn ${currentView === 'register' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setCurrentView('register')}
                        >
                            Register
                        </button>
                    </div>
                    {currentView === 'login' && <Login onLogin={handleLogin} showMessage={showMessage} />}
                    {currentView === 'register' && <Register onRegister={handleRegister} showMessage={showMessage} />}
                </div>
            ) : (
                <Dashboard user={user} onLogout={handleLogout} showMessage={showMessage} />
            )}
        </div>
    );
}

export default App;