import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { categories } from '../data/products.js';

export default function ProductCard({ product, index = 0 }) {
  const { addItem, items, updateQuantity } = useCart();
  const cartItem = items.find((item) => item.id === product.id);
  const [justAdded, setJustAdded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const categoryIcon = categories.find((category) => category.name === product.category)?.icon || '🛒';
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const handleAdd = () => {
    addItem(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 700);
  };

  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <div className="product-image-wrap">
        {discount && <span className="discount-tag">{discount}% off</span>}
        {imageFailed ? <span className="product-fallback" aria-hidden="true">{categoryIcon}</span> : <img className="product-image" src={product.image} alt={product.name} loading="lazy" onError={() => setImageFailed(true)} />}
        {cartItem ? (
          <div className="quantity-control" aria-label={`${cartItem.quantity} ${product.name} in cart`}>
            <button type="button" onClick={() => updateQuantity(product.id, cartItem.quantity - 1)} aria-label={`Remove one ${product.name}`}>−</button>
            <span>{cartItem.quantity}</span>
            <button type="button" onClick={() => updateQuantity(product.id, cartItem.quantity + 1)} aria-label={`Add one ${product.name}`}>+</button>
          </div>
        ) : (
          <button className={`add-button${justAdded ? ' just-added' : ''}`} type="button" onClick={handleAdd} aria-label={`Add ${product.name} to cart`}>
            {justAdded ? <Check size={17} /> : <Plus size={18} />} <span>{justAdded ? 'Added' : 'ADD'}</span>
          </button>
        )}
      </div>
      <div className="product-meta"><span className="product-category">{product.category}</span><span className="product-time">10 min</span></div>
      <h3>{product.name}</h3>
      <p className="product-detail">{product.detail}</p>
      <div className="product-price"><strong>₹{product.price}</strong>{product.originalPrice && <del>₹{product.originalPrice}</del>}</div>
    </article>
  );
}
