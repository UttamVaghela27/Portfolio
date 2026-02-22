import React from 'react';
import { Layout, Server, Database, Smartphone, Globe, Cpu } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const skillGroups = [
        {
            title: 'Frontend',
            icon: <Layout />,
            skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind']
        },
        {
            title: 'Backend',
            icon: <Server />,
            skills: ['Node.js', 'Express', 'MongoDB']
        },
        {
            title: 'Database',
            icon: <Database />,
            skills: ['PostgreSQL', 'MySQL']
        },
    ];

    return (
        <section className="skills" id="skills">
            <div className="section-header">
                <h2 className="section-title">Technical Skills</h2>
                <div className="section-underline"></div>
            </div>

            <div className="skills-grid">
                {skillGroups.map((group, index) => (
                    <div
                        key={index}
                        className="skill-group glass"
                    >
                        <div className="group-header">
                            <div className="group-icon">{group.icon}</div>
                            <h4>{group.title}</h4>
                        </div>
                        <div className="skill-list">
                            {group.skills.map(skill => (
                                <div key={skill} className="skill-item">
                                    <div className="skill-dot"></div>
                                    <span>{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
