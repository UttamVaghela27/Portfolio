import { ArrowRight, Code, Sparkles } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <div className="badge glass">
                    <Sparkles size={16} className="sparkle" />
                    <span>Available for New Projects</span>
                </div>

                <h1>
                    Building Digital <span className="gradient-text">Experiences</span> That Matter
                </h1>

                <p className="hero-subtitle">
                    I'm a Full Stack Developer specializing in building high-performance,
                    beautifully designed web applications that solve real-world problems.
                </p>

                <div className="hero-cta">
                    <a href="#projects" className="btn btn-primary">
                        View My Work <ArrowRight size={18} />
                    </a>
                    <a href="#contact" className="btn btn-secondary glass">
                        Let's Talk
                    </a>
                </div>
            </div>

            <div className="hero-visual">
                <div className="blob-bg"></div>
                <div className="code-card glass">
                    <div className="card-header">
                        <div className="dot red"></div>
                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>
                    <div className="card-body">
                        <pre>
                            <code>
                                <span className="token-keyword">const</span> <span className="token-function">portfolio</span> = {'{'} <br />
                                &nbsp;&nbsp;name: <span className="token-string">"Uttam Vaghela"</span>, <br />
                                &nbsp;&nbsp;role: <span className="token-string">"Full Stack Developer"</span>, <br />
                                &nbsp;&nbsp;skills: [<span className="token-string">"React"</span>, <span className="token-string">"Node"</span>, <span className="token-string">"AI"</span>], <br />
                                &nbsp;&nbsp;passion: <span className="token-string">"Building the future"</span> <br />
                                {'}'}
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
