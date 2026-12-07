import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, MapPin, Menu, ArrowRight, Plus, Minus, Truck, ShieldCheck, Store } from 'lucide-react';

const products = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 2499, emoji: '🎧', seller: 'Tech Hub' },
  { id: 2, name: 'Everyday Backpack', category: 'Fashion', price: 1890, emoji: '🎒', seller: 'Urban Finds' },
  { id: 3, name: 'Kitchen Essentials Set', category: 'Home', price: 1450, emoji: '🍽️', seller: 'Home Choice' },
  { id: 4, name: 'Running Sneakers', category: 'Fashion', price: 3200, emoji: '👟', seller: 'StepUp Store' },
  { id: 5, name: 'Skincare Bundle', category: 'Beauty', price: 2100, emoji: '🧴', seller: 'Glow Corner' },
  { id: 6, name: 'Smart Watch', category: 'Electronics', price: 3750, emoji: '⌚', seller: 'Tech Hub' }
];

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');
  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty'];
  const shown = useMemo(() => products.filter(p =>
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.seller.toLowerCase().includes(query.toLowerCase()))
  ), [query, category]);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const add = (product) => {
    setCart(old => old.some(i => i.id === product.id)
      ? old.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      : [...old, { ...product, qty: 1 }]);
    setNotice(`${product.name} added to your basket`);
    setTimeout(() => setNotice(''), 2200);
  };

  return <div className="app">
    <div className="topline">A marketplace that brings it to your doorstep <span>Kenya • KSh</span></div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark">T</span><span>traig<span className="brand-light"> deliveries</span></span></a>
      <div className="search"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products and sellers..." /></div>
      <button className="seller" onClick={() => setNotice('Seller registration will be connected in the next development stage.')}><Store size={17}/> Become a seller</button>
      <button className="cart-button" onClick={() => document.getElementById('basket').scrollIntoView({behavior:'smooth'})}><ShoppingBag size={19}/> Basket <b>{count}</b></button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> YOUR MARKETPLACE, YOUR WAY</div>
          <h1>Everything you need.<br/><em>Delivered with ease.</em></h1>
          <p>Discover products from multiple sellers, shop your favourite categories and get your order delivered where you are.</p>
          <a className="primary" href="#shop">Start shopping <ArrowRight size={18}/></a>
          <div className="hero-points"><span><ShieldCheck size={16}/> Easy shopping</span><span><Truck size={16}/> Flexible delivery</span></div>
        </div>
        <div className="hero-art"><div className="sun"></div><div className="bag">🛍️</div><div className="float-card card-one">🚚 <span>On its way</span></div><div className="float-card card-two">✨ <span>Find your favourites</span></div><div className="art-caption">SHOP • SELL • DELIVER</div></div>
      </section>

      <section className="trust-row">
        <div><span className="trust-icon">🛒</span><span><b>Many sellers</b><small>Different shops, one place</small></span></div>
        <div><span className="trust-icon">📦</span><span><b>Delivery options</b><small>Choose what works for you</small></span></div>
        <div><span className="trust-icon">💳</span><span><b>Flexible payments</b><small>M-Pesa and cards planned</small></span></div>
      </section>

      <section id="shop" className="shop-section">
        <div className="section-heading"><div><div className="eyebrow">THE MARKETPLACE</div><h2>Find something you love</h2><p>Explore a few products in this starter preview.</p></div><span className="result-count">{shown.length} products</span></div>
        <div className="categories">{categories.map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{shown.map(p => <article className="product-card" key={p.id}><div className="product-image"><span>{p.emoji}</span><small>{p.category}</small></div><div className="product-info"><small className="seller-name">{p.seller}</small><h3>{p.name}</h3><div className="product-bottom"><b>KSh {p.price.toLocaleString('en-KE')}</b><button aria-label={`Add ${p.name} to basket`} onClick={() => add(p)}><Plus size={18}/></button></div></div></article>)}</div>
        {shown.length === 0 && <div className="empty">No products match that search. Try another word or category.</div>}
      </section>

      <section id="basket" className="basket-section">
        <div><div className="eyebrow">YOUR ORDER</div><h2>Your basket</h2></div>
        <div className="basket-box">
          {cart.length === 0 ? <p>Your basket is empty. Add a product to get started.</p> : <>
            {cart.map(item => <div className="basket-item" key={item.id}><span>{item.emoji} {item.name}</span><div><button onClick={() => setCart(old => old.map(i => i.id === item.id ? {...i, qty: Math.max(0, i.qty - 1)} : i).filter(i => i.qty > 0))}><Minus size={14}/></button><b>{item.qty}</b><button onClick={() => add(item)}><Plus size={14}/></button></div><strong>KSh {(item.price * item.qty).toLocaleString('en-KE')}</strong></div>)}
            <div className="basket-total"><span>Subtotal</span><b>KSh {total.toLocaleString('en-KE')}</b></div>
            <button className="checkout" onClick={() => setNotice('Checkout is a preview. Payment integration will be added after the backend is set up.')}>Continue to checkout <ArrowRight size={17}/></button>
          </>}
        </div>
      </section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark">T</span><span>traig<span className="brand-light"> deliveries</span></span></a><span>© 2026 Traig Deliveries · Marketplace preview</span><span><MapPin size={14}/> Made for Kenya</span></footer>
    {notice && <div className="toast">{notice}</div>}
  </div>;
}
