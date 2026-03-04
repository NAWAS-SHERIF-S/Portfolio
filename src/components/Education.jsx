import React from 'react';
import './Education.css';

const Education = () => {
    const educationData = [
        {
            institution: "Sri Eshwar College of Engineering",
            degree: "B.E. Computer Science and Engineering",
            duration: "2024 - 2028",
            score: "8.07 CGPA (IIIrd Sem)"
        },
        {
            institution: "St. John's Matriculation Higher Secondary School",
            degree: "Higher Secondary",
            duration: "2022 - 2024",
            score: "85.7%"
        },
        {
            institution: "St. John's Matriculation Higher Secondary School",
            degree: "Secondary School",
            duration: "2021 - 2022",
            score: "91.4%"
        }
    ];

    return (
        <section id="education" className="section-container">
            <h2 className="section-title">Education</h2>

            <div className="education-timeline">
                {educationData.map((edu, index) => (
                    <div className="timeline-item" key={index}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-content glass-card">
                            <div className="edu-header">
                                <h3 className="edu-institution">{edu.institution}</h3>
                                <span className="edu-duration">{edu.duration}</span>
                            </div>
                            <p className="edu-degree">{edu.degree}</p>
                            <p className="edu-score">Score: <span>{edu.score}</span></p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;
