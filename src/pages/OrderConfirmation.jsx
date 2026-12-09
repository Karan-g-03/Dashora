import { Check, Clock3, PackageCheck } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';

export default function OrderConfirmation() {
  const location = useLocation();
  let savedOrder = null;
  try { savedOrder = JSON.parse(sessionStorage.getItem('dashora-last-order') || 'null'); } catch { savedOrder = null; }
  const order = location.state?.order || savedOrder;

  if (!order) return <Navigate to="/" replace />;

  return (
    <main className="confirmation-page page-container">
      <div className="confirmation-card">
        <div className="confirmation-check"><Check size={30} strokeWidth={2.6} /></div>
        <span className="section-kicker">DEMO ORDER CONFIRMED</span>
        <h1>Good things are <span>in motion.</span></h1>
        <p className="confirmation-subtitle">Thanks, {order.customer}! Your demo order is ready for its imaginary neighbourhood sprint.</p>
        <div className="order-number"><span>DEMO ORDER ID</span><strong>{order.id}</strong></div>
        <div className="confirmation-eta"><Clock3 size={20} /><span><strong>Estimated delivery: 10 minutes</strong><small>A preview only — nothing is being dispatched.</small></span></div>
        <div className="confirmed-items"><h2>Your fresh picks</h2>{order.items.map((item) => <div className="confirmed-item" key={item.id}><span>{item.name}<small>Qty {item.quantity}</small></span><strong>₹{item.price * item.quantity}</strong></div>)}<div className="confirmed-total"><strong>Total</strong><strong>₹{order.total}</strong></div></div>
        <div className="demo-banner"><PackageCheck size={17} /><span>This is a demo checkout. No payment was collected and no delivery will take place.</span></div>
        <Link className="button button-lime confirmation-button" to="/">Back to Dashora <BrandMark /></Link>
      </div>
    </main>
  );
}
