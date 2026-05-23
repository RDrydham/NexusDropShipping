import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../data/products';
import './ProductCard.css';

interface Props { product: Product; index?: number; }

const ProductCard: React.FC<Props> = ({ product, index = 0 }) => {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const isWished = wishlist.includes(product.id);

  return (
    <motion.div
      className="pcard"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="pcard-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="pcard-badge">{product.badge}</span>}
        <span className="pcard-discount">-{discount}%</span>
        <div className="pcard-actions">
          <button
            className={`pcard-action-btn ${isWished ? 'wished' : ''}`}
            onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
            aria-label="Wishlist"
          >
            <Heart size={16} fill={isWished ? '#ff4d6a' : 'none'} />
          </button>
          <button
            className="pcard-action-btn"
            onClick={(e) => { e.preventDefault(); addToCart(product); }}
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
          <Link to={`/product/${product.id}`} className="pcard-action-btn" aria-label="View">
            <Eye size={16} />
          </Link>
        </div>
      </div>
      <Link to={`/product/${product.id}`} className="pcard-info">
        <p className="pcard-category">{product.category}</p>
        <h3 className="pcard-name">{product.name}</h3>
        <div className="pcard-rating">
          <Star size={13} fill="#fbbf24" stroke="#fbbf24" />
          <span>{product.rating}</span>
          <span className="pcard-reviews">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="pcard-price-row">
          <span className="pcard-price">${product.price.toFixed(2)}</span>
          <span className="pcard-original">${product.originalPrice.toFixed(2)}</span>
        </div>
        {product.stock <= 10 && (
          <p className="pcard-urgency">🔥 Only {product.stock} left!</p>
        )}
      </Link>
    </motion.div>
  );
};

export default ProductCard;
