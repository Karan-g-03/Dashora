import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock3, PackageCheck, Sprout } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/products.js';

export default function Home({ query, selectedCategory, onSelectCategory, onClearSearch, onShop }) {
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesQuery = !normalizedQuery || `${product.name} ${product.category} ${product.detail}`.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const selectCategory = (category) => {
    onSelectCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <Hero onShop={() => onShop(true)} />
      <section className="promise-strip" id="how-it-works">
        <div><span className="promise-icon"><Clock3 size={18} /></span><span><strong>10-minute magic</strong><small>Quick to your doorstep</small></span></div>
        <div><span className="promise-icon"><Sprout size={18} /></span><span><strong>Picked fresh daily</strong><small>Goodness you can taste</small></span></div>
        <div><span className="promise-icon"><BadgeCheck size={18} /></span><span><strong>Local, always</strong><small>From stores near you</small></span></div>
        <span className="promise-asterisk">✳</span>
      </section>

      <section className="category-section page-container" id="categories">
        <div className="section-heading"><div><span className="section-kicker">A LITTLE BIT OF EVERYTHING</span><h2>What are you <span>in the mood for?</span></h2></div><button className="text-link" type="button" onClick={() => selectCategory('All')}>See everything <ArrowUpRight size={16} /></button></div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <motion.button className={`category-card tone-${category.tone}${selectedCategory === category.name ? ' category-selected' : ''}`} type="button" key={category.name} onClick={() => selectCategory(category.name)} whileHover={{ y: -5 }} transition={{ duration: 0.2 }} style={{ '--card-index': index }}>
              <span className="category-art">{category.icon}</span><span className="category-name">{category.name}</span><ArrowRight className="category-arrow" size={16} />
            </motion.button>
          ))}
        </div>
      </section>

      <section className="promo-banner page-container">
        <div className="promo-copy"><span>GOOD FOOD, GOOD MOOD</span><h2>Fresh picks.<br /><em>Crazy quick delivery.</em></h2><p>Your everyday favourites, just a little closer.</p><button type="button" onClick={() => onShop(true)}>Shop the good stuff <ArrowRight size={16} /></button></div>
        <div className="promo-visual"><span className="promo-sun" /><img src="https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=900&q=85" alt="A colourful basket of market-fresh produce" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid'; }} /><span className="promo-fallback" aria-hidden="true">🧺　🥬<br />🍊　🍎</span><span className="promo-sticker">FRESH<br />TODAY</span></div>
      </section>

      <section className="products-section page-container" id="products">
        <div className="section-heading products-heading"><div><span className="section-kicker">{query || selectedCategory !== 'All' ? 'JUST WHAT YOU’RE LOOKING FOR' : 'NEIGHBOURHOOD FAVOURITES'}</span><h2>{query ? `Results for “${query}”` : selectedCategory !== 'All' ? selectedCategory : <>Popular <span>near you</span></>}</h2></div><div className="product-filters"><button className={selectedCategory === 'All' ? 'filter-chip active' : 'filter-chip'} type="button" onClick={() => onSelectCategory('All')}>All goodies</button><button className="filter-chip" type="button" onClick={() => onSelectCategory('Fruits')}>Fresh produce</button></div></div>
        {!query && <div className="category-pills"><button className={selectedCategory === 'All' ? 'active' : ''} type="button" onClick={() => onSelectCategory('All')}>Everything</button>{categories.slice(0, 5).map((category) => <button className={selectedCategory === category.name ? 'active' : ''} type="button" key={category.name} onClick={() => onSelectCategory(category.name)}>{category.name}</button>)}</div>}
        {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="no-results"><span>⌕</span><h3>Hmm, nothing on this shelf</h3><p>Try a different search or browse everything fresh.</p><button type="button" className="button button-dark" onClick={() => { onClearSearch(); onSelectCategory('All'); onShop(true); }}>Show me everything</button></div>}
      </section>

      <section className="closing-note page-container" id="about"><span>✳</span><p>It’s the little things, delivered <em>beautifully.</em></p><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to the good stuff <ArrowUpRight size={15} /></button></section>
      <div className="home-bottom-note"><PackageCheck size={15} /> A friendly demo: no real order, payment or delivery is made.</div>
    </main>
  );
}
