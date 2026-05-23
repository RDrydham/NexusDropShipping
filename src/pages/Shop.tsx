import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Shop.css';

const Shop: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');

  let filtered = category === 'All' ? products : products.filter(p => p.category === category);

  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="shop-page">
      <div className="container">
        <motion.div className="shop-header" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <h1 className="section-title">Shop All Products</h1>
            <p className="section-desc">Discover {products.length}+ premium AI-curated products</p>
          </div>
        </motion.div>

        <div className="shop-filters">
          <div className="shop-categories">
            {categories.map(c => (
              <button key={c} className={`shop-cat-btn ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
          <select className="shop-sort" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <p className="shop-count">{filtered.length} products found</p>

        <div className="product-grid">
          {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </div>
  );
};

export default Shop;
