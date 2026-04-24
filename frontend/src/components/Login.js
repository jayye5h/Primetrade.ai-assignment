import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLogin, showMessage }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);

    const { email, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post('/api/v1/auth/login', formData);
            onLogin(res.data.user, res.data.token);
        } catch (err) {
            showMessage(err.response?.data?.message || 'Login failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-center"><i className="material-icons" style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>waving_hand</i>Welcome Back!</h2>
            <p className="text-center mb-2" style={{ color: '#718096', fontSize: '0.9rem' }}>
                Sign in to your account to continue
            </p>
            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="email"><i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>email</i>Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={email}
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
                        placeholder="Enter your password"
                        required
                    />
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
                            Signing In...
                        </>
                    ) : (
                        <>
                            <i className="material-icons" style={{ fontSize: '1rem', marginRight: '0.5rem' }}>login</i>
                            Sign In
                        </>
                    )}
                </button>
            </form>
            <div className="text-center mt-2">
                <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                    Don't have an account? Switch to Register tab above
                </p>
            </div>
        </div>
    );
};

export default Login;