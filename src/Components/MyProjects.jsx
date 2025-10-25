import React, { useState } from 'react';
import '../Css/MyProjects.css';

export default function MyProjects() {
    const [showModal, setShowModal] = useState(false);

    const toggleModal = () => setShowModal(!showModal);

    return (
        <div className="projects-container">
            <header className="projects-header">
                <div className="search-bar">
                    <input type="text" placeholder="Search projects..." />
                </div>
                <div className="header-actions">
                    <button className="label-btn">
                        All Labels <span className="chevron-down">▼</span>
                    </button>
                    <button className="activity-btn">
                        Recent Activity <span className="chevron-down">▼</span>
                    </button>
                    <button className="add-new" onClick={toggleModal}>+ Add New</button>
                </div>
            </header>

            <div className="empty-state">
                <div className="empty-icon">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                </div>
                <h2>Ready to build something amazing?</h2>
                <p className="primary-text">
                    You haven't created any projects yet. Start your development<br />
                    journey by creating your first project.
                </p>
                <p className="secondary-text">
                    Deploy from GitHub, start from a template, or create from scratch.
                </p>
                <button className="add-new-btn" onClick={toggleModal}>+ Add New</button>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Create New Resource</h2>
                            <p>Choose from our available deployment and management options</p>
                            <button className="close-modal" onClick={toggleModal}>×</button>
                        </div>

                        <div className="modal-search">
                            <input type="text" placeholder="Search" />
                        </div>

                        <div className="resource-section">
                            <h3>Deployment</h3>
                            <div className="resource-grid">
                                <div className="resource-card">
                                    <div className="resource-icon github">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                        </svg>
                                    </div>
                                    <h4>Github Deployment</h4>
                                    <p>Create a new project from GitHub repository</p>
                                </div>
                                <div className="resource-card">
                                    <div className="resource-icon docker">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20.3 12c.44-.7.7-1.5.7-2.3C21 7.61 19.39 6 17.3 6c-.67 0-1.3.16-1.85.43A5.95 5.95 0 0 0 10 3c-3.31 0-6 2.69-6 6 0 .34.04.67.09 1C2.87 10.5 2 11.84 2 13.5 2 15.43 3.57 17 5.5 17h13c2.21 0 4-1.79 4-4 0-.34-.04-.67-.1-1h-2.1z" />
                                        </svg>
                                    </div>
                                    <h4>Dockerfile</h4>
                                    <p>Create a new project using Dockerfile</p>
                                </div>
                            </div>
                        </div>

                        
                    </div>
                </div>
            )}
        </div>
    );
}