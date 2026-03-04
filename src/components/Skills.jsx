import React from 'react';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            skills: ["C", "C++", "Java"]
        },
        {
            title: "Frontend",
            skills: ["HTML", "CSS", "ReactJS"]
        },
        {
            title: "Backend & DB",
            skills: ["Node.js", "Express.js", "Django", "MongoDB"]
        },
        {
            title: "Tools & Core Concepts",
            skills: ["GitHub", "VS Code", "Postman", "PowerBI", "Adya Ai", "DSA", "OOPS", "DBMS", "OS"]
        }
    ];

    return (
        <section id="skills" className="section-container">
            <h2 className="section-title">Technical Skills</h2>

            <div className="skills-grid">
                {skillCategories.map((category, index) => (
                    <div className="skill-category glass-card" key={index}>
                        <h3 className="category-title">{category.title}</h3>
                        <div className="skills-list">
                            {category.skills.map((skill, i) => (
                                <span className="skill-tag" key={i}>{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
