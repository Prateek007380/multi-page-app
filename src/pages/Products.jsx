import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Products.css';

const Products = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('name');

    const categories = ['All', ...new Set(products.map(p => p.category))];
    const filteredProducts = products
        .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
        .sort((a, b) => {
            if (sortBy === 'name') {
                return a.name.localeCompare(b.name);
            } else if (sortBy === 'price-low') {
                return a.price - b.price;
            } else if (sortBy === 'price-high') {
                return b.price - a.price;
            }
            return 0;
        });

    return (
        <div className="products-page">
            <section className="products-header">
                <div className="container">
                    <h1>Our Products</h1>
                    <p>
                        Explore our comprehensive collection of development and design resources
                    </p>
                </div>
            </section>

            <section className="products-content">
                <div className="container">
                    <div className="products-layout">
                        <aside className="products-sidebar">
                            <div className="filter-group">
                                <h3>Categories</h3>
                                <div className="filter-options">
                                    {categories.map(category => (
                                        <label key={category} className="filter-label">
                                            <input
                                                type="radio"
                                                name="category"
                                                value={category}
                                                checked={selectedCategory === category}
                                                onChange={(e) => setSelectedCategory(e.target.value)}
                                            />
                                            <span>{category}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </aside>

                        <div className="products-main">
                            <div className="products-controls">
                                <div className="results-count">
                                    <p>
                                        Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
                                    </p>
                                </div>
                                <div className="sort-control">
                                    <label htmlFor="sort">Sort by:</label>
                                    <select
                                        id="sort"
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                    >
                                        <option value="name">Name (A-Z)</option>
                                        <option value="price-low">Price (Low to High)</option>
                                        <option value="price-high">Price (High to Low)</option>
                                    </select>
                                </div>
                            </div>

                            {filteredProducts.length > 0 ? (
                                <div className="grid grid-3">
                                    {filteredProducts.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="no-products">
                                    <p>No products found in this category.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
