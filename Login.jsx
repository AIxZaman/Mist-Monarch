import React, { useState } from 'react';

function Login({ setToken }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const payload = isRegister ? { name, email, password } : { email, password };

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || 'Something went wrong.');
      } else {
        localStorage.setItem('luxury_token', data.token);
        setToken(data.token);
        setMessage(isRegister ? 'Registration successful! Logged in.' : 'Welcome back!');
      }
    } catch (err) {
      setMessage('Cannot connect to authentication server.');
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 p-8 bg-luxury-charcoal/30 border border-luxury-charcoal">
      <h2 className="text-3xl font-serif tracking-widest text-center text-white uppercase mb-8">
        {isRegister ? 'Create Account' : 'Sign In'}
      </h2>

      {message && (
        <div className="mb-6 p-3 bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-xs tracking-wide text-center">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {isRegister && (
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-luxury-muted mb-2">Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-luxury-dark border border-luxury-charcoal p-3 text-sm text-white focus:outline-none focus:border-luxury-gold"
              required 
            />
          </div>
        )}

        <div>
          <label className="block text-[10px] tracking-widest uppercase text-luxury-muted mb-2">Email Address</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-luxury-dark border border-luxury-charcoal p-3 text-sm text-white focus:outline-none focus:border-luxury-gold"
            required 
          />
        </div>

        <div>
          <label className="block text-[10px] tracking-widest uppercase text-luxury-muted mb-2">Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-luxury-dark border border-luxury-charcoal p-3 text-sm text-white focus:outline-none focus:border-luxury-gold"
            required 
          />
        </div>

        <button 
          type="submit" 
          className="w-full py-4 bg-luxury-gold text-luxury-dark text-xs tracking-widest uppercase font-bold hover:bg-white transition-colors duration-300"
        >
          {isRegister ? 'Register' : 'Login'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button 
          onClick={() => setIsRegister(!isRegister)} 
          className="text-xs text-luxury-muted hover:text-luxury-gold transition-colors tracking-wide underline"
        >
          {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
        </button>
      </div>
    </div>
  );
}

export default Login;