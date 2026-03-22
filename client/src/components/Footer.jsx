import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#1a1a1a] text-white pt-20 pb-10">
      {/* Newsletter Section */}
      <div className="text-center mb-20 px-4">
        <h2 className="text-3xl font-serif mb-4">Join the Lorente Community</h2>
        <p className="text-gray-400 mb-8 text-sm">
          Be the first to discover new arrivals, exclusive offers, and style inspiration.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="w-full px-4 py-3 text-black focus:outline-none"
          />
          <button className="bg-[#d4b997] text-white px-8 py-3 font-bold uppercase text-xs whitespace-nowrap hover:bg-white hover:text-black transition">
            Get 15% Off
          </button>
        </div>
      </div>

      <hr className="border-gray-800 mb-12" />

      {/* Links Section */}
      <div className="container mx-auto px-8 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
        {/* Brand */}
        <div>
          <div className="flex flex-col items-start mb-6">
             <div className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center mb-2">
                <span className="font-serif italic font-bold">L</span>
             </div>
             <span className="tracking-[0.2em] font-bold">LORENTE</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Elevating women's fashion with timeless elegance and modern sophistication.
          </p>
        </div>

        {/* Column 1 */}
        <div>
          <h4 className="font-bold mb-6">Shop</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-white cursor-pointer">All Products</li>
            <li className="hover:text-white cursor-pointer">New Arrivals</li>
            <li className="hover:text-white cursor-pointer">Best Sellers</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">Stores</li>

          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-white cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-white cursor-pointer">Size Guide</li>
            <li className="hover:text-white cursor-pointer">FAQ</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;