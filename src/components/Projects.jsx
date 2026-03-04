import React from 'react';
import './Projects.css';

const Projects = () => {
    const projectsData = [
        {
            title: "StudyFlow",
            date: "2025",
            stack: ["ReactJS", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
            description: "Developed a full-stack productivity web application to help students manage study schedules, track tasks, set goals, and monitor progress with secure authentication and real-time updates.",
            github: "https://github.com/nawassherif",
            color: "59, 130, 246" // Blue
        },
        {
            title: "Crime Pattern Predictor",
            date: "2025",
            stack: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Flask", "MongoDB"],
            description: "Built a machine learning-based crime prediction system that analyzes historical crime data, identifies patterns, and predicts crime-prone areas using classification models with data visualization dashboard.",
            github: "https://github.com/nawassherif",
            color: "139, 92, 246" // Purple
        },
        {
            title: "Home Service Platform",
            date: "2024",
            stack: ["Python", "Django", "MongoDB", "HTML", "CSS", "JavaScript", "JWT"],
            description: "Developed a full-stack web application for booking home services such as electricians, plumbers, and cleaners, featuring user authentication, service scheduling, real-time status tracking, and an admin dashboard.",
            github: "https://github.com/nawassherif",
            color: "236, 72, 153" // Pink
        }
    ];

    return (
        <section id="projects" className="section-container">
            <h2 className="section-title">Featured Projects</h2>

            <div className="projects-grid">
                {projectsData.map((project, index) => (
                    <div className="project-card glass-card" key={index} style={{ "--project-color": project.color }}>
                        <div className="project-header">
                            <h3 className="project-title">{project.title}</h3>
                            <span className="project-date">{project.date}</span>
                        </div>

                        <p className="project-description">{project.description}</p>

                        <div className="project-stack">
                            {project.stack.map((tech, i) => (
                                <span className="tech-tag" key={i}>{tech}</span>
                            ))}
                        </div>

                        <div className="project-footer">
                            <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                                View on GitHub
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                </svg>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
