import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { categories } from '../data/products.js';

export default function CartDrawer() {
  const { items, subtotal, deliveryCharge, total, isCartOpen, setCartOpen, updateQuantity } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.button className="drawer-scrim" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }}>
            <div className="drawer-header"><div><span className="drawer-eyebrow">YOUR GOODIES</span><h2>Your cart <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2></div><button className="drawer-close" type="button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={20} /></button></div>
            {items.length ? (
              <>
                <div className="cart-delivery-message">🚲 &nbsp; Order now, delivered in <strong>10 minutes</strong></div>
                <div className="cart-items">{items.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-item-image"><img src={item.image} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid'; }} /><span className="cart-image-fallback" aria-hidden="true">{categories.find((category) => category.name === item.category)?.icon || '🛒'}</span></div>
                    <div className="cart-item-info"><strong>{item.name}</strong><span>{item.detail}</span><b>₹{item.price * item.quantity}</b></div>
                    <div className="mini-quantity"><button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Remove one ${item.name}`}><Minus size={13} /></button><span>{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Add one ${item.name}`}><Plus size={13} /></button></div>
                  </div>
                ))}</div>
                <div className="bill-details"><h3>Bill details</h3><div><span>Item total</span><span>₹{subtotal}</span></div><div><span>Delivery fee</span><span>{deliveryCharge ? `₹${deliveryCharge}` : <b className="free-label">FREE</b>}</span></div><div className="bill-total"><strong>To pay</strong><strong>₹{total}</strong></div></div>
                <Link className="button button-lime checkout-link" to="/checkout" onClick={() => setCartOpen(false)}>Continue to checkout <ArrowRight size={17} /></Link>
                <p className="cart-demo-note">Demo checkout only — no payment or delivery will be initiated.</p>
              </>
            ) : (
              <div className="empty-cart"><div className="empty-cart-art"><ShoppingBag size={42} /></div><h3>Your cart is taking a breather</h3><p>Fill it with fresh finds and we’ll be on our way.</p><button className="button button-lime" type="button" onClick={() => setCartOpen(false)}>Explore goodies <ArrowRight size={16} /></button></div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
