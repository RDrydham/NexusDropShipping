import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search as SearchIcon, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import './Overlays.css';

const SearchOverlay: React.FC = () => {
  const { showSearch, setShowSearch, searchQuery, setSearchQuery } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (showSearch && inputRef.current) inputRef.current.focus();
  }, [showSearch]);

  const filtered = searchQuery.length > 1
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleSelect = (id: number) => {
    setShowSearch(false);
    setSearchQuery('');
    navigate(`/product/${id}`);
  };

  const trending = ['Smart Watch', 'Wireless Earbuds', 'LED Panels', 'Gaming Mouse'];

  return (
    <AnimatePresence>
      {showSearch && (
        <>
          <motion.div className="overlay-bg" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setShowSearch(false)} />
          <motion.div className="search-overlay" initial={{opacity:0,y:-40}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-40}}>
            <div className="search-bar-wrap">
              <SearchIcon size={20} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search products, categories..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button onClick={() => setShowSearch(false)}><X size={20}/></button>
            </div>
            {searchQuery.length <= 1 && (
              <div className="search-suggestions">
                <p className="search-label"><TrendingUp size={14}/> Trending Searches</p>
                <div className="search-tags">
                  {trending.map(t => (
                    <button key={t} className="search-tag" onClick={() => setSearchQuery(t)}>{t}</button>
                  ))}
                </div>
              </div>
            )}
            {filtered.length > 0 && (
              <div className="search-results">
                {filtered.slice(0,6).map(p => (
                  <button key={p.id} className="search-result-item" onClick={() => handleSelect(p.id)}>
                    <img src={p.image} alt={p.name} />
                    <div>
                      <h4>{p.name}</h4>
                      <p>${p.price.toFixed(2)}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
            {searchQuery.length > 1 && filtered.length === 0 && (
              <p style={{padding:24,textAlign:'center',color:'var(--text-secondary)'}}>No products found</p>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
