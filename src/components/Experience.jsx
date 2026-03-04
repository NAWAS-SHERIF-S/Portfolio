import React from 'react';
import './Experience.css';

const Experience = () => {
    return (
        <section id="experience" className="section-container">
            <h2 className="section-title">Experience</h2>

            <div className="experience-container glass-card">
                <div className="exp-header">
                    <div className="exp-title-group">
                        <h3 className="exp-role">Full Stack MERN Intern</h3>
                        <span className="exp-company">Tech Solutions (Virtual)</span>
                    </div>
                    <div className="exp-date">
                        <span className="date-badge">2025</span>
                    </div>
                </div>

                <div className="exp-content">
                    <p className="exp-description">
                        Developed and deployed a MERN-based web application with React frontend, Node.js/Express backend, MongoDB database, and JWT authentication. Managed API development, integration, and production deployment on Render.
                    </p>

                    <h4 className="skills-acquired-title">Skills Acquired</h4>
                    <ul className="skills-acquired-list">
                        <li><strong>Frontend:</strong> React.js, Responsive UI Design, React Hooks</li>
                        <li><strong>Backend:</strong> Node.js, Express.js, RESTful API Development, JWT Authentication</li>
                        <li><strong>Database:</strong> MongoDB Atlas</li>
                        <li><strong>Deployment:</strong> Render, Production Build & Environment Configuration</li>
                    </ul>

                    <div className="exp-links">
                        <a href="#" className="exp-link-btn">View Full Details</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
