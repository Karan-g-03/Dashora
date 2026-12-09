import { Instagram, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Link to="/" aria-label="Dashora home"><BrandMark light /></Link><p>Good things, right around you.<br />Freshness meets speed.</p><div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://twitter.com/" aria-label="Twitter"><Twitter size={17} /></a></div></div>
        <div className="footer-column"><strong>Explore</strong><a href="/#categories">All categories</a><a href="/#products">Popular near you</a><a href="/#how-it-works">How it works</a></div>
        <div className="footer-column"><strong>The Dashora story</strong><a href="/#about">About us</a><a href="mailto:hello@dashora.demo">Get in touch</a><span>Careers (coming soon)</span></div>
        <div className="footer-callout"><span className="footer-spark">✳</span><h3>A little closer.<br />A lot quicker.</h3><p>Your neighbourhood's new favourite ritual.</p><a href="/#products">Find your favourites <span>↗</span></a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 DASHORA. Made for good days.</span><span>Demo experience · No real orders or payments</span><span>Made with care in Bengaluru <span className="footer-heart">♥</span></span></div>
    </footer>
  );
}
