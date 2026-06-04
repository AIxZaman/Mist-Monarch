import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

function Catalog({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let url = 'http://localhost:5000/api/products';
    if (selectedBrand !== 'All') {
      url += `?brand=${encodeURIComponent(selectedBrand)}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => console.error('Error fetching products:', err));
  }, [selectedBrand]);

  const brands = ['All', 'Tom Ford', 'Creed', 'Chanel', 'Le Labo', 'Byredo', 'Maison Francis Kurkdjian'];

  return (
    <div className="py-12 px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif tracking-widest text-white mb-2 uppercase">The Collection</h2>
        <p className="text-luxury-muted italic font-sans text-sm">Filter by legacy houses</p>
      </div>

      {/* Brand Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            className={`px-6 py-2 text-xs tracking-widest uppercase border transition-all duration-300 ${
              selectedBrand === brand
                ? 'border-luxury-gold bg-luxury-gold text-luxury-dark'
                : 'border-luxury-charcoal text-luxury-muted hover:border-white hover:text-white'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="text-center text-luxury-muted tracking-widest py-20 uppercase animate-pulse">Loading Scents...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="bg-luxury-charcoal/40 border border-luxury-charcoal p-6 flex flex-col justify-between group hover:border-luxury-gold/50 transition-all duration-500"
            >
              <div>
                <div className="overflow-hidden mb-6 relative">
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    className="w-full h-72 object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <span className="absolute top-3 right-3 bg-luxury-dark/80 text-luxury-gold text-[10px] tracking-widest uppercase px-3 py-1 border border-luxury-gold/30">
                    {product.concentration}
                  </span>
                </div>

                <p className="text-xs tracking-widest text-luxury-muted uppercase mb-1">{product.brand}</p>
                <h3 className="text-xl font-serif text-white tracking-wide mb-2 group-hover:text-luxury-gold transition-colors">{product.name}</h3>
                <p className="text-xs text-luxury-muted font-sans line-clamp-2 mb-4 leading-relaxed">{product.description}</p>
                
                {/* Fragrance Pyramid Summary */}
                <div className="border-t border-luxury-charcoal/80 pt-3 mb-6">
                  <p className="text-[11px] text-luxury-muted font-sans"><strong className="text-luxury-gold font-medium">Notes:</strong> {product.top_notes} → {product.heart_notes}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-luxury-charcoal">
                <span className="text-lg font-serif text-white">${product.price.toFixed(2)}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 bg-transparent border border-luxury-gold text-luxury-gold text-xs tracking-widest uppercase font-medium hover:bg-luxury-gold hover:text-luxury-dark transition-all duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalog;