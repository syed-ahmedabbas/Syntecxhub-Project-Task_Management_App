import React, { useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { LoginUser, SignupUser } from '../api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { notify } from '../utils';

function Auth() {
    const { login } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const res = await LoginUser({
                    email: formData.email,
                    password: formData.password
                });
                if (res.success) {
                    const userObj = { name: res.name, email: res.email, _id: res._id };
                    const tokenVal = res.token || res.jwtToken;
                    login(userObj, tokenVal);
                    notify('Welcome back! Login successful.', 'success');
                } else {
                    notify(res.message || 'Login failed', 'error');
                }
            } else {
                const res = await SignupUser(formData);
                if (res.success) {
                    const userObj = { name: res.name, email: res.email, _id: res._id };
                    const tokenVal = res.token || res.jwtToken;
                    login(userObj, tokenVal);
                    notify('Account created successfully!', 'success');
                } else {
                    notify(res.message || 'Signup failed', 'error');
                }
            }
        } catch (err) {
            notify('An unexpected error occurred', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container d-flex flex-column align-items-center justify-content-center min-vh-100 position-relative py-5">
            <button
                onClick={toggleTheme}
                className="btn btn-theme-toggle rounded-circle p-2 position-absolute top-0 end-0 m-4 d-flex align-items-center justify-content-center shadow-sm"
                style={{ width: '42px', height: '42px' }}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                type="button"
            >
                {isDark ? <FaSun className="text-warning fs-5" /> : <FaMoon className="text-secondary fs-5" />}
            </button>

            <div className="card shadow-lg p-4 rounded-4 auth-card" style={{ maxWidth: '420px', width: '100%' }}>
                <div className="text-center mb-4">
                    <div className="mb-3 d-inline-flex align-items-center justify-content-center bg-white shadow-sm border p-2 rounded-4">
                        <img src="/favicon.png" alt="Task Manager Logo" style={{ width: '140px', height: '140px', objectFit: 'contain' }} />
                    </div>
                    <h3 className="fw-bold text-dark mb-1">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h3>
                    <p className="text-muted small">
                        {isLogin ? 'Sign in to access your task dashboard' : 'Join us to stay organized and productive'}
                    </p>
                </div>

                <div className="d-flex rounded-3 p-1 mb-4 border">
                    <button
                        className={`btn flex-fill rounded-2 fw-semibold ${isLogin ? 'btn-white shadow-sm' : 'text-secondary'}`}
                        onClick={() => setIsLogin(true)}
                        type="button"
                    >
                        Sign In
                    </button>
                    <button
                        className={`btn flex-fill rounded-2 fw-semibold ${!isLogin ? 'btn-white shadow-sm' : 'text-secondary'}`}
                        onClick={() => setIsLogin(false)}
                        type="button"
                    >
                        Sign Up
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="mb-3">
                            <label className="form-label fw-medium text-secondary small">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-control form-control-lg fs-6"
                                placeholder="John Doe"
                                required
                            />
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="form-label fw-medium text-secondary small">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control form-control-lg fs-6"
                            placeholder="name@example.com"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-medium text-secondary small">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-control form-control-lg fs-6"
                            placeholder="••••••••"
                            minLength={6}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-indigo btn-lg w-100 fw-semibold rounded-3 shadow-sm py-2"
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        ) : null}
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div className="text-center mt-4">
                    <p className="small text-muted mb-0">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            type="button"
                            className="btn btn-link p-0 small text-decoration-none fw-semibold"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Auth;
