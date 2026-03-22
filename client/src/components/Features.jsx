import React from 'react';

const Features = () => {
  return (
    <section className="bg-[#f9f4ef] py-20 px-8 md:px-12 flex flex-col md:flex-row items-center gap-16">
      {/* Left: Image with Badge */}
      <div className="relative w-full md:w-1/2">
        <img 
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop" 
          alt="Woman with straw bag" 
          className="rounded-lg shadow-xl w-full object-cover h-[500px]" 
        />
        {/* The "5+ Years" Badge */}
        <div className="absolute -top-6 -right-6 bg-white rounded-full p-8 shadow-lg w-32 h-32 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-bold text-lorente-beige">5+</span>
          <span className="text-xs text-gray-500 uppercase tracking-wide">Years of<br/>Excellence</span>
        </div>
      </div>

      {/* Right: Text Content */}
      <div className="w-full md:w-1/2">
        <h2 className="text-4xl font-serif text-lorente-black mb-6">
          Where Quality Meets <br /> Confidence
        </h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          At Lorente, we believe that every woman deserves to feel extraordinary. Our collections are more than just clothing—they're an expression of your unique style and confidence.
        </p>

        {/* Feature List */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="bg-white p-3 rounded-full shadow-sm text-lorente-beige">♦</div>
            <div>
              <h4 className="font-bold text-lorente-black">Premium Materials</h4>
              <p className="text-xs text-gray-500">Only the finest fabrics and craftsmanship</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-white p-3 rounded-full shadow-sm text-lorente-beige">♥</div>
            <div>
              <h4 className="font-bold text-lorente-black">Designed for You</h4>
              <p className="text-xs text-gray-500">Curated collections that celebrate femininity</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-white p-3 rounded-full shadow-sm text-lorente-beige">★</div>
            <div>
              <h4 className="font-bold text-lorente-black">Timeless Style</h4>
              <p className="text-xs text-gray-500">Pieces that transcend trends and seasons</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => document.getElementById('footer').scrollIntoView({ behavior: 'smooth' })}
          className="mt-10 bg-[#d4b997] text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-black transition duration-300"
        >
          Discover Our Story
        </button>
      </div>
    </section>
  );
};

export default Features;