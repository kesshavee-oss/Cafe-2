/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'Breakfast' | 'Lunch' | 'Specialty Coffee';
export type Dietary = 'Vegan' | 'GF' | 'Veg' | 'Non-Veg';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  dietary: Dietary[];
  image: string;
  isSpecial?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = 'Order Received' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  orderType: 'Dine-in' | 'Delivery';
  total: number;
  timestamp: string;
}
