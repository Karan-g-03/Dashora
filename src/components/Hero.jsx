import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Clock3, Sparkles } from 'lucide-react';

export default function Hero({ onShop }) {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14} /> YOUR NEIGHBOURHOOD, ON THE MOVE</div>
        <h1>Everything you need.<br /><span>Before you even wait.</span></h1>
        <p>Everyday favourites, handpicked fresh and at your door in just 10 minutes. That's the Dashora promise.</p>
        <div className="hero-actions">
          <button className="button button-lime" type="button" onClick={onShop}>Shop now <ArrowUpRight size={17} /></button>
          <span className="hero-note"><span className="avatar-stack"><i>R</i><i>A</i><i>M</i></span> Loved by 12k+ neighbours</span>
        </div>
        <div className="hero-trust"><span><span className="trust-dot" /> Freshness, always</span><span>·</span><span>No minimum order</span></div>
      </div>
      <div className="hero-art" aria-label="Fresh groceries ready for delivery">
        <div className="art-glow" />
        <motion.div className="art-orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 44, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="art-orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 65, repeat: Infinity, ease: 'linear' }} />
        <div className="produce-card produce-back"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=85" alt="Fresh seasonal vegetables" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid'; }} /><span className="produce-fallback" aria-hidden="true">🥬　🥕<br />🍅　🥑</span></div>
        <motion.div className="produce-card produce-front" animate={{ y: [0, -9, 0], rotate: [-3, -1, -3] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <img src="https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=800&q=85" alt="Fresh fruits and groceries in a tote" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid'; }} /><span className="produce-fallback" aria-hidden="true">🛍️<br />🍎　🍊</span>
        </motion.div>
        <motion.div className="floating-note fresh-note" animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity }}><span className="note-icon">✳</span><span><b>Picked today</b><small>Fresh from the farm</small></span></motion.div>
        <motion.div className="floating-note time-note" animate={{ y: [0, 7, 0] }} transition={{ duration: 4.5, repeat: Infinity }}><span className="time-icon"><Clock3 size={18} /></span><span><b>At your door</b><small>In about 10 minutes</small></span></motion.div>
        <span className="art-sparkle sparkle-one">✳</span><span className="art-sparkle sparkle-two">✦</span>
        <span className="art-caption"><ArrowDownRight size={14} /> Fresh picks, crazy quick</span>
      </div>
      <div className="hero-bottom"><span>01 — 03</span><span className="hero-bottom-line" /><span>GOOD THINGS, RIGHT AROUND YOU</span></div>
    </section>
  );
}
