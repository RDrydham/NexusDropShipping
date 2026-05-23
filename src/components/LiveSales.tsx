import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';

const names = ['Sarah K.', 'Mike R.', 'Anna L.', 'James P.', 'Emily W.', 'David C.', 'Lisa M.', 'Tom H.', 'Amy S.', 'Chris B.'];
const cities = ['New York', 'London', 'Tokyo', 'Paris', 'Dubai', 'Sydney', 'Berlin', 'Mumbai', 'Toronto', 'Seoul'];

const LiveSales: React.FC = () => {
  const [sale, setSale] = useState<{ name: string; city: string; product: string; img: string } | null>(null);

  useEffect(() => {
    const show = () => {
      const p = products[Math.floor(Math.random() * products.length)];
      setSale({
        name: names[Math.floor(Math.random() * names.length)],
        city: cities[Math.floor(Math.random() * cities.length)],
        product: p.name,
        img: p.image,
      });
      setTimeout(() => setSale(null), 4000);
    };
    const interval = setInterval(show, 12000);
    const timeout = setTimeout(show, 5000);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, []);

  return (
    <AnimatePresence>
      {sale && (
        <motion.div
          initial={{ opacity: 0, x: -80, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -80 }}
          className="glass"
          style={{
            position: 'fixed', bottom: 28, left: 28, zIndex: 1400,
            padding: '12px 18px', display: 'flex', gap: 12, alignItems: 'center',
            maxWidth: 340, fontSize: 13
          }}
        >
          <img src={sale.img} alt="" style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover' }} />
          <div>
            <p style={{ fontWeight: 600 }}>{sale.name} from {sale.city}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 12 }}>just purchased <strong>{sale.product.slice(0, 30)}...</strong></p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LiveSales;
