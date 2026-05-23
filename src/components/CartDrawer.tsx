import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Overlays.css';

const CartDrawer: React.FC = () => {
  const { showCart, setShowCart, cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useApp();

  return (
    <AnimatePresence>
      {showCart && (
        <>
          <motion.div className="overlay-bg" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setShowCart(false)} />
          <motion.div className="drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:25,stiffness:200}}>
            <div className="drawer-header">
              <h2><ShoppingBag size={20} /> Your Cart ({cart.length})</h2>
              <button onClick={() => setShowCart(false)}><X size={22} /></button>
            </div>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="drawer-empty">
                  <ShoppingBag size={48} />
                  <p>Your cart is empty</p>
                  <button className="btn-primary" onClick={() => setShowCart(false)}>Start Shopping <ArrowRight size={16}/></button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">${item.price.toFixed(2)}</p>
                      <div className="cart-qty">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14}/></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14}/></button>
                        <button className="cart-remove" onClick={() => removeFromCart(item.id)}><Trash2 size={14}/></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="drawer-footer">
                <div className="cart-summary">
                  <span>Subtotal</span>
                  <span className="cart-total">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn-primary" style={{width:'100%',justifyContent:'center'}}>
                  Checkout <ArrowRight size={16}/>
                </button>
                <button className="btn-outline" style={{width:'100%',justifyContent:'center',marginTop:8}} onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
