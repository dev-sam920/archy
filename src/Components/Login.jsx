import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Css/Auth.css';

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);

    const showMessage = (type, text) => {
        const popup = document.getElementById(`${type}-popup`);
        popup.textContent = text;
        popup.classList.add('show');
        setTimeout(() => popup.classList.remove('show'), 3000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Get user data from localStorage
            const storedUser = localStorage.getItem('user');
            if (!storedUser) {
                showMessage('error', 'No account found. Please sign up first.');
                return;
            }

            const userData = JSON.parse(storedUser);

            // Check if email and password match
            if (userData.email === formData.email && userData.password === formData.password) {
                showMessage('success', 'Login successful! Redirecting...');
                // Set login status
                localStorage.setItem('isLoggedIn', 'true');
                // Redirect after success message
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                showMessage('error', 'Incorrect email or password');
            }
        } catch (error) {
            showMessage('error', 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Welcome Back</h2>
                <p className="auth-subtitle">Log in to your account</p>

                <div id="error-popup" className="error-popup"></div>
                <div id="success-popup" className="success-popup"></div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <button type="submit" className="auth-submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>

                    <p className="auth-footer">
                        Don't have an account? <Link to="/signup">Sign up</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}