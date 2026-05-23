import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Target, Globe, Users, Award, TrendingUp } from 'lucide-react';
import './About.css';

const stats = [
  { value: '500K+', label: 'Happy Customers' },
  { value: '50K+', label: 'Products' },
  { value: '120+', label: 'Countries' },
  { value: '$50M+', label: 'Revenue' },
];

const values = [
  { icon: <Sparkles size={24} />, title: 'AI-First', desc: 'Every decision powered by intelligent algorithms.' },
  { icon: <Target size={24} />, title: 'Customer Obsessed', desc: 'Your satisfaction is our north star metric.' },
  { icon: <Globe size={24} />, title: 'Globally Connected', desc: 'Sourcing the best products from around the world.' },
  { icon: <Award size={24} />, title: 'Quality Assured', desc: 'Rigorous quality checks on every single product.' },
  { icon: <Users size={24} />, title: 'Community Driven', desc: 'Built by and for a passionate global community.' },
  { icon: <TrendingUp size={24} />, title: 'Always Evolving', desc: 'Continuously improving with cutting-edge technology.' },
];

const About: React.FC = () => (
  <div className="about-page">
    <div className="container">
      <section className="about-hero">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="section-label">About NEXUS</p>
          <h1 className="section-title" style={{ maxWidth: 700 }}>We're Building the Future of Commerce</h1>
          <p className="section-desc" style={{ maxWidth: 600 }}>
            NEXUS is an AI-powered e-commerce platform that combines cutting-edge technology with premium curation to deliver a shopping experience unlike any other.
          </p>
        </motion.div>
      </section>

      <section className="about-stats">
        {stats.map((s, i) => (
          <motion.div key={i} className="about-stat glass" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </motion.div>
        ))}
      </section>

      <section className="about-mission">
        <div className="about-mission-grid">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80" alt="Our Mission" style={{ width: '100%', borderRadius: 'var(--radius)', aspectRatio: '4/3', objectFit: 'cover' }} />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="section-label">Our Mission</p>
            <h2 className="section-title" style={{ fontSize: 28 }}>Making Premium Accessible</h2>
            <p className="section-desc" style={{ maxWidth: '100%' }}>
              We believe everyone deserves access to the world's best products at fair prices. Our AI-powered supply chain connects you directly with verified manufacturers, cutting out middlemen and passing the savings to you. Every product is curated, quality-checked, and delivered with care.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="about-values section">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>Our Values</p>
          <h2 className="section-title">What We Stand For</h2>
        </div>
        <div className="about-values-grid">
          {values.map((v, i) => (
            <motion.div key={i} className="about-value glass" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <div style={{ color: 'var(--accent)', marginBottom: 14 }}>{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export default About;
