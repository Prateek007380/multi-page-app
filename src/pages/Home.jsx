import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

const Home = () => {
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="home">
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1>Welcome to ProDev</h1>
                        <p className="hero-subtitle">
                            Professional development resources for modern web applications
                        </p>
                        <div className="hero-buttons">
                            <Link to="/products" className="btn btn-primary btn-large">
                                Explore Products
                            </Link>
                            <Link to="/about" className="btn btn-secondary btn-large">
                                Learn More
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="hero-shape"></div>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="container">
                    <h2 className="section-title">Why Choose ProDev?</h2>
                    <div className="grid grid-3">
                        <div className="feature-card">
                            <div className="feature-icon">📚</div>
                            <h3>Comprehensive Resources</h3>
                            <p>
                                Carefully curated materials covering everything from basics to advanced concepts in modern web development.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💡</div>
                            <h3>Best Practices</h3>
                            <p>
                                Learn industry-standard practices used by professional developers at leading tech companies.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🎯</div>
                            <h3>Beginner Friendly</h3>
                            <p>
                                Perfect for first-year students and newcomers to development. Clear explanations and hands-on examples.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="featured-products">
                <div className="container">
                    <h2 className="section-title">Featured Products</h2>
                    <div className="grid grid-3">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <Link to="/products" className="btn btn-primary btn-large">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Learning?</h2>
                        <p>
                            Join thousands of developers who are building amazing applications with modern tools and best practices.
                        </p>
                        <Link to="/contact" className="btn btn-primary btn-large">
                            Get Started Today
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
