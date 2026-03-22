import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const NewArrivals = () => {
  const [products, setProducts] = useState([]);

  // This fetches data from your backend when the page loads
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        // Filter to show only "New Arrivals" category if you want
        // For now, let's just show everything you add!
        setProducts(data);
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  return (
    <section id="new-arrivals" className="py-20 px-8 md:px-12 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif text-lorente-black mb-4">New Arrivals</h2>
        <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto">
          Explore our latest collection of carefully curated pieces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.length === 0 ? (
          <p className="text-center col-span-4 text-gray-400">Loading products...</p>
        ) : (
          products.map((product) => (
            <Link to={`/product/${product._id}`} key={product._id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 h-[400px]">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="font-serif text-lg text-lorente-black mb-1">{product.title}</h3>
              <p className="text-gray-400 text-xs mb-3">{product.category}</p>
              
              <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                <span className="font-bold text-lorente-black">${product.price}</span>
                <span className="text-lorente-beige text-xl">→</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
};

export default NewArrivals;