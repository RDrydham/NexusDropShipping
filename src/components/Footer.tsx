import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-newsletter">
          <div>
            <h3>Stay Ahead of the Future</h3>
            <p>Get exclusive drops, AI-curated deals, and early access to new products.</p>
          </div>
          <div className="footer-newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn-primary">Subscribe <ArrowRight size={16}/></button>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="footer-logo"><Sparkles size={20}/> NEXUS</Link>
            <p className="footer-about">AI-powered premium shopping platform. The future of e-commerce is here.</p>
            <div className="footer-contact">
              <span><Mail size={14}/> support@nexus.store</span>
              <span><Phone size={14}/> +1 (800) NEXUS-AI</span>
              <span><MapPin size={14}/> San Francisco, CA</span>
            </div>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <Link to="/shop">All Products</Link>
            <Link to="/deals">Flash Deals</Link>
            <Link to="/shop">New Arrivals</Link>
            <Link to="/shop">Best Sellers</Link>
            <Link to="/shop">AI Picks</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/about">Careers</Link>
            <Link to="/about">Press</Link>
            <Link to="/about">Investors</Link>
            <Link to="/about">Blog</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <Link to="/about">Help Center</Link>
            <Link to="/about">Shipping Info</Link>
            <Link to="/about">Returns</Link>
            <Link to="/about">Track Order</Link>
            <Link to="/about">Contact</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 NEXUS. All rights reserved. Built with AI.</p>
          <div className="footer-badges">
            <span>🔒 SSL Secured</span>
            <span>✓ PCI Compliant</span>
            <span>🌍 Global Shipping</span>
            <span>💳 Secure Payments</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
