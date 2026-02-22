import './About.css';
import profileImg from '../assets/UV.png';

const About = () => {

    return (
        <section className="about" id="about">
            <div className="section-header">
                <h2 className="section-title">About Me</h2>
                <div className="section-underline"></div>
            </div>

            <div className="about-grid">
                <div className="about-text">
                    <h3>I'm a Developer with a passion for clean code and user-centric design.</h3>
                    <p>
                        I’m a passionate developer starting my professional journey, focused on building clean, user-friendly web applications. I enjoy learning new technologies and turning ideas into intuitive, visually appealing experiences.


                    </p>

                </div>

                <div className="about-image">
                    <div className="image-wrapper">
                        <img src={profileImg} alt="Profile" loading="lazy" />
                        <div className="image-border"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
