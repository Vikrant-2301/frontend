"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    try {
      const savedCart = localStorage.getItem("discoverarch_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    try {
      localStorage.setItem("discoverarch_cart", JSON.stringify(newCart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  };

  const addToCart = (product, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    if (!product || !product.id) return;

    const exists = cart.some((item) => String(item.id) === String(product.id));
    if (exists) {
      toast.info(`"${product.name}" is already in your cart!`);
      return;
    }

    const updated = [...cart, product];
    saveCart(updated);
    toast.success(`Added "${product.name}" to cart!`);
  };

  const removeFromCart = (productId, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const updated = cart.filter((item) => String(item.id) !== String(productId));
    saveCart(updated);
    toast.info("Item removed from cart.");
  };

  const clearCart = () => {
    saveCart([]);
  };

  const isInCart = (productId) => {
    return cart.some((item) => String(item.id) === String(productId));
  };

  const activeCheckoutProduct = cart.length > 0 ? cart[cart.length - 1] : null;

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount: hasMounted ? cart.length : 0,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        activeCheckoutProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    return {
      cart: [],
      cartCount: 0,
      addToCart: () => {},
      removeFromCart: () => {},
      clearCart: () => {},
      isInCart: () => false,
      activeCheckoutProduct: null,
    };
  }
  return context;
}
