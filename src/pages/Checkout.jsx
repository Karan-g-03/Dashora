import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock3, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Checkout() {
  const { items, subtotal, deliveryCharge, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setForm({ name: user.name, phone: user.phone, address: user.address });
    }
  }, [user]);

  if (!items.length) {
    return (
      <main className="checkout-page page-container">
        <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to shopping</Link>
        <div className="no-results checkout-empty"><span>🛍️</span><h3>Your cart is waiting for something good</h3><p>Add a few fresh finds before heading to checkout.</p><Link className="button button-lime" to="/">Explore the shop <ArrowRight size={16} /></Link></div>
      </main>
    );
  }

  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const placeOrder = (event) => {
    event.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    const phone = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (form.name.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[6-9]\d{9}$/.test(phone)) return setError('Enter a valid 10-digit Indian mobile number.');
    if (form.address.trim().length < 8) return setError('Please enter a complete delivery address.');
    const order = {
      id: `DS-${Date.now().toString().slice(-7)}`,
      customer: form.name.trim(),
      address: form.address.trim(),
      items: items.map(({ id, name, detail, price, quantity, image }) => ({ id, name, detail, price, quantity, image })),
      subtotal, deliveryCharge, total,
      placedAt: new Date().toISOString(),
    };
    sessionStorage.setItem('dashora-last-order', JSON.stringify(order));
    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  return (
    <main className="checkout-page page-container">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to shopping</Link>
      <div className="checkout-heading"><span className="section-kicker">ALMOST AT YOUR DOOR</span><h1>Make it <span>yours.</span></h1><p>A few details and your demo order is on its way.</p></div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrder} noValidate>
          <div className="checkout-card"><div className="checkout-card-title"><span>01</span><div><h2>Who’s receiving?</h2><p>We’ll use these details for this demo order.</p></div></div>
            <label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" placeholder="e.g. Aanya Sharma" value={form.name} onChange={updateField} maxLength={70} />
            <label htmlFor="phone">Mobile number</label><div className="phone-input"><span>🇮🇳 +91</span><input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" value={form.phone} onChange={updateField} maxLength={15} /></div>
          </div>
          <div className="checkout-card"><div className="checkout-card-title"><span>02</span><div><h2>Where to?</h2><p>Your delivery address in the neighbourhood.</p></div></div>
            <label htmlFor="address">Full address</label><textarea id="address" name="address" autoComplete="street-address" rows="3" maxLength={240} placeholder="Flat / house, street, landmark, area..." value={form.address} onChange={updateField} />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="checkout-disclaimer"><ShieldCheck size={16} /> This is a demo experience. No real payment or delivery will be initiated.</p>
          <button className="button button-lime place-order-button" type="submit">Place demo order <ArrowRight size={17} /></button>
        </form>
        <aside className="order-summary"><h2>Your little haul <span>{items.reduce((count, item) => count + item.quantity, 0)} items</span></h2><div className="summary-items">{items.map((item) => <div className="summary-item" key={item.id}><div><strong>{item.name}</strong><span>Qty {item.quantity} · ₹{item.price} each</span></div><b>₹{item.price * item.quantity}</b></div>)}</div><div className="summary-math"><div><span>Item total</span><span>₹{subtotal}</span></div><div><span>Delivery fee</span><span>{deliveryCharge ? `₹${deliveryCharge}` : 'FREE'}</span></div><div className="summary-total"><strong>Total payable</strong><strong>₹{total}</strong></div></div><div className="eta-card"><Clock3 size={19} /><span><strong>At your doorstep in 10 mins</strong><small>That’s our Dashora promise.</small></span></div></aside>
      </div>
    </main>
  );
}
