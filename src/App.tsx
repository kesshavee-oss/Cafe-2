/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Instagram, 
  Facebook, 
  Twitter, 
  MapPin, 
  Phone, 
  Clock, 
  Truck, 
  ShoppingBag,
  Menu as MenuIcon,
  X
} from 'lucide-react';

// Pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reservations from './pages/Reservations';
import About from './pages/About';
import Experience from './pages/Experience';
import Delivery from './pages/Delivery';

import { CartProvider, useCart } from './CartContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { cart } = useCart();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Menu', path: '/menu' },
    { title: 'Experience', path: '/experience' },
    { title: 'Our Story', path: '/about' },
    { title: 'Reservations', path: '/reservations' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || pathname !== '/' ? 'bg-brand-warm-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Coffee className={`w-6 h-6 ${(isScrolled || pathname !== '/') ? 'text-brand-gold' : 'text-white'}`} />
          <span className={`text-2xl font-serif font-bold ${(isScrolled || pathname !== '/') ? 'text-brand-charcoal' : 'text-white'}`}>The Artisan Bistro</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.title} 
              to={link.path} 
              className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-colors hover:text-brand-gold ${(isScrolled || pathname !== '/') ? (pathname === link.path ? 'text-brand-gold' : 'text-brand-charcoal') : 'text-white'}`}
            >
              {link.title}
            </Link>
          ))}
          <div className="flex items-center gap-4">
            <Link to="/delivery" className="relative group">
              <ShoppingBag className={`w-5 h-5 ${(isScrolled || pathname !== '/') ? 'text-brand-charcoal' : 'text-white'} group-hover:text-brand-gold transition-colors`} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/delivery" className="bg-brand-gold text-white px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-gold/90 transition-all transform hover:scale-105">
              Order Now
            </Link>
          </div>
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
          <MenuIcon className={`w-6 h-6 ${(isScrolled || pathname !== '/') ? 'text-brand-charcoal' : 'text-white'}`} />
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-50 bg-brand-charcoal text-white p-12 flex flex-col justify-center gap-8 md:hidden"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 p-2 border border-white/10 rounded-full">
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col gap-6">
               {navLinks.map((link) => (
                  <Link 
                    key={link.title} 
                    to={link.path} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-4xl font-serif border-b border-white/10 pb-4"
                  >
                    {link.title}
                  </Link>
                ))}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <Link 
                    to="/delivery" 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-4xl font-serif text-brand-gold"
                  >
                    Deliver Now
                  </Link>
                  {cartCount > 0 && (
                    <span className="bg-brand-gold text-white px-3 py-1 rounded-full text-lg font-bold">
                      {cartCount}
                    </span>
                  )}
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-charcoal text-white py-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="w-6 h-6 text-brand-gold" />
              <span className="text-2xl font-serif font-bold">The Artisan Bistro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A community focused space dedicated to the craft of coffee and the art of conversation.
            </p>
            <div className="flex gap-4">
              <button title="Instagram" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors"><Instagram className="w-4 h-4" /></button>
              <button title="Facebook" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors"><Facebook className="w-4 h-4" /></button>
              <button title="Twitter" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors"><Twitter className="w-4 h-4" /></button>
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-6">Explore</h5>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/menu" className="hover:text-white transition-colors">Our Menu</Link></li>
              <li><Link to="/experience" className="hover:text-white transition-colors">Bistro Gallery</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">The Journey</Link></li>
              <li><Link to="/reservations" className="hover:text-white transition-colors">Reservations</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-6">Contact</h5>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3 text-xs"><MapPin className="w-4 h-4 text-brand-gold flex-shrink-0" /> 12th Main, Indiranagar, Bangalore</li>
              <li className="flex items-center gap-3 text-xs"><Phone className="w-4 h-4 text-brand-gold flex-shrink-0" /> +91 98765 43210</li>
              <li className="flex items-center gap-3 text-xs"><Clock className="w-4 h-4 text-brand-gold flex-shrink-0" /> Mon-Sun: 08:30 - 22:30</li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-6">Delivery</h5>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-5 h-5 text-brand-gold" />
                <span className="text-xs font-bold uppercase tracking-widest">Order Online</span>
              </div>
              <p className="text-[10px] text-gray-500 mb-4 uppercase tracking-widest leading-relaxed">Available on Zomato, Swiggy & Direct Takeaway</p>
              <Link to="/delivery" className="w-full bg-brand-gold text-white py-2 rounded-lg text-xs font-bold hover:bg-brand-gold/80 transition-all flex items-center justify-center gap-2">
                Order Direct <ShoppingBag className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-[10px] uppercase tracking-[0.2em] text-gray-500">
           &copy; 2024 The Artisan Bistro. Designed with Intention.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/about" element={<About />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/delivery" element={<Delivery />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
