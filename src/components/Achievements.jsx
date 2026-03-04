import React from 'react';
import './Achievements.css';

const Achievements = () => {
    const codingProfiles = [
        { name: "LeetCode", stats: "Global Ranking: 87,019 | Contest Rating: 1740", link: "https://leetcode.com" },
        { name: "CodeChef", stats: "Solved 150+ Problems | Contest Rating: 1350", link: "https://codechef.com" },
        { name: "Codeforces", stats: "Solved 100+ Problems | Contest Rating: 1400", link: "https://codeforces.com" },
        { name: "SkillRack", stats: "Solved 2000+ Problems | 25 Certificates | 748 Bronzes", link: "https://skillrack.com" }
    ];

    return (
        <section id="achievements" className="section-container">
            <h2 className="section-title">Achievements & Profiles</h2>

            <div className="achievements-content">
                <div className="achievements-col glass-card">
                    <h3 className="sub-title">Top Achievements</h3>
                    <ul className="achievement-list">
                        <li>
                            <span className="trophy-icon">🏆</span>
                            <div>
                                <h4>Winner of Melinia'26 Hackathon</h4>
                                <span className="achievement-date">2025</span>
                            </div>
                        </li>
                        <li>
                            <span className="trophy-icon">🎖️</span>
                            <div>
                                <h4>Top 3 in Skillrack leaderboard</h4>
                                <p>Sri Eshwar College Of Engineering</p>
                                <span className="achievement-date">2025</span>
                            </div>
                        </li>
                    </ul>

                    <h3 className="sub-title mt-2">Certifications</h3>
                    <ul className="cert-list">
                        <li>Mastering Data Structures and Algorithms Using C and C++ <span>[Udemy, 2025]</span></li>
                        <li>Programming in Java <span>[Scaler, 2025]</span></li>
                        <li>SQL (Basic) Certification <span>[HackerRank, 2024]</span></li>
                        <li>C and Cpp Training <span>[IIT Bombay, 2024]</span></li>
                    </ul>
                </div>

                <div className="profiles-col glass-card">
                    <h3 className="sub-title">Coding Profiles</h3>
                    <div className="profiles-grid">
                        {codingProfiles.map((profile, i) => (
                            <a href={profile.link} target="_blank" rel="noreferrer" className="profile-card" key={i}>
                                <h4>{profile.name}</h4>
                                <p>{profile.stats}</p>
                                <div className="profile-arrow">→</div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
