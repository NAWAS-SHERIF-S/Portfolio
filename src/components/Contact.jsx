import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <footer id="contact" className="contact-section">
            <div className="contact-container glass-card">
                <h2 className="contact-title">Let's Connect</h2>
                <p className="contact-subtitle">
                    I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="contact-methods">
                    <a href="mailto:nawassherif525@gmail.com" className="contact-method">
                        <span className="method-icon">✉️</span>
                        <span className="method-text">nawassherif525@gmail.com</span>
                    </a>
                    <div className="contact-method">
                        <span className="method-icon">📱</span>
                        <span className="method-text">9095504717</span>
                    </div>
                </div>

                <div className="social-links">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn">LinkedIn</a>
                    <a href="https://github.com/nawassherif" target="_blank" rel="noreferrer" className="social-btn">GitHub</a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Nawas Sherif S. All Rights Reserved.</p>
                <p>Built with React & Vite</p>
            </div>
        </footer>
    );
};

export default Contact;
