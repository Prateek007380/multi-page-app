import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-overlay">
                    <Link to={`/products/${product.id}`} className="btn btn-primary">
                        View Details
                    </Link>
                </div>
            </div>

            <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                
                <div className="product-footer">
                    <span className="product-price">₹{product.price.toFixed(2)}</span>
                    <Link to={`/products/${product.id}`} className="product-link">
                        Learn More →
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
