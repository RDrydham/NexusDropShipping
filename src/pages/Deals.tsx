import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { flashDeals } from '../data/products';

const Deals: React.FC = () => (
  <div style={{ paddingTop: 120, paddingBottom: 80, minHeight: '100vh' }}>
    <div className="container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="section-label"><Zap size={14} /> Flash Deals</p>
        <h1 className="section-title">Today's Best Deals</h1>
        <p className="section-desc" style={{ marginBottom: 40 }}>Massive discounts on premium products. Limited time only!</p>
      </motion.div>
      <div className="product-grid">
        {flashDeals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </div>
  </div>
);

export default Deals;
