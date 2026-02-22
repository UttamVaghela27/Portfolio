import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import './Resume.css';

const Resume = () => {
    const experiences = [
        {
            title: 'Junior Web Developer',
            company: 'Frontbit Solution',
            period: 'April 2025 - October 2025',
            description: 'Assisted in building responsive websites and implementing CMS solutions.'
        }
    ];

    const education = [
        {
            title: 'Bachelor of Computer Application',
            institution: 'VNSGU University',
            period: '2022 - 2025',
            description: 'Focused on computer science, software development, and IT skills'
        }
    ];

    return (
        <section className="resume" id="resume">
            <div className="section-header">
                <h2 className="section-title">My Journey</h2>
                <div className="section-underline"></div>
            </div>

            <div className="resume-grid">
                <div className="resume-column">
                    <div className="column-header">
                        <Briefcase size={24} className="column-icon" />
                        <h3>Experience</h3>
                    </div>
                    <div className="timeline">
                        {experiences.map((item, index) => (
                            <div
                                key={index}
                                className="timeline-item"
                            >
                                <div className="timeline-marker"></div>
                                <div className="timeline-content glass">
                                    <div className="timeline-date"><Calendar size={14} /> {item.period}</div>
                                    <h4>{item.title}</h4>
                                    <span className="company">{item.company}</span>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="resume-column">
                    <div className="column-header">
                        <GraduationCap size={24} className="column-icon" />
                        <h3>Education</h3>
                    </div>
                    <div className="timeline">
                        {education.map((item, index) => (
                            <div
                                key={index}
                                className="timeline-item"
                            >
                                <div className="timeline-marker"></div>
                                <div className="timeline-content glass">
                                    <div className="timeline-date"><Calendar size={14} /> {item.period}</div>
                                    <h4>{item.title}</h4>
                                    <span className="institution">{item.institution}</span>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
