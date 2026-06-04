import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, User, X, CheckCircle } from 'lucide-react';
import Catalog from './Catalog';
import Login from './Login';

const Home = () => (
  <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 text-center relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none"></div>
    <p className="text-[10px] tracking-[0.4em] text-luxury-gold uppercase mb-4 animate-tracking-wide">Own Your Presence</p>
    <h1 className="text-5xl md:text-8xl font-serif mb-6 tracking-widest text-white leading-tight">Mist & Monarch</h1>
    <p className="text-luxury-muted max-w-lg text-sm md:text-base italic mb-10 font-sans tracking-wide leading-relaxed">
      A symphony of rare essences, curated for the modern connoisseur. Experience olfactory perfection.
    </p>
    <Link to="/catalog" className="px-10 py-4 border border-luxury-gold bg-transparent text-luxury-gold text-xs tracking-[0.2em] uppercase font-medium hover:bg-luxury-gold hover:text-luxury-dark transition-all duration-500 transform hover:scale-105">
      Explore The Collection
    </Link>
  </div>
);

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('luxury_token') || '');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const calculateTotal = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (!token) {
      alert('Please login to complete your order.');
      window.location.href = '/login';
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ total_price: calculateTotal() })
      });

      if (res.ok) {
        setCart([]);
        setOrderSuccess(true);
        setTimeout(() => setOrderSuccess(false), 5000);
        setCartOpen(false);
      } else {
        alert('Order placement failed. Check auth status.');
      }
    } catch (err) {
      console.error('Checkout failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-dark text-luxury-light font-sans selection:bg-luxury-gold selection:text-luxury-dark relative overflow-x-hidden">
      
      {/* Premium Navigation Header */}
      <nav className="border-b border-luxury-charcoal bg-luxury-dark/90 backdrop-blur-md sticky top-0 z-40 px-6 py-5 flex items-center justify-between">
        <Link to="/" className="text-xl md:text-2xl font-serif tracking-[0.3em] text-white hover:text-luxury-gold transition-colors">
          Mist & Monarch
        </Link>
        
        <div className="hidden md:flex space-x-10 tracking-[0.2em] text-[10px] uppercase font-medium">
          <Link to="/" className="hover:text-luxury-gold transition-colors">Home</Link>
          <Link to="/catalog" className="hover:text-luxury-gold transition-colors">Shop All</Link>
        </div>

        <div className="flex items-center space-x-6">
          <Link to="/login" className="hover:text-luxury-gold transition-colors">
            <User size={19} className={token ? "text-luxury-gold" : "text-white"} />
          </Link>
          <button onClick={() => setCartOpen(true)} className="hover:text-luxury-gold transition-colors relative">
            <ShoppingBag size={19} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-luxury-gold text-luxury-dark text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.reduce((qty, item) => qty + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Global Success Banner */}
      {orderSuccess && (
        <div className="bg-emerald-950 text-emerald-400 border-b border-emerald-800 text-xs tracking-widest uppercase text-center py-4 flex items-center justify-center gap-2 animate-fade-in">
          <CheckCircle size={14} /> Order Placed Successfully. Welcome to the Elite Circle.
        </div>
      )}

      {/* App Core Views */}
      <main className="max-w-7xl mx-auto min-h-[80vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog addToCart={addToCart} />} />
          <Route path="/login" element={<Login setToken={setToken} />} />
        </Routes>
      </main>

      {/* Sliding Luxury Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-luxury-dark border-l border-luxury-charcoal text-white flex flex-col justify-between p-6 shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-luxury-charcoal">
                  <h2 className="text-lg font-serif tracking-widest uppercase">Your Selection</h2>
                  <button onClick={() => setCartOpen(false)} className="text-luxury-muted hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <p className="text-center text-luxury-muted text-xs tracking-widest uppercase py-20 italic">Cart is empty</p>
                ) : (
                  <div className="divide-y divide-luxury-charcoal overflow-y-auto max-h-[60vh] pr-2">
                    {cart.map((item) => (
                      <div key={item.id} className="py-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <img src={item.image_url} alt={item.name} className="w-12 h-16 object-cover grayscale" />
                          <div>
                            <h4 className="text-sm font-serif">{item.name}</h4>
                            <p className="text-[11px] text-luxury-muted uppercase">{item.brand} (x{item.quantity})</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-serif">${(item.price * item.quantity).toFixed(2)}</p>
                          <button onClick={() => removeFromCart(item.id)} className="text-[10px] text-red-400 hover:underline mt-1">Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-luxury-charcoal pt-6">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs tracking-widest uppercase text-luxury-muted">Total Amount</span>
                    <span className="text-xl font-serif text-luxury-gold">${calculateTotal().toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full py-4 bg-luxury-gold text-luxury-dark text-xs tracking-widest uppercase font-bold hover:bg-white transition-colors duration-300"
                  >
                    Place Secure Order
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;