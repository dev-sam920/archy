import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Css/Landing.css";
import { FaFolderOpen, FaUsers, FaDatabase, FaClock, FaRocket, FaCalendarAlt } from "react-icons/fa";

const Landing = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        // Optionally, remove user data too:
        // localStorage.removeItem('user');
        setDropdownOpen(false);
        navigate('/login');
    };

    const handleProjectsClick = () => {
        navigate('/my-projects');
    };

    const handleGetStarted = () => {
        navigate('/my-projects', { state: { openModal: true } });
    };

    return (
        <div className="landing-container">
            <header className="landing-header">
                <div>
                    <h1 className="landing-greeting">
                        {isLoggedIn ? `Welcome, ${user.name}!` : 'Welcome to ARCHY'}
                    </h1>
                    <p className="landing-subtitle">Build, track and share your projects</p>
                </div>

                <div className="landing-header-right">
                    {isLoggedIn ? (
                        <div className="user-profile" tabIndex={0} onClick={() => setDropdownOpen(!dropdownOpen)}>
                            <div className="user-avatar">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="user-name">{user.name}</span>
                            <svg className="dropdown-arrow" width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            {dropdownOpen && (
                                <div className="user-dropdown">
                                    <button onClick={handleLogout} className="dropdown-item">Logout</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="landing-auth">
                            <Link to="/login" className="auth-btn" title="Login">
                                <span className="auth-label">Login</span>
                            </Link>

                            <Link to="/signup" className="auth-btn auth-signup" title="Sign up">
                                <span className="auth-label">Sign up</span>
                            </Link>
                        </div>
                    )}
                </div>
            </header>
            <section className="landing-stats">
                <div className="landing-stat-card" onClick={() => navigate('/my-projects')} style={{ cursor: 'pointer' }}>
                    <FaFolderOpen className="landing-stat-icon" />
                    <div>
                        <div className="landing-stat-title">My Projects</div>
                        <div className="landing-stat-value">0</div>
                    </div>
                </div>
                <div className="landing-stat-card">
                    <FaUsers className="landing-stat-icon" />
                    <div>
                        <div className="landing-stat-title">Teams</div>
                        <div className="landing-stat-value">0</div>
                    </div>
                </div>
                <div className="landing-stat-card">
                    <FaDatabase className="landing-stat-icon" />
                    <div>
                        <div className="landing-stat-title">Databases Created</div>
                        <div className="landing-stat-value">0</div>
                    </div>
                </div>
                <div className="landing-stat-card">
                    <FaClock className="landing-stat-icon" />
                    <div>
                        <div className="landing-stat-title">Build Minutes</div>
                        <div className="landing-stat-value">0/300</div>
                    </div>
                </div>
                {/* <button className="landing-whatsapp-btn">Setup WhatsApp</button> */}
            </section>
            <section className="landing-recent">
                <h2>Recently Deployed</h2>
                <div className="landing-recent-card">
                    <FaRocket className="landing-recent-icon" />
                    <div className="landing-recent-content">
                        <h3>Ready to Deploy?</h3>
                        <p>Ship your first project to the stars.</p>
                        <button 
                            className="landing-getstarted-btn"
                            onClick={handleGetStarted}
                        >
                            + Get started
                        </button>
                    </div>
                </div>
            </section>
            <section className="landing-streaks">
                <div className="landing-streaks-card">
                    <FaCalendarAlt className="landing-streaks-icon" />
                    <div>
                        <div className="landing-streaks-title">Deployment Streaks</div>
                        <div className="landing-streaks-desc">Your deployment history over the past year</div>
                    </div>
                </div>
            </section>
            <div className="projects-section" onClick={handleProjectsClick}>
                <h2>My Projects</h2>
                {/* ...existing project content... */}
            </div>
        </div>
    );
};

export default Landing;