import React, { useEffect, useState, useContext } from 'react'; // 1. Add useContext
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext'; // 2. Import Context

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  
  // 3. Get the "addToCart" function from our global brain
  const { addToCart } = useContext(ShopContext);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <img src={product.image} alt={product.title} className="w-full rounded shadow-lg" />
      </div>

      <div className="flex flex-col justify-center">
        <Link to="/" className="text-gray-400 text-sm mb-4">← Back to Shop</Link>
        <h1 className="text-4xl font-serif text-lorente-black mb-4">{product.title}</h1>
        <p className="text-2xl font-bold text-gray-800 mb-6">${product.price}</p>
        
        <p className="text-gray-500 mb-8 leading-relaxed">
          Experience the luxury of our {product.title}.
        </p>

        {/* ... Size selectors (keep them as they were) ... */}

        {/* 4. Update the Button to Click! */}
        <button 
          onClick={() => addToCart(product)}
          className="bg-lorente-black text-white py-4 px-8 uppercase font-bold tracking-widest hover:bg-gray-800 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;