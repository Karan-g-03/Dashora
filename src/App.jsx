import { useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import CartDrawer from './components/CartDrawer.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Checkout from './pages/Checkout.jsx';
import Home from './pages/Home.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';

export default function App() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const search = (value) => {
    setQuery(value);
    setSelectedCategory('All');
    if (window.location.pathname !== '/') navigate('/');
  };

  const shop = (scroll = false) => {
    if (window.location.pathname !== '/') navigate('/');
    if (scroll) window.setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <>
      <Header query={query} onSearch={search} />
      <Routes>
        <Route path="/" element={<Home query={query} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} onClearSearch={() => setQuery('')} onShop={shop} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="*" element={<Home query={query} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} onClearSearch={() => setQuery('')} onShop={shop} />} />
      </Routes>
      <Footer />
      <CartDrawer />
    </>
  );
}
