import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Truck, Shield, RotateCcw, ChevronDown, ChevronUp, Minus, Plus, Share2, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import './ProductDetail.css';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!product) return <div className="container" style={{ paddingTop: 160, textAlign: 'center' }}><h2>Product not found</h2><Link to="/shop" className="btn-primary" style={{ marginTop: 20 }}>Back to Shop</Link></div>;

  const isWished = wishlist.includes(product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const faqs = [
    { q: 'What is the warranty?', a: 'All products come with a minimum 1-year manufacturer warranty. Extended protection plans available at checkout.' },
    { q: 'How long does shipping take?', a: `Estimated delivery: ${product.deliveryDays} business days. Express shipping available for faster delivery.` },
    { q: 'Can I return this product?', a: 'Yes! We offer a 30-day hassle-free return policy. If you are not satisfied, we will process a full refund.' },
    { q: 'Is this product authentic?', a: 'Absolutely. We source directly from authorized suppliers and every product goes through quality verification.' },
  ];

  return (
    <div className="pd-page">
      <div className="container">
        <div className="pd-breadcrumb">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.category}</span>
        </div>

        <div className="pd-main">
          <motion.div className="pd-gallery" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="pd-image-main">
              <img src={product.image} alt={product.name} />
              {product.badge && <span className="badge" style={{ position: 'absolute', top: 16, left: 16 }}>{product.badge}</span>}
              <span className="pcard-discount" style={{ position: 'absolute', top: 16, right: 16 }}>-{discount}%</span>
            </div>
          </motion.div>

          <motion.div className="pd-info" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            <p className="pd-category">{product.category}</p>
            <h1 className="pd-title">{product.name}</h1>

            <div className="pd-rating-row">
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.floor(product.rating) ? '#fbbf24' : 'none'} stroke="#fbbf24" />)}
              </div>
              <span>{product.rating}</span>
              <span className="pd-reviews">({product.reviews.toLocaleString()} reviews)</span>
              <span className="pd-sold">{product.sold.toLocaleString()} sold</span>
            </div>

            <div className="pd-price-block">
              <span className="pd-price">${product.price.toFixed(2)}</span>
              <span className="pd-original">${product.originalPrice.toFixed(2)}</span>
              <span className="pd-save">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
            </div>

            <p className="pd-desc">{product.description}</p>

            <div className="pd-specs">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="pd-spec"><span>{k}</span><strong>{v}</strong></div>
              ))}
            </div>

            {product.stock <= 15 && (
              <div className="pd-urgency">
                <div className="pd-urgency-bar"><div style={{ width: `${(product.stock / 50) * 100}%` }} /></div>
                <p>🔥 Only <strong>{product.stock}</strong> left in stock — order soon!</p>
              </div>
            )}

            <div className="pd-actions">
              <div className="pd-qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}><Plus size={16} /></button>
              </div>
              <button className="btn-primary pd-add-btn" onClick={() => { for (let i = 0; i < qty; i++) addToCart(product); }}>
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button className={`pd-wish-btn ${isWished ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)}>
                <Heart size={18} fill={isWished ? '#ff4d6a' : 'none'} />
              </button>
              <button className="pd-share-btn"><Share2 size={18} /></button>
            </div>

            <div className="pd-guarantees">
              <div><Truck size={16} /> Free shipping over $50</div>
              <div><Shield size={16} /> 1 Year Warranty</div>
              <div><RotateCcw size={16} /> 30-Day Returns</div>
            </div>

            <div className="pd-supplier glass">
              <Sparkles size={16} />
              <span>Fulfilled by <strong>{product.supplier}</strong> · Est. delivery: {product.deliveryDays} days</span>
            </div>
          </motion.div>
        </div>

        {/* FAQs */}
        <div className="pd-faq-section">
          <h2 className="section-title" style={{ fontSize: 24, marginBottom: 24 }}>Frequently Asked Questions</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="pd-faq glass" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <div className="pd-faq-q">
                <span>{faq.q}</span>
                {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
              {openFaq === i && <p className="pd-faq-a">{faq.a}</p>}
            </div>
          ))}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="section" style={{ paddingTop: 40 }}>
            <h2 className="section-title" style={{ fontSize: 24, marginBottom: 32 }}>Related Products</h2>
            <div className="product-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
