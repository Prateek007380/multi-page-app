import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about">
            <section className="about-hero">
                <div className="container">
                    <h1>About ProDev</h1>
                    <p>
                        Building the next generation of web developers with comprehensive, accessible resources
                    </p>
                </div>
            </section>

            <section className="mission">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-item">
                            <h2>Our Mission</h2>
                            <p>
                                At ProDev, we believe that everyone should have access to high-quality web development education. Our mission is to provide clear, practical, and beginner-friendly resources that help aspiring developers build amazing applications.
                            </p>
                            <p>
                                We focus on real-world practices used by professional developers, ensuring that you learn skills that matter in today's job market.
                            </p>
                        </div>
                        <div className="mission-item">
                            <h2>Our Vision</h2>
                            <p>
                                We envision a world where web development is accessible to everyone, regardless of background or experience level. We're committed to creating inclusive, well-structured learning paths that respect learners' time and intelligence.
                            </p>
                            <p>
                                By combining best practices with practical examples, we're building a community of skilled developers who create beautiful, functional, and accessible web applications.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="values">
                <div className="container">
                    <h2 className="section-title">Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">🎓</div>
                            <h3>Quality Education</h3>
                            <p>
                                We provide comprehensive, well-researched content that covers both fundamentals and advanced concepts.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">♿</div>
                            <h3>Accessibility</h3>
                            <p>
                                All our resources are accessible to everyone, following WCAG guidelines and best practices.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">💼</div>
                            <h3>Professionalism</h3>
                            <p>
                                We maintain high standards in everything we do, ensuring professional-grade materials and support.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🤝</div>
                            <h3>Community</h3>
                            <p>
                                We foster a supportive community where developers learn from each other and grow together.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">⏰</div>
                            <h3>Respect for Time</h3>
                            <p>
                                We believe your time is valuable. Our resources are focused and efficient, avoiding unnecessary complexity.
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🚀</div>
                            <h3>Innovation</h3>
                            <p>
                                We stay current with the latest technologies and best practices in web development.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="team">
                <div className="container">
                    <h2 className="section-title">Meet Our Team</h2>
                    <div className="team-grid">
                        <div className="team-member">
                            <div className="member-avatar">👨‍💼</div>
                            <h3>Prateek Lohiya</h3>
                            <p className="member-role">Founder & Lead Developer</p>
                            <p className="member-bio">
                                10+ years of experience in web development with a passion for teaching.
                            </p>
                        </div>
                        <div className="team-member">
                            <div className="member-avatar">👩‍💻</div>
                            <h3>Afrah Khan</h3>
                            <p className="member-role">Design Lead</p>
                            <p className="member-bio">
                                Specializing in user-centered design and accessible interfaces.
                            </p>
                        </div>
                        <div className="team-member">
                            <div className="member-avatar">👨‍🏫</div>
                            <h3>Divyanshu Goyal</h3>
                            <p className="member-role">Content Creator</p>
                            <p className="member-bio">
                                Expert in explaining complex concepts in simple, relatable ways.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="stats">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3 className="stat-number">5000+</h3>
                            <p className="stat-label">Active Learners</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">50+</h3>
                            <p className="stat-label">Resources Available</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">100%</h3>
                            <p className="stat-label">Satisfaction Rate</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">15+</h3>
                            <p className="stat-label">Expert Contributors</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
