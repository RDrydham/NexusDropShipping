import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User as UserIcon, Globe, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Overlays.css';

const AuthModal: React.FC = () => {
  const { showAuth, setShowAuth, setUser, addNotification } = useApp();
  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userName = mode === 'signup' ? name : email.split('@')[0];
    setUser({ name: userName, email });
    addNotification(`Welcome, ${userName}!`);
    setShowAuth(false);
    setName(''); setEmail(''); setPassword('');
  };

  return (
    <AnimatePresence>
      {showAuth && (
        <>
          <motion.div className="overlay-bg" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setShowAuth(false)} />
          <motion.div className="auth-modal glass" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.9}}>
            <button className="auth-close" onClick={() => setShowAuth(false)}><X size={20}/></button>
            <h2 className="auth-title">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="auth-subtitle">{mode === 'login' ? 'Sign in to your NEXUS account' : 'Join the future of shopping'}</p>

            <div className="auth-social">
              <button className="auth-social-btn"><Globe size={18}/> Google</button>
              <button className="auth-social-btn"><Smartphone size={18}/> Apple</button>
            </div>

            <div className="auth-divider"><span>or</span></div>

            <form onSubmit={handleSubmit}>
              {mode === 'signup' && (
                <div className="auth-field">
                  <UserIcon size={16}/>
                  <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required />
                </div>
              )}
              <div className="auth-field">
                <Mail size={16}/>
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="auth-field">
                <Lock size={16}/>
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn-primary" style={{width:'100%',justifyContent:'center',marginTop:16}}>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <p className="auth-switch">
              {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
              <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
