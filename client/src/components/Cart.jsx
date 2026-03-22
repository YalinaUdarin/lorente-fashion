import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate

const Cart = () => {
  const { cartItems, clearCart } = useContext(ShopContext);
  const navigate = useNavigate(); // Hook to move pages

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const handleCheckout = async () => {
    // 1. Create the order data object
    const orderData = {
      customerName: "Guest User", // Later you can add a form for this
      email: "guest@example.com",
      items: cartItems.map(item => ({
        productId: item._id,
        title: item.title,
        quantity: item.qty,
        price: item.price
      })),
      totalAmount: totalAmount
    };

    // 2. Send to Backend
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        alert("🎉 Order Placed Successfully!");
        clearCart(); // Clear the context
        localStorage.removeItem("cartItems"); // Clear local storage
        navigate('/'); // Go back to Home
      } else {
        alert("❌ Failed to place order");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-serif mb-4">Your Bag is Empty</h2>
        <Link to="/" className="bg-black text-white px-8 py-3 uppercase text-xs font-bold tracking-widest">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-8 py-20">
      <h1 className="text-3xl font-serif mb-12 text-center">Your Shopping Bag</h1>
      
      {/* ... (Keep your existing Cart Items display code here) ... */}
      {/* ... If you copy-pasted the previous Cart.jsx, the middle part is the same ... */}
      <div className="space-y-8">
        {cartItems.map((item) => (
          <div key={item._id} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center border-b border-gray-100 pb-8">
            <div className="col-span-2 flex gap-6 items-center">
              <img src={item.image} alt={item.title} className="w-24 h-32 object-cover rounded" />
              <div>
                <h3 className="font-serif text-lg">{item.title}</h3>
                <p className="text-gray-400 text-sm">${item.price}</p>
              </div>
            </div>
            <div className="flex items-center">
              <span className="border border-gray-300 px-4 py-2">{item.qty}</span>
            </div>
            <div className="text-right font-bold text-lg">${item.price * item.qty}</div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-end">
        <div className="bg-gray-50 p-8 rounded w-full md:w-1/3">
          <div className="flex justify-between mb-4 text-lg font-bold">
            <span>Subtotal</span>
            <span>${totalAmount}</span>
          </div>
          {/* UPDATED BUTTON */}
          <button 
            onClick={handleCheckout}
            className="w-full bg-black text-white py-4 uppercase font-bold tracking-widest hover:bg-gray-800 transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;