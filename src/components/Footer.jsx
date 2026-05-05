import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>ProDev</h4>
                        <p>Building modern, professional web applications with React and best practices.</p>
                    </div>

                    <div className="footer-section">
                        <h5>Quick Links</h5>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About</a></li>
                            <li><a href="/products">Products</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h5>Resources</h5>
                        <ul>
                            <li><a href="https://linkedin.com/in/prateeklohiya" target="_blank" rel="noopener noreferrer">Linkedin</a></li>
                            <li><a href="https://github.com/Prateek007380" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                            <li><a href="https://x.com/PrateekLohiya" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h5>Contact</h5>
                        <ul>
                            <li><a href="mailto:hello@prodev.com">hello@prodev.com</a></li>
                            <li><a href="tel:+1234567890">+91 1234506789</a></li>
                            <li>KLU University , Vijayawada, Andhra Pradesh, India</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} ProDev. All rights reserved.</p>
                    <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
