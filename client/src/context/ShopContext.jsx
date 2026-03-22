import React, { createContext, useState, useEffect } from 'react'; // 1. Import useEffect

export const ShopContext = createContext(null);

export const ShopContextProvider = (props) => {
  // 2. Initialize State from Local Storage (if it exists)
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 3. Whenever cartItems changes, Save it to Local Storage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    const exist = cartItems.find((x) => x._id === product._id);
    if (exist) {
      setCartItems(
        cartItems.map((x) =>
          x._id === product._id ? { ...exist, qty: exist.qty + 1 } : x
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
    alert("✅ Added to Cart!");
  };

  // NEW: Function to Clear Cart (we will use this for Checkout later)
  const clearCart = () => {
    setCartItems([]);
  };

  const contextValue = { cartItems, addToCart, clearCart };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};