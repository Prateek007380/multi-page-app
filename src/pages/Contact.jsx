import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        console.log('Form submitted:', formData);
        
        setIsSubmitted(true);
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });

        setTimeout(() => {
            setIsSubmitted(false);
        }, 3000);
    };

    return (
        <div className="contact">
            <section className="contact-header">
                <div className="container">
                    <h1>Get In Touch</h1>
                    <p>We'd love to hear from you. Send us a message!</p>
                </div>
            </section>

            <section className="contact-content">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-form-wrapper">
                            <h2>Send us a Message</h2>
                            
                            {isSubmitted && (
                                <div className="success-message">
                                    ✓ Thank you! Your message has been sent successfully. We'll get back to you soon!
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your full name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your@email.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="What is this about?"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="6"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your message here..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-large btn-block">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        <div className="contact-info-wrapper">
                            <h2>Contact Information</h2>
                            
                            <div className="contact-info-card">
                                <div className="info-icon">📍</div>
                                <h3>Address</h3>
                                <p>
                                    KLU University , Vijayawada<br />
                                    Andhra Pradesh<br />
                                   India
                                </p>
                            </div>

                            <div className="contact-info-card">
                                <div className="info-icon">📧</div>
                                <h3>Email</h3>
                                <p>
                                    <a href="mailto:hello@prodev.com">hello@prodev.com</a><br />
                                    <a href="mailto:support@prodev.com">support@prodev.com</a>
                                </p>
                            </div>

                            <div className="contact-info-card">
                                <div className="info-icon">📱</div>
                                <h3>Phone</h3>
                                <p>
                                    <a href="tel:+1234567890">+91 1234506789</a><br />
                                    
                                </p>
                            </div>

                            <div className="contact-info-card">
                                <div className="info-icon">⏰</div>
                                <h3>Hours</h3>
                                <p>
                                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                                    Saturday: 10:00 AM - 4:00 PM<br />
                                    Sunday: Closed
                                </p>
                            </div>

                            <div className="social-links">
                                <a href="https://x.com/PrateekLohiya" title="Twitter">𝕏</a>
                                <a href="https://linkedin.com/in/prateeklohiya" title="LinkedIn">in</a>
                                <a href="https://github.com/Prateek007380" title="GitHub">⚙</a>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="map-section">
                <div className="map-placeholder">
                    <p>📍 Map Integration Coming Soon</p>
                </div>
            </section>
        </div>
    );
};

export default Contact;
