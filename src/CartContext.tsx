/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem, Order, OrderStatus } from './types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  orders: Order[];
  placeOrder: (orderType: 'Dine-in' | 'Delivery') => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const addToCart = (item: MenuItem) => {
    setCart(current => {
      const existing = current.find(i => i.id === item.id);
      if (existing) {
        return current.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(current => current.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(current => current.map(i => {
      if (i.id === id) {
        const newQty = Math.max(0, i.quantity + delta);
        return newQty === 0 ? null : { ...i, quantity: newQty };
      }
      return i;
    }).filter((i): i is CartItem => i !== null));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (orderType: 'Dine-in' | 'Delivery') => {
    if (cart.length === 0) return;
    
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 10000)}`,
      items: [...cart],
      status: 'Order Received',
      orderType,
      total,
      timestamp: new Date().toISOString()
    };
    
    setOrders([newOrder, ...orders]);
    clearCart();

    // Mock order status transitions
    const statuses: OrderStatus[] = ['Preparing', 'Out for Delivery', 'Delivered'];
    statuses.forEach((status, index) => {
      setTimeout(() => {
        setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status } : o));
      }, (index + 1) * 10000); // 10s intervals
    });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, orders, placeOrder, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
