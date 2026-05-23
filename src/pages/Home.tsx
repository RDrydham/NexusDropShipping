import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Shield, Truck, Star, Clock, TrendingUp, Gift, Play } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, trendingProducts, flashDeals, aiPicks } from '../data/products';
import { useApp } from '../context/AppContext';
import './Home.css';

const Home: React.FC = () => {
  const { addToCart } = useApp();
  const [countdown, setCountdown] = useState({ h: 5, m: 23, s: 47 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const trustBadges = [
    { icon: <Shield size={24}/>, title: '100% Secure', desc: 'SSL Encrypted' },
    { icon: <Truck size={24}/>, title: 'Global Shipping', desc: 'Free over $50' },
    { icon: <Zap size={24}/>, title: 'Fast Delivery', desc: '2-7 business days' },
    { icon: <Gift size={24}/>, title: 'Easy Returns', desc: '30-day guarantee' },
  ];

  const testimonials = [
    { name: 'Jessica M.', role: 'Tech Enthusiast', text: "NEXUS completely changed how I shop online. The AI recommendations are scarily accurate — it's like they read my mind!", rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
    { name: 'David K.', role: 'Designer', text: "The product quality is exceptional. I've ordered 5 times and every delivery exceeded expectations. Premium experience all around.", rating: 5, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
    { name: 'Sarah L.', role: 'Fitness Coach', text: "Fast shipping, beautiful packaging, and the smart assistant helped me find exactly what I needed. 10/10 would recommend!", rating: 5, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  ];

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-grid-lines" />
        </div>
        <div className="container hero-content">
          <motion.div className="hero-text" initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <div className="hero-pill">
              <Sparkles size={14}/>
              <span>AI-Powered Shopping Experience</span>
            </div>
            <h1>The Future of<br/><span className="hero-gradient-text">Shopping is Here</span></h1>
            <p>Discover AI-curated premium products from around the world. Intelligent recommendations, lightning-fast delivery, and a shopping experience that feels like magic.</p>
            <div className="hero-cta">
              <Link to="/shop" className="btn-primary">Explore Collection <ArrowRight size={16}/></Link>
              <Link to="/deals" className="btn-outline"><Play size={16}/> View Deals</Link>
            </div>
            <div className="hero-stats">
              <div><strong>50K+</strong><span>Products</span></div>
              <div><strong>120+</strong><span>Countries</span></div>
              <div><strong>4.9★</strong><span>Rating</span></div>
              <div><strong>99%</strong><span>Satisfaction</span></div>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{duration:0.8,delay:0.3}}>
            <div className="hero-product-showcase glass">
              <img src="https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80" alt="Featured Product"/>
              <div className="hero-product-info">
                <span className="badge">AI Pick</span>
                <h3>Quantum X Ultra</h3>
                <p>$199.99</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            {trustBadges.map((badge, i) => (
              <motion.div key={i} className="trust-item glass" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}>
                <div className="trust-icon">{badge.icon}</div>
                <h4>{badge.title}</h4>
                <p>{badge.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label"><TrendingUp size={14}/> Trending Now</p>
              <h2 className="section-title">Most Popular Products</h2>
              <p className="section-desc">Curated by our AI based on global trends and customer favorites.</p>
            </div>
            <Link to="/shop" className="btn-outline">View All <ArrowRight size={14}/></Link>
          </div>
          <div className="product-grid">
            {trendingProducts.slice(0,4).map((p, i) => <ProductCard key={p.id} product={p} index={i}/>)}
          </div>
        </div>
      </section>

      {/* FLASH SALE */}
      <section className="section flash-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label"><Zap size={14}/> Flash Deals</p>
              <h2 className="section-title">Limited Time Offers</h2>
            </div>
            <div className="countdown">
              <div className="countdown-unit"><span>{String(countdown.h).padStart(2,'0')}</span><small>HRS</small></div>
              <span className="countdown-sep">:</span>
              <div className="countdown-unit"><span>{String(countdown.m).padStart(2,'0')}</span><small>MIN</small></div>
              <span className="countdown-sep">:</span>
              <div className="countdown-unit"><span>{String(countdown.s).padStart(2,'0')}</span><small>SEC</small></div>
            </div>
          </div>
          <div className="product-grid">
            {flashDeals.slice(0,4).map((p, i) => <ProductCard key={p.id} product={p} index={i}/>)}
          </div>
        </div>
      </section>

      {/* AI PICKS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label"><Sparkles size={14}/> AI Recommendations</p>
              <h2 className="section-title">Picked Just For You</h2>
              <p className="section-desc">Our AI analyzes millions of data points to find your perfect products.</p>
            </div>
            <Link to="/shop" className="btn-outline">View All <ArrowRight size={14}/></Link>
          </div>
          <div className="product-grid">
            {aiPicks.slice(0,4).map((p, i) => <ProductCard key={p.id} product={p} index={i}/>)}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="section brand-section">
        <div className="container">
          <div className="brand-grid">
            <motion.div className="brand-img-wrap" initial={{opacity:0,x:-40}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
              <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80" alt="Brand Story"/>
            </motion.div>
            <motion.div className="brand-text" initial={{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
              <p className="section-label">Our Story</p>
              <h2 className="section-title">Building the Future of Commerce</h2>
              <p className="section-desc" style={{maxWidth:'100%'}}>
                NEXUS was born from a simple vision: make premium products accessible to everyone, everywhere. We leverage AI to curate the world's best products, optimize pricing, and deliver an experience that rivals the most exclusive luxury brands.
              </p>
              <div className="brand-features">
                <div className="brand-feature"><Sparkles size={18}/><span>AI-Powered Curation</span></div>
                <div className="brand-feature"><Shield size={18}/><span>Quality Guaranteed</span></div>
                <div className="brand-feature"><Truck size={18}/><span>Global Network</span></div>
                <div className="brand-feature"><Zap size={18}/><span>Lightning Fast</span></div>
              </div>
              <Link to="/about" className="btn-primary" style={{marginTop:24}}>Learn More <ArrowRight size={16}/></Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div style={{textAlign:'center',marginBottom:48}}>
            <p className="section-label" style={{justifyContent:'center'}}><Star size={14}/> Testimonials</p>
            <h2 className="section-title">What Our Customers Say</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <motion.div key={i} className="testimonial-card glass" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}}>
                <div className="stars" style={{marginBottom:12}}>
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="#fbbf24" stroke="#fbbf24"/>)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.name}/>
                  <div>
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{textAlign:'center'}}>
          <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <p className="section-label" style={{justifyContent:'center'}}>Ready?</p>
            <h2 className="section-title" style={{maxWidth:600,margin:'0 auto 16px'}}>Start Your Premium Shopping Journey</h2>
            <p className="section-desc" style={{margin:'0 auto 32px'}}>Join 500,000+ customers experiencing the future of e-commerce.</p>
            <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap'}}>
              <Link to="/shop" className="btn-primary">Shop Now <ArrowRight size={16}/></Link>
              <Link to="/deals" className="btn-outline">See Deals <Zap size={16}/></Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
