import React from 'react';

const Hero = () => {
  // Logic to handle smooth scrolling
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full h-screen bg-black text-white">
      {/* 1. Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2583&auto=format&fit=crop')" }} 
      ></div>

      {/* 2. Dark Overlay (Gradient for better text readability) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>

      {/* 3. Text Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-6 max-w-4xl">
          Elevate Your Style <br />
          with Timeless Elegance
        </h1>

        {/* Subtitle Paragraph */}
        <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl font-light tracking-wide">
          Discover curated collections of premium women's fashion that embody confidence, sophistication, and modern femininity.
        </p>
        
        {/* Buttons Row */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Button 1: Scrolls to Categories */}
          <button 
            onClick={() => scrollToSection('categories')}
            className="bg-lorente-beige text-lorente-black px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white transition duration-300 min-w-[200px]"
          >
            Shop the Collection
          </button>
          
          {/* Button 2: Scrolls to New Arrivals */}
          <button 
            onClick={() => scrollToSection('new-arrivals')}
            className="border border-white text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-lorente-black transition duration-300 min-w-[200px]"
          >
            View New Arrivals
          </button>
        </div>

        {/* Small Footer Text */}
        <p className="mt-8 text-xs text-gray-400 tracking-wider">
          Free shipping on orders over $100 • Easy returns within 30 days
        </p>
      </div>
    </div>
  );
};

export default Hero;