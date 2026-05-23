import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Notifications: React.FC = () => {
  const { notifications } = useApp();
  return (
    <div style={{ position:'fixed', top:80, right:24, zIndex:3000, display:'flex', flexDirection:'column', gap:8 }}>
      <AnimatePresence>
        {notifications.map((msg, i) => (
          <motion.div
            key={i + msg}
            initial={{opacity:0,x:60}}
            animate={{opacity:1,x:0}}
            exit={{opacity:0,x:60}}
            className="glass"
            style={{ padding:'12px 20px', display:'flex', alignItems:'center', gap:10, fontSize:14, fontWeight:500 }}
          >
            <CheckCircle size={16} color="#00d4aa"/>
            {msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Notifications;
