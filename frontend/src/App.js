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
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (token) {
            verifyToken();
        }
    }, [token]);

    const verifyToken = async () => {
        setLoading(true);
        try {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            const response = await axios.get('/api/v1/auth/me');
            setUser(response.data);
            setCurrentView('dashboard');
        } catch (error) {
            localStorage.removeItem('token');
            setToken(null);
            setCurrentView('login');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
        localStorage.setItem('token', authToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        setCurrentView('dashboard');
        setMessage('<i class="material-icons">celebration</i> Welcome back! Login successful!');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleRegister = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
        localStorage.setItem('token', authToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        setCurrentView('dashboard');
        setMessage('<i class="material-icons">celebration</i> Account created successfully! Welcome aboard!');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleLogout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
        setCurrentView('login');
        setMessage('<i class="material-icons">logout</i> Logged out successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    const showMessage = (msg, type = 'success') => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    if (loading) {
        return (
            <div className="app">
                <div className="loading" style={{ justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                    <div className="spinner"></div>
                    <span>Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="app">
            <h1><i className="material-icons" style={{ fontSize: '2rem', marginRight: '0.5rem' }}>rocket_launch</i>TaskFlow - Modern Task Management</h1>
            {message && (
                <div className={`message ${message.includes('error') || message.includes('failed') ? 'error' : 'success'}`}
                    dangerouslySetInnerHTML={{ __html: message }}>
                </div>
            )}

            {!user ? (
                <div>
                    <div className="tab-nav">
                        <button
                            className={currentView === 'login' ? 'active' : ''}
                            onClick={() => setCurrentView('login')}
                        >
                            <i className="material-icons" style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>login</i>
                            Login
                        </button>
                        <button
                            className={currentView === 'register' ? 'active' : ''}
                            onClick={() => setCurrentView('register')}
                        >
                            <i className="material-icons" style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>person_add</i>
                            Register
                        </button>
                    </div>
                    <div className="auth-container">
                        {currentView === 'login' && <Login onLogin={handleLogin} showMessage={showMessage} />}
                        {currentView === 'register' && <Register onRegister={handleRegister} showMessage={showMessage} />}
                    </div>
                </div>
            ) : (
                <Dashboard user={user} onLogout={handleLogout} showMessage={showMessage} />
            )}
        </div>
    );
}

export default App;