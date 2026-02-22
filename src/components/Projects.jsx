import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'MAC-OS',
            category: 'Web Application',
            image: 'https://images.unsplash.com/photo-1551533390-b80b6ffa7816?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            github: '#',
            demo: '#',
            tags: ['React', 'Tailwind']
        },
        {
            title: 'E-COMMERCE SHOPVIBE',
            category: 'Web Application',
            image: 'https://images.unsplash.com/photo-1664455340023-214c33a9d0bd?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            github: '#',
            demo: '#',
            tags: ['React', 'Tailwind', 'Stripe']
        },
    ];

    return (
        <section className="projects" id="projects">
            <div className="section-header">
                <h2 className="section-title">Selected Projects</h2>
                <div className="section-underline"></div>
            </div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="project-card glass"
                    >
                        <div className="project-image">
                            <img src={project.image} alt={project.title} loading="lazy" />
                            <div className="project-overlay">
                                <div className="project-links">
                                    <a href={project.github} className="link-icon glass"><Github size={20} /></a>
                                    <a href={project.demo} className="link-icon glass"><ExternalLink size={20} /></a>
                                </div>
                            </div>
                        </div>
                        <div className="project-info">
                            <span className="project-category">{project.category}</span>
                            <h4 className="project-title">{project.title}</h4>
                            <div className="project-tags">
                                {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
