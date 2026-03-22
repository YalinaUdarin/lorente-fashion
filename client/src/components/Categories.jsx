import React from 'react';

const Categories = () => {
 const categories = [
    { 
      name: 'Evening Wear', 
      img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop' 
    },
    { 
      name: 'Accessories', 
      img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop' 
    },
    { 
      name: 'Everyday Essentials', 
      img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop' 
    },
  ];

  return (
    <section id="categories" className="py-20 px-8 md:px-12 bg-white text-center">
      <h2 className="text-3xl font-serif text-lorente-black mb-2">Featured Categories</h2>
      <p className="text-gray-500 text-sm mb-12">Browse our signature collections designed for every occasion</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg cursor-pointer h-[400px]">
            <img 
              src={cat.img} 
              alt={cat.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h3 className="text-white text-xl font-serif tracking-wide">{cat.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;