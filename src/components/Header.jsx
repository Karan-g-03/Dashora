import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import BrandMark from './BrandMark.jsx';

export default function Header({ query, onSearch }) {
  const { itemCount, setCartOpen } = useCart();
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const isShopPage = pathname === '/';

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-link" aria-label="Dashora home"><BrandMark /></Link>
        <div className="location-button" aria-label="Delivery location: Indiranagar, Bengaluru">
          <MapPin size={17} />
          <span><small>Delivering to</small><strong>Indiranagar, Bengaluru</strong></span>
        </div>
        {isShopPage && (
          <form className={`search-box${searchOpen ? ' search-open' : ''}`} onSubmit={(event) => event.preventDefault()}>
            <Search size={18} />
            <input
              aria-label="Search products"
              placeholder="Search for milk, fruits, snacks..."
              value={query}
              onChange={(event) => onSearch(event.target.value)}
            />
            {query && <button className="clear-search" type="button" onClick={() => onSearch('')} aria-label="Clear search"><X size={15} /></button>}
          </form>
        )}
        <div className="header-actions">
          {isShopPage && <button className="icon-button mobile-search-button" type="button" onClick={() => setSearchOpen((open) => !open)} aria-label="Toggle search"><Search size={20} /></button>}
          <span className="delivery-pill"><span /> 10 min</span>
          <span className="icon-button profile-button" aria-label="Profile demo"><UserRound size={20} /></span>
          <button className="cart-button" type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${itemCount} items`}>
            <ShoppingBag size={18} /><span className="cart-label">Cart</span>
            <span className="cart-count">{itemCount}</span>
          </button>
        </div>
        {isShopPage && searchOpen && <form className="mobile-search-form" onSubmit={(event) => event.preventDefault()}><Search size={17} /><input autoFocus aria-label="Search products" placeholder="Search products..." value={query} onChange={(event) => onSearch(event.target.value)} /></form>}
      </div>
    </header>
  );
}
