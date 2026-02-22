import { Send, Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';
import { useState } from 'react';

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent successfully!');
        setFormState({ name: '', email: '', message: '' });
    };

    return (
        <section className="contact" id="contact">
            <div className="section-header">
                <h2 className="section-title">Get In Touch</h2>
                <div className="section-underline"></div>
            </div>

            <div className="contact-grid">
                <div className="contact-info">
                    <h3>Let's discuss your next project</h3>
                    <p>
                        I'm always open to discussing new projects, creative ideas or
                        opportunities to be part of your visions.
                    </p>

                    <div className="info-items">
                        <div className="info-item">
                            <div className="info-icon glass"><Mail size={20} /></div>
                            <div className="info-content">
                                <span>Email</span>
                                <p>uttamvaghela96@gmail.com</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon glass"><MapPin size={20} /></div>
                            <div className="info-content">
                                <span>Location</span>
                                <p>Surat, Gujarat</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container glass">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formState.name}
                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                required
                                value={formState.email}
                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                placeholder="Tell me about your project"
                                rows="5"
                                required
                                value={formState.message}
                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary submit-btn">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
