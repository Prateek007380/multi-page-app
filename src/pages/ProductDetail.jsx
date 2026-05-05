import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const product = products.find(p => p.id === parseInt(id));
    if (!product) {
        return (
            <div className="product-not-found">
                <div className="container">
                    <div className="not-found-content">
                        <h1>Product Not Found</h1>
                        <p>The product you're looking for doesn't exist.</p>
                        <Link to="/products" className="btn btn-primary">
                            Back to Products
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const relatedProducts = products.filter(
        p => p.category === product.category && p.id !== product.id
    ).slice(0, 3);

    return (
        <div className="product-detail">
            <section className="breadcrumb">
                <div className="container">
                    <Link to="/">Home</Link>
                    <span> / </span>
                    <Link to="/products">Products</Link>
                    <span> / </span>
                    <span>{product.name}</span>
                </div>
            </section>

            <section className="detail-section">
                <div className="container">
                    <div className="detail-grid">
                        <div className="detail-image">
                            <img src={product.image} alt={product.name} />
                        </div>

                        <div className="detail-info">
                            <p className="detail-category">{product.category}</p>
                            <h1>{product.name}</h1>
                            
                            <div className="detail-rating">
                                <span className="stars">⭐⭐⭐⭐⭐</span>
                                <span className="rating-text">(245 Reviews)</span>
                            </div>

                            <p className="detail-price">₹{product.price.toFixed(2)}</p>

                            <p className="detail-description">
                                {product.fullDescription}
                            </p>


                            <div className="features-section">
                                <h3>Key Features</h3>
                                <ul className="features-list">
                                    {product.features.map((feature, index) => (
                                        <li key={index}>
                                            <span className="feature-icon">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="detail-actions">
                                <button className="btn btn-primary btn-large">
                                    Add to Cart
                                </button>
                                <button className="btn btn-secondary btn-large">
                                    Add to Wishlist ♥
                                </button>
                            </div>

                            <div className="product-meta">
                                <div className="meta-item">
                                    <span className="meta-label">Availability:</span>
                                    <span className="meta-value">In Stock</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">Category:</span>
                                    <span className="meta-value">{product.category}</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-label">SKU:</span>
                                    <span className="meta-value">PRD-{product.id.toString().padStart(5, '0')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {relatedProducts.length > 0 && (
                <section className="related-products">
                    <div className="container">
                        <h2>Related Products</h2>
                        <div className="grid grid-3">
                            {relatedProducts.map(relatedProduct => (
                                <div key={relatedProduct.id} className="related-card">
                                    <div className="related-image">
                                        <img src={relatedProduct.image} alt={relatedProduct.name} />
                                    </div>
                                    <div className="related-info">
                                        <h4>{relatedProduct.name}</h4>
                                        <p className="related-price">₹{relatedProduct.price.toFixed(2)}</p>
                                        <Link 
                                            to={`/products/${relatedProduct.id}`}
                                            className="btn btn-secondary btn-block"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductDetail;
