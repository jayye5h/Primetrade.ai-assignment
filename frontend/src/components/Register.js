import React, { useState } from 'react';
import axios from 'axios';

const Register = ({ onRegister, showMessage }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'user',
    });
    const [loading, setLoading] = useState(false);

    const { username, email, password, role } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post('/api/v1/auth/register', formData);
            onRegister(res.data.user, res.data.token);
        } catch (err) {
            showMessage(err.response?.data?.message || 'Registration failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-center"><i className="material-icons" style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>celebration</i>Create Account</h2>
            <p className="text-center mb-2" style={{ color: '#718096', fontSize: '0.9rem' }}>
                Join us and start managing your tasks efficiently
            </p>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="username"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>person</i>Username</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={username}
                        onChange={onChange}
                        placeholder="Choose a unique username"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>email</i>Email Address</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        name="email"
                        onChange={onChange}
                        placeholder="Enter your email"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>lock</i>Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={password}
                        onChange={onChange}
                        placeholder="Create a strong password (min 6 chars)"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="role"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>account_circle</i>Account Type</label>
                    <select id="role" name="role" value={role} onChange={onChange}>
                        <option value="user">👤 Regular User</option>
                        <option value="admin">⚙️ Administrator</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="spinner"></div>
                            Creating Account...
                        </>
                    ) : (
                        <>
                            <i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>celebration</i>Create Account
                        </>
                    )}
                </button>
            </form>
            <div className="text-center mt-2">
                <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                    Already have an account? Switch to Login tab above
                </p>
            </div>
        </div>
    );
};

export default Register;