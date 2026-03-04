import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-content">
                <h2 className="hero-greeting">Hi, I'm</h2>
                <h1 className="hero-name">Nawas Sherif S</h1>
                <h2 className="hero-role">Full Stack Developer</h2>

                <p className="hero-description">
                    A passionate software developer creating beautiful, scalable, and secure web applications. From MERN stack to Machine Learning, I build solutions that matter.
                </p>

                <div className="hero-buttons">
                    <a href="#contact" className="btn btn-primary">Hire Me</a>
                    <a href="https://github.com/nawassherif" target="_blank" rel="noreferrer" className="btn btn-secondary">View GitHub</a>
                </div>

                <div className="hero-stats">
                    <div className="stat-item">
                        <span className="stat-number">2000+</span>
                        <span className="stat-text">DSA Problems Solved</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">25</span>
                        <span className="stat-text">Certifications</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">Top 3</span>
                        <span className="stat-text">SkillRack Leaderboard</span>
                    </div>
                </div>
            </div>

            <div className="hero-visual">
                <div className="hero-shape shape-1"></div>
                <div className="hero-shape shape-2"></div>
                <div className="hero-shape shape-3"></div>
            </div>
        </section>
    );
};

export default Hero;
