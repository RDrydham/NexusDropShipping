import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';

const Wishlist: React.FC = () => {
  const { wishlist } = useApp();
  const wished = products.filter(p => wishlist.includes(p.id));

  return (
    <div style={{ paddingTop: 120, paddingBottom: 80, minHeight: '100vh' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="section-label"><Heart size={14} /> Wishlist</p>
          <h1 className="section-title">Your Saved Products</h1>
          <p className="section-desc" style={{ marginBottom: 40 }}>{wished.length} items in your wishlist</p>
        </motion.div>
        {wished.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Heart size={64} style={{ color: 'var(--text-secondary)', marginBottom: 16 }} />
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Your wishlist is empty</p>
            <Link to="/shop" className="btn-primary">Browse Products <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <div className="product-grid">
            {wished.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
