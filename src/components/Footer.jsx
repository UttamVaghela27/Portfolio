import React from 'react';
import { Github, Linkedin, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer glass">
            <div className="footer-content">
                <div className="footer-logo">
                    <span>UV</span> Portfolio
                </div>
                <p className="copyright">
                    © {new Date().getFullYear()} Uttam Vaghela. Made with <Heart size={14} className="heart" /> and React.
                </p>
                <div className="footer-socials">
                    <a href="#"><Github size={20} /></a>
                    <a href="#"><Linkedin size={20} /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
