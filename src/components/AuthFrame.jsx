import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandMark from './BrandMark.jsx';

export default function AuthFrame({ eyebrow, title, description, children }) {
  return (
    <main className="auth-page page-container">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to Dashora</Link>
      <section className="auth-card">
        <Link className="auth-brand" to="/" aria-label="Dashora home"><BrandMark /></Link>
        <span className="section-kicker">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="auth-description">{description}</p>
        {children}
      </section>
      <p className="auth-privacy-note">Your account is protected with a secure, private sign-in.</p>
    </main>
  );
}
