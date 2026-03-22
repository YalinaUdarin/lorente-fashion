import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
  const { cartItems } = useContext(ShopContext);

  return (
    <nav className="flex justify-between items-center py-4 px-8 md:px-12 bg-white sticky top-0 z-50 shadow-sm">
      
      {/* 👇 RESTORED LOGO SECTION 👇 */}
      <Link to="/" className="flex flex-col items-center group">
        {/* The Circle L Symbol */}
        <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center mb-1 group-hover:bg-black group-hover:text-white transition">
            <span className="font-serif italic font-bold text-sm">L</span>
        </div>
        {/* The Text */}
        <span className="text-xl font-serif font-bold tracking-[0.2em] text-lorente-black">
            LORENTE
        </span>
      </Link>

      {/* Navigation Links */}
      <ul className="hidden md:flex space-x-8 text-xs font-bold tracking-widest uppercase text-gray-500">
        <li className="hover:text-black cursor-pointer">Shop</li>
        <li className="hover:text-black cursor-pointer">New Arrivals</li>
        <li className="hover:text-black cursor-pointer">About Us</li>
      </ul>

      {/* Cart Icon */}
      <div className="flex items-center space-x-6">
        <Link to="/cart">
          <div className="relative cursor-pointer hover:opacity-75 transition">
             <span className="text-xl">🛒</span>
             {cartItems.length > 0 && (
               <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                 {cartItems.length}
               </span>
             )}
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;