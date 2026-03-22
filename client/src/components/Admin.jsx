import React, { useState, useEffect } from 'react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('add');
  const [orders, setOrders] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    image: ''
  });

  // 👇 NEW: SCROLL TO TOP ON LOAD
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch Orders logic
  useEffect(() => {
    if (activeTab === 'orders') {
      fetch('http://localhost:5000/api/orders')
        .then(res => res.json())
        .then(data => setOrders(data))
        .catch(err => console.error("Error fetching orders:", err));
    }
  }, [activeTab]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        window.location.href = '/'; // Redirect to home
      } else {
        alert('❌ Error adding product');
      }
    } catch (error) {
      alert('❌ Server connection failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-serif font-bold text-center text-lorente-black mb-8">
          Staff Dashboard
        </h2>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-4 mb-8">
            <button 
                onClick={() => setActiveTab('add')}
                className={`px-6 py-2 rounded-full text-sm font-bold ${activeTab === 'add' ? 'bg-black text-white' : 'bg-gray-200 text-gray-500'}`}
            >
                Add Products
            </button>
            <button 
                onClick={() => setActiveTab('orders')}
                className={`px-6 py-2 rounded-full text-sm font-bold ${activeTab === 'orders' ? 'bg-black text-white' : 'bg-gray-200 text-gray-500'}`}
            >
                View Orders
            </button>
        </div>
        
        {/* ADD PRODUCT FORM */}
        {activeTab === 'add' && (
            <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto">
            <div>
                <label className="block text-sm font-medium text-gray-700">Product Name</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option value="">Select Category</option>
                    <option value="New Arrivals">New Arrivals</option>
                    <option value="Best Sellers">Best Sellers</option>
                    <option value="Evening Wear">Evening Wear</option>
                    <option value="Everyday Essentials">Everyday Essentials</option>
                    <option value="Accessories">Accessories</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Image URL</label>
                <input type="text" name="image" value={formData.image} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
            </div>
            <button type="submit" className="w-full py-3 bg-lorente-black text-white font-bold rounded hover:bg-gray-800">
                Add Product
            </button>
            </form>
        )}

        {/* ORDERS LIST */}
        {activeTab === 'orders' && (
            <div className="space-y-6">
                {orders.length === 0 ? (
                    <p className="text-center text-gray-500">No orders yet.</p>
                ) : (
                    orders.map((order) => (
                        <div key={order._id} className="border border-gray-200 rounded p-4 hover:shadow-lg transition bg-gray-50">
                            <div className="flex justify-between items-start mb-4 border-b pb-2">
                                <div>
                                    <h3 className="font-bold text-lg">{order.customerName || "Guest"}</h3>
                                    <p className="text-xs text-gray-500">{order.email}</p>
                                    <p className="text-xs text-gray-400 mt-1">Order ID: {order._id}</p>
                                </div>
                                <div className="text-right">
                                    <span className="block font-bold text-xl text-green-600">${order.totalAmount}</span>
                                    <span className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString()}</span>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex justify-between text-sm">
                                        <span>{item.quantity}x {item.title}</span>
                                        <span className="text-gray-600">${item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default Admin;