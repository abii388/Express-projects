import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart items from localStorage on initial render
  useEffect(() => {
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (err) {
        console.error('Failed to parse cart items:', err);
      }
    }
  }, []);

  // Save cart items to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add Item to Cart
  const addToCart = (product, qty = 1) => {
    const quantity = Number(qty);
    
    setCartItems((prevItems) => {
      const existItem = prevItems.find((x) => x.product === product._id);

      if (existItem) {
        // Calculate new quantity
        const newQty = existItem.quantity + quantity;
        
        // Check stock boundary
        if (newQty > product.stock) {
          alert(`Cannot add more items. Only ${product.stock} available in stock.`);
          return prevItems;
        }
        
        return prevItems.map((x) =>
          x.product === product._id ? { ...x, quantity: newQty } : x
        );
      } else {
        // Add new item (ensure we use the first image or a placeholder)
        const image = product.images && product.images.length > 0 ? product.images[0] : 'uploads/placeholder.png';
        
        if (quantity > product.stock) {
          alert(`Cannot add. Only ${product.stock} available in stock.`);
          return prevItems;
        }

        return [
          ...prevItems,
          {
            product: product._id,
            name: product.name,
            image: image,
            price: product.price,
            stock: product.stock,
            quantity: quantity,
          },
        ];
      }
    });
  };

  // Remove Item from Cart
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((x) => x.product !== id));
  };

  // Update Item Quantity in Cart
  const updateQuantity = (id, qty) => {
    const quantity = Number(qty);
    setCartItems((prevItems) =>
      prevItems.map((x) => {
        if (x.product === id) {
          if (quantity > x.stock) {
            alert(`Only ${x.stock} units are available in stock.`);
            return x;
          }
          if (quantity < 1) return x;
          return { ...x, quantity };
        }
        return x;
      })
    );
  };

  // Clear all items in Cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  };

  // Calculations
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
