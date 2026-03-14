import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Heart, ArrowRight, Instagram, Facebook, Youtube, Menu as MenuIcon, X, Coffee, IceCream, CupSoda, Star, ChevronLeft, ChevronRight, Mail, Twitter, Linkedin, Filter, Plus, Lock, User, Eye, EyeOff, Check, CreditCard, Globe, Smartphone, Truck, Minus } from 'lucide-react';

interface CartItem {
  id: string;
  title: string;
  category: string;
  price: number;
  img: string;
  quantity: number;
  size: string;
}

// --- Shared Components ---

const Navbar = ({ currentPage, onNavigate, wishlistCount, onWishlistClick, cartCount }: { currentPage: string, onNavigate: any, wishlistCount: number, onWishlistClick: () => void, cartCount: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center px-4 sm:px-8 h-20 rounded-[2rem] border border-white/10 backdrop-blur-xl shadow-2xl transition-all duration-500 ${scrolled ? 'bg-coffee-dark/90 text-coffee-paper' : 'bg-coffee-paper/80 text-coffee-dark'}`}>
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-500 group-hover:rotate-12 ${scrolled ? 'bg-coffee-paper text-coffee-dark' : 'bg-coffee-dark text-coffee-paper'}`}>
              <Coffee size={20} className="sm:w-6 sm:h-6" />
            </div>
            <span className="font-serif text-lg sm:text-2xl tracking-tighter font-bold uppercase">Coffee</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {['Home', 'Menu', 'Bakery', 'Shop', 'About', 'Login'].map((item) => (
              <button 
                key={item} 
                onClick={() => {
                  if (item === 'Home') onNavigate('home');
                  else if (item === 'Menu') onNavigate('menu');
                  else if (item === 'Bakery') onNavigate('bakery');
                  else if (item === 'Shop') onNavigate('shop');
                  else if (item === 'About') onNavigate('about');
                  else if (item === 'Login') onNavigate('login');
                }}
                className={`text-xs font-bold transition-all hover:text-coffee-light uppercase tracking-[0.2em] relative group ${currentPage === (item.toLowerCase() === 'home' ? 'home' : item.toLowerCase()) ? 'text-coffee-light' : ''}`}
              >
                {item}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-coffee-light transition-all duration-300 group-hover:w-full ${currentPage === (item.toLowerCase() === 'home' ? 'home' : item.toLowerCase()) ? 'w-full' : ''}`} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <div className="relative flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 150, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    placeholder="Search..."
                    className="bg-white/10 border border-white/20 rounded-full py-2 px-4 text-[10px] sm:text-xs focus:outline-none focus:border-coffee-light mr-2"
                  />
                )}
              </AnimatePresence>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 hover:text-coffee-light transition-colors hidden lg:block"
              >
                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
            </div>
            <button 
              onClick={onWishlistClick}
              className="p-1.5 sm:p-2 hover:text-coffee-light transition-colors relative"
            >
              <Heart size={18} className={`sm:w-5 sm:h-5 ${wishlistCount > 0 ? "text-coffee-light fill-coffee-light" : ""}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-coffee-light text-coffee-dark text-[8px] font-bold rounded-full flex items-center justify-center">{wishlistCount}</span>
              )}
            </button>
            <button 
              onClick={() => onNavigate('cart')}
              className="p-1.5 sm:p-2 hover:text-coffee-light transition-colors relative"
            >
              <ShoppingBag size={18} className="sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-coffee-light text-coffee-dark text-[8px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
              )}
            </button>
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`p-2 rounded-xl border transition-all ${scrolled ? 'border-white/20 hover:bg-white/10' : 'border-coffee-dark/10 hover:bg-coffee-dark/5'}`}
              >
                {isOpen ? <X size={20} /> : <MenuIcon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[-1] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-4 right-4 mt-2 p-6 rounded-3xl bg-coffee-dark/95 backdrop-blur-2xl border border-white/10 shadow-2xl md:hidden max-h-[80vh] overflow-y-auto"
            >
              <div className="flex flex-col space-y-4">
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search coffee..."
                  className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-6 text-sm text-coffee-paper focus:outline-none focus:border-coffee-light"
                />
                <Search size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-coffee-paper/40" />
              </div>
              {['Home', 'Menu', 'Bakery', 'Shop', 'About', 'Login'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (item === 'Home') onNavigate('home');
                    if (item === 'Menu') onNavigate('menu');
                    if (item === 'Bakery') onNavigate('bakery');
                    if (item === 'Shop') onNavigate('shop');
                    if (item === 'About') onNavigate('about');
                    if (item === 'Login') onNavigate('login');
                    setIsOpen(false);
                  }}
                  className="text-left px-4 py-3 text-coffee-paper/80 hover:text-coffee-light text-sm font-bold uppercase tracking-widest border-b border-white/5 last:border-0 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </nav>
  );
};

const ProductModal = ({ product, onClose }: { product: any, onClose: () => void }) => {
  const [quantity, setQuantity] = useState(1);
  
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!product) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-coffee-dark/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-coffee-paper w-full max-w-4xl rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row relative my-auto min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-20 p-2 md:p-3 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
        >
          <X size={20} className="md:w-6 md:h-6 text-coffee-dark" />
        </button>

        <div className="w-full md:w-1/2 bg-coffee-cream/20 p-8 md:p-12 flex items-center justify-center">
          <motion.img 
            layoutId={`product-img-${product.title}`}
            src={product.img} 
            alt={product.title} 
            className="w-full h-auto max-h-[250px] md:max-h-[400px] object-contain drop-shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
          <span className="text-coffee-light uppercase tracking-[0.3em] text-[10px] md:text-xs font-bold mb-2 md:mb-4 block">
            {product.category || 'Premium Selection'}
          </span>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-coffee-dark mb-2 md:mb-4 leading-tight">
            {product.title}
          </h2>
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <div className="flex text-orange-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < (product.rating || 5) ? "currentColor" : "none"} />)}
            </div>
            <span className="text-[10px] md:text-xs font-bold text-coffee-medium/60">(48 Reviews)</span>
          </div>
          <p className="text-coffee-medium/70 mb-6 md:mb-8 leading-relaxed text-xs md:text-base">
            Experience the perfect balance of flavor and aroma. Our premium selection is sourced from the finest estates and roasted to perfection.
          </p>
          
          <div className="flex items-center justify-between mb-6 md:mb-8 pb-6 md:pb-8 border-b border-coffee-dark/10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-coffee-medium/40 block mb-1 md:mb-2">Price</span>
              <span className="text-xl md:text-3xl font-bold text-coffee-dark">${product.price}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-coffee-medium/40 block mb-1 md:mb-2">Quantity</span>
              <div className="flex items-center gap-3 md:gap-4 bg-white rounded-full p-1 border border-coffee-dark/5">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center hover:bg-coffee-paper transition-colors"
                >
                  <span className="font-bold text-sm">-</span>
                </button>
                <span className="font-bold w-4 text-center text-xs md:text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center hover:bg-coffee-paper transition-colors"
                >
                  <Plus size={12} className="md:w-3.5 md:h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 md:gap-4">
            <button className="flex-1 bg-coffee-dark text-coffee-paper py-3 md:py-5 rounded-xl md:rounded-2xl font-bold uppercase tracking-widest hover:bg-coffee-medium transition-all shadow-xl shadow-coffee-dark/10 text-[10px] md:text-sm">
              Order Now
            </button>
            <button className="p-3 md:p-5 border border-coffee-dark/10 rounded-xl md:rounded-2xl hover:bg-coffee-paper transition-all">
              <ShoppingBag size={18} className="md:w-6 md:h-6" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const WishlistDrawer = ({ isOpen, onClose, wishlist, onToggleWishlist, onBuyNow }: { isOpen: boolean, onClose: () => void, wishlist: any[], onToggleWishlist: (title: string) => void, onBuyNow: (product: any) => void }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-coffee-dark/60 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-coffee-paper z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-coffee-dark/10 flex items-center justify-between bg-coffee-dark text-coffee-paper">
              <div className="flex items-center gap-3">
                <Heart className="text-coffee-light fill-coffee-light" size={24} />
                <h2 className="text-xl font-serif font-bold uppercase tracking-widest">My Wishlist</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                  <Heart size={64} strokeWidth={1} />
                  <p className="font-serif italic text-lg">Your wishlist is empty</p>
                  <button 
                    onClick={onClose}
                    className="text-xs font-bold uppercase tracking-widest border-b border-coffee-dark pb-1"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                wishlist.map((item) => (
                  <motion.div 
                    layout
                    key={item.title}
                    className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-coffee-dark/5 group"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-coffee-cream/10 flex-shrink-0">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif font-bold text-coffee-dark leading-tight">{item.title}</h3>
                          <button 
                            onClick={() => onToggleWishlist(item.title)}
                            className="text-red-500 hover:scale-110 transition-transform"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-[10px] font-bold text-coffee-medium/40 uppercase tracking-widest mt-1">{item.category || 'Premium'}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-coffee-dark">${item.price}</span>
                        <button 
                          onClick={() => {
                            onBuyNow(item);
                            onClose();
                          }}
                          className="text-[10px] font-bold uppercase tracking-widest bg-coffee-dark text-coffee-paper px-4 py-2 rounded-lg hover:bg-coffee-medium transition-colors"
                        >
                          Order
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {wishlist.length > 0 && (
              <div className="p-6 border-t border-coffee-dark/10 bg-white">
                <p className="text-xs text-coffee-medium/60 text-center mb-4 italic">
                  You have {wishlist.length} items in your wishlist
                </p>
                <button 
                  onClick={onClose}
                  className="w-full bg-coffee-dark text-coffee-paper py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-coffee-medium transition-all shadow-lg"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Landing Page Components ---

const Hero = ({ onNavigate }: { onNavigate: any }) => (
  <section className="relative overflow-hidden bg-coffee-paper pt-12 pb-24 md:pt-20 md:pb-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-coffee-light uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">
            Freshly Roasted
          </span>
          <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] text-coffee-dark mb-8">
            COFFEE <br />
            <span className="italic font-light text-coffee-medium">EXPERIENCE</span>
          </h1>
          <p className="text-coffee-medium/80 text-lg max-w-md mb-10 leading-relaxed">
            Indulge in the rich aroma and exquisite taste of our premium, sustainably sourced coffee beans.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.button
              onClick={() => onNavigate('menu')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-coffee-dark text-coffee-paper px-10 py-4 rounded-full font-medium text-lg shadow-xl shadow-coffee-dark/20 hover:bg-coffee-medium transition-colors"
            >
              View Menu
            </motion.button>
            <motion.button
              onClick={() => onNavigate('shop')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-coffee-dark border border-coffee-dark/10 px-10 py-4 rounded-full font-medium text-lg shadow-lg hover:bg-coffee-paper transition-colors"
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000" 
              alt="Coffee beans and cup" 
              className="w-full h-[500px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-coffee-cream rounded-full -z-10 blur-3xl opacity-50" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-coffee-light rounded-full -z-10 blur-3xl opacity-30" />
        </motion.div>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
      <svg className="relative block w-full h-[100px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="#3d2b1f" opacity=".05"></path>
      </svg>
    </div>
  </section>
);

const CategoryCard = ({ title, img, onNavigate }: { title: string, img: string, onNavigate: any }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    onClick={() => onNavigate('menu')}
    className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-lg"
  >
    <img 
      src={img} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/90 via-coffee-dark/20 to-transparent flex flex-col justify-end p-8">
      <h3 className="text-2xl font-serif text-coffee-paper mb-2">{title}</h3>
      <div className="flex items-center text-coffee-paper/70 text-sm font-medium group-hover:text-coffee-paper transition-colors">
        View More <ArrowRight size={16} className="ml-2" />
      </div>
    </div>
  </motion.div>
);

const ShakeCard = ({ title, price, img, color, onBuyNow, isWishlisted, onToggleWishlist, onAddToCart }: { title: string, price: string, img: string, color: string, onBuyNow: any, isWishlisted: boolean, onToggleWishlist: (product: any) => void, onAddToCart: (product: any) => void }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-[2.5rem] p-6 shadow-xl shadow-coffee-dark/5 group"
  >
    <div className="relative mb-6">
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist({ title, price, img, color });
        }}
        className="absolute top-0 left-0 bg-coffee-paper/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-xs font-semibold z-10 hover:bg-white transition-colors"
      >
        <Heart size={12} className={isWishlisted ? "text-red-500 fill-red-500" : "text-coffee-dark"} /> 
        <span className="text-[10px]">{isWishlisted ? 'Wishlisted' : '30 likes'}</span>
      </button>
      <div className={`w-full aspect-square rounded-[2rem] ${color} flex items-center justify-center overflow-hidden relative`}>
        <motion.img 
          layoutId={`product-img-${title}`}
          src={img} 
          alt={title} 
          className="w-4/5 h-4/5 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
    <div className="text-center">
      <h3 className="text-xl font-serif font-bold text-coffee-dark mb-4">{title}</h3>
      <div className="flex items-center justify-between gap-2">
        <span className="text-lg font-bold text-coffee-dark">${price}</span>
        <div className="flex gap-2">
          <button 
            onClick={() => onBuyNow({ title, price, img, color })}
            className="bg-coffee-paper text-coffee-dark px-4 py-2 rounded-full text-[10px] font-bold uppercase hover:bg-coffee-dark hover:text-white transition-colors"
          >
            Details
          </button>
          <button 
            onClick={() => onAddToCart({ title, price, img, color })}
            className="bg-coffee-dark text-coffee-paper p-2 rounded-full hover:bg-coffee-medium transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

const BlogCard = ({ title, excerpt, img }: { title: string, excerpt: string, img: string }) => (
  <div className="bg-white rounded-3xl overflow-hidden shadow-lg group">
    <div className="h-64 overflow-hidden">
      <img 
        src={img} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-serif font-bold text-coffee-dark mb-4">{title}</h3>
      <p className="text-coffee-medium/70 text-sm leading-relaxed mb-6 line-clamp-3">
        {excerpt}
      </p>
      <button className="text-coffee-dark font-bold text-xs uppercase tracking-widest border-b-2 border-coffee-light pb-1 hover:text-coffee-light transition-colors">
        Read More
      </button>
    </div>
  </div>
);

const LandingPage = ({ onNavigate, onBuyNow, wishlist, onToggleWishlist, onAddToCart }: { onNavigate: any, onBuyNow: any, wishlist: string[], onToggleWishlist: (product: any) => void, onAddToCart: (product: any) => void, key?: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero onNavigate={onNavigate} />

    {/* Banner Image Section */}
    <section className="py-12 bg-coffee-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative h-[300px] md:h-[450px] rounded-[3rem] overflow-hidden group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920" 
            alt="Coffee Banner" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark/80 via-coffee-dark/40 to-transparent flex flex-col justify-center p-12 md:p-20">
            <span className="text-coffee-light uppercase tracking-[0.4em] text-xs font-bold mb-4">Limited Time Offer</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-coffee-paper mb-6 leading-tight">
              Get 20% Off Your <br /> First Subscription
            </h2>
            <button 
              onClick={() => onNavigate('shop')}
              className="bg-coffee-paper text-coffee-dark px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-light transition-all w-fit"
            >
              Claim Offer
            </button>
          </div>
        </motion.div>
      </div>
    </section>
    
    <section id="menu" className="py-24 bg-coffee-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4 uppercase tracking-widest">Our Categories</h2>
          <p className="text-coffee-medium/60 uppercase tracking-widest text-xs font-semibold">
            Explore The Recent Most Bought Drinks This Week
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CategoryCard onNavigate={onNavigate} title="Coffee Mocha" img="https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600" />
          <CategoryCard onNavigate={onNavigate} title="Expresso Americano" img="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600" />
          <CategoryCard onNavigate={onNavigate} title="Cappuccino" img="https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=600" />
        </div>
      </div>
    </section>

    <section className="py-24 bg-coffee-cream/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4 uppercase tracking-widest">TOP MILK SHAKES</h2>
          <p className="text-coffee-medium/60 uppercase tracking-widest text-xs font-semibold">
            Explore The Recent Most Bought Shakes This Week
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <ShakeCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Mocha Shake")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Mocha Shake" price="20.00" img="https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400" color="bg-green-50" />
          <ShakeCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Lavender Shake")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Lavender Shake" price="20.00" img="https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=400" color="bg-purple-50" />
          <ShakeCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Caramel Shake")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Caramel Shake" price="20.00" img="https://images.unsplash.com/photo-1541658016709-8273f8d7bc49?auto=format&fit=crop&q=80&w=400" color="bg-orange-50" />
        </div>
      </div>
    </section>

    <section id="blog" className="py-24 bg-coffee-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4">LATEST BLOGS</h2>
          <p className="text-coffee-medium/60 uppercase tracking-widest text-xs font-semibold">
            Explore the stories behind every cup
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BlogCard title="Coffee Connoisseur" excerpt="I'm Kay Lewis, A Coffee Enthusiast based in The North West Of England. I'm the founder, Author, and Chief Brewer behind CoffeeBlog.co.uk." img="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600" />
          <BlogCard title="The Art of Roasting" excerpt="Discover the intricate process of transforming raw green beans into the aromatic dark roasts you love. It's a science and an art." img="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=600" />
          <BlogCard title="Sustainable Sourcing" excerpt="Learn how we work directly with farmers around the globe to ensure fair wages and environmentally friendly practices." img="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=600" />
        </div>
      </div>
    </section>
  </motion.div>
);

// --- Menu Page Components ---

const MenuHero = ({ onNavigate }: { onNavigate: any }) => (
  <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920" 
        className="w-full h-full object-cover brightness-50"
        alt="Coffee background"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="relative z-10 text-center text-coffee-paper px-4">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-serif italic mb-4"
      >
        Welcome!
      </motion.p>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl md:text-7xl font-bold mb-8 max-w-3xl"
      >
        We serve the richest coffee in the city!
      </motion.h1>
      <motion.button 
        onClick={() => onNavigate('shop')}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-coffee-paper text-coffee-dark px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-light transition-colors"
      >
        Order Now
      </motion.button>
    </div>
  </section>
);

const MenuCategoryIcon = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <div className="flex flex-col items-center gap-4 group cursor-pointer">
    <div className="w-16 h-16 rounded-full bg-coffee-paper border border-coffee-dark/10 flex items-center justify-center group-hover:bg-coffee-dark group-hover:text-coffee-paper transition-all duration-300">
      <Icon size={32} />
    </div>
    <span className="text-sm font-bold uppercase tracking-widest text-coffee-dark/60 group-hover:text-coffee-dark">{label}</span>
  </div>
);

const MenuItemCard = ({ title, desc, price, img, onBuyNow, isWishlisted, onToggleWishlist, onAddToCart }: { title: string, desc: string, price: string, img: string, onBuyNow: any, isWishlisted: boolean, onToggleWishlist: (product: any) => void, onAddToCart: (product: any) => void }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
    <div className="relative h-64 overflow-hidden">
      <motion.img 
        layoutId={`product-img-${title}`}
        src={img} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        referrerPolicy="no-referrer" 
      />
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist({ title, desc, price, img });
        }}
        className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
      >
        <Heart size={18} className={isWishlisted ? "text-red-500 fill-red-500" : "text-coffee-dark"} />
      </button>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-serif font-bold mb-2">{title}</h3>
      <p className="text-xs text-coffee-medium/60 mb-4 line-clamp-2">{desc}</p>
      <div className="flex items-center justify-between">
        <span className="font-bold text-coffee-dark">Rs. {price}</span>
        <div className="flex gap-2">
          <button 
            onClick={() => onBuyNow({ title, price, img, desc })}
            className="bg-coffee-paper text-coffee-dark px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase hover:bg-coffee-dark hover:text-white transition-colors"
          >
            Details
          </button>
          <button 
            onClick={() => onAddToCart({ title, price, img, desc })}
            className="bg-coffee-dark text-coffee-paper p-2 rounded-lg hover:bg-coffee-medium transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  </div>
);

const TestimonialCard = ({ name, role, text, rating, img }: { name: string, role: string, text: string, rating: number, img: string }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-coffee-dark/5">
    <div className="flex items-center gap-4 mb-6">
      <img src={img} alt={name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
      <div>
        <h4 className="font-bold text-coffee-dark">{name}</h4>
        <p className="text-xs text-coffee-medium/60">{role}</p>
      </div>
      <div className="ml-auto flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={12} className={i < rating ? "text-orange-400 fill-orange-400" : "text-gray-200"} />
        ))}
      </div>
    </div>
    <p className="text-sm text-coffee-medium/80 leading-relaxed italic">"{text}"</p>
  </div>
);

const MenuPage = ({ onNavigate, onBuyNow, wishlist, onToggleWishlist, onAddToCart }: { onNavigate: any, onBuyNow: any, wishlist: string[], onToggleWishlist: (product: any) => void, onAddToCart: (product: any) => void, key?: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="bg-coffee-paper"
  >
    <MenuHero onNavigate={onNavigate} />
    
    {/* Categories */}
    <section className="py-16 bg-coffee-paper">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <MenuCategoryIcon icon={Coffee} label="Hot Coffee" />
          <MenuCategoryIcon icon={IceCream} label="Cold Coffee" />
          <MenuCategoryIcon icon={CupSoda} label="Cup Coffee" />
          <MenuCategoryIcon icon={IceCream} label="DESSERT" />
        </div>
      </div>
    </section>

    {/* Special Coffee */}
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold uppercase tracking-widest text-coffee-dark">Our Special Coffee</h2>
        </div>
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Lungo Coffee")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Lungo Coffee" desc="An espresso coffee drink, topped with a small amount of foamed milk." price="199" img="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400" />
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Dalgona Coffee")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Dalgona Coffee" desc="Whipped coffee made using instant coffee, sugar, and hot water." price="159" img="https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400" />
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Iced Coffee")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Iced Coffee" desc="Iced coffee is a coffee beverage served cold, often with milk." price="149" img="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400" />
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Filter Coffee")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Filter Coffee" desc="75% coffee and 25% chicory freshly roasted and ground." price="59" img="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" />
          </div>
          <button className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-coffee-dark hover:text-white transition-all">
            <ChevronLeft size={20} />
          </button>
          <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-coffee-dark hover:text-white transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>

    {/* Special Dessert */}
    <section className="py-20 bg-coffee-cream/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold uppercase tracking-widest text-coffee-dark">Our Special Dessert</h2>
        </div>
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Gulab Jamun")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Gulab Jamun" desc="Made with milk solids, sugar, rose water & cardamom." price="199" img="https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&q=80&w=400" />
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Chocolate Tiramisu")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Chocolate Tiramisu" desc="Made with layers of mascarpone cream, chocolate & coffee." price="250" img="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400" />
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Churros")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Churros" desc="Hot chocolate made with bittersweet chocolate and cinnamon." price="170" img="https://images.unsplash.com/photo-1561347981-969c80cf4463?auto=format&fit=crop&q=80&w=400" />
            <MenuItemCard onBuyNow={onBuyNow} isWishlisted={wishlist.includes("Australian Lamingtons")} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} title="Australian Lamingtons" desc="Made with a delicious sponge cake dipped in chocolate." price="280" img="https://images.unsplash.com/photo-1514517604298-cf80e0fb7f1e?auto=format&fit=crop&q=80&w=400" />
          </div>
          <button className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-coffee-dark hover:text-white transition-all">
            <ChevronLeft size={20} />
          </button>
          <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-coffee-dark hover:text-white transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>

    {/* Banner */}
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-coffee-cream/30 rounded-[3rem] p-12 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
          <div className="absolute left-0 top-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400" className="w-64 h-64 object-cover rounded-full" alt="beans" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-dark mb-8">Check out our best <br /> coffee beans</h2>
            <button className="bg-coffee-dark text-coffee-paper px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-coffee-medium transition-colors">
              Explore our products <ArrowRight size={20} />
            </button>
          </div>
          <div className="relative z-10">
            <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=600" className="w-full max-w-md rounded-3xl shadow-2xl" alt="beans in hands" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-serif italic text-coffee-medium mb-2">Come and join</p>
          <h2 className="text-3xl font-serif font-bold uppercase tracking-widest text-coffee-dark">Our Happy Customers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <TestimonialCard 
            name="Jane Adams" 
            role="Freelancer" 
            rating={4}
            img="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
            text="I dropped by to have a cappuccino and honestly, after 30 days here we did not have high expectations, but if this cappuccino was served, I would be just as satisfied! Great place with perfectly normal prices that I recommend!"
          />
          <TestimonialCard 
            name="Sam Williams" 
            role="Entrepreneur" 
            rating={5}
            img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
            text="I've been ordering beans from you for ten years. The quality of the product is consistently high! I'm grateful for the care that is apparently put into the roasts and the excellent customer service. Your beans give way to the best cups of coffee."
          />
          <TestimonialCard 
            name="Angela Gonzales" 
            role="Manager" 
            rating={5}
            img="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
            text="I've been ordering beans from you for ten years. The quality of the product is consistently high! I'm grateful for the care that is apparently put into the roasts and the excellent customer service. Your beans give way to the best cups of coffee."
          />
        </div>
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-coffee-dark"></div>
          <div className="w-2 h-2 rounded-full bg-coffee-dark/20"></div>
          <div className="w-2 h-2 rounded-full bg-coffee-dark/20"></div>
        </div>
      </div>
    </section>

    {/* Newsletter */}
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-coffee-paper border border-coffee-dark/10 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute left-0 bottom-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" className="w-64" alt="beans" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute right-0 top-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" className="w-64" alt="beans" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-4xl font-serif font-bold text-coffee-dark mb-4">Join in and get 15% Off!</h2>
          <p className="text-coffee-medium/60 mb-10">subscribe to our newsletter and get 15% off discount code.</p>
          <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-medium/40" size={20} />
              <input type="email" placeholder="Email address" className="w-full pl-12 pr-4 py-4 rounded-full bg-white border border-coffee-dark/5 focus:outline-none focus:border-coffee-light" />
            </div>
            <button className="bg-coffee-dark text-coffee-paper px-10 py-4 rounded-full font-bold hover:bg-coffee-medium transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  </motion.div>
);

// --- Bakery Page Components ---

const BakeryHero = () => (
  <section className="relative bg-[#fdfaf6] py-16 md:py-24 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600" 
              className="rounded-2xl shadow-lg"
              alt="Bakery item"
              referrerPolicy="no-referrer"
            />
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600" 
              className="rounded-2xl shadow-lg mt-8"
              alt="Bakery item"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-coffee-cream/10 blur-3xl rounded-full" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center lg:text-left order-1 lg:order-2"
        >
          <div className="inline-block bg-white px-6 py-12 rounded-3xl shadow-xl border border-coffee-dark/5 max-w-lg">
            <p className="text-coffee-medium/60 uppercase tracking-[0.3em] text-xs font-bold mb-4">Handmade with Love & Passion</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-coffee-dark mb-8 leading-tight">
              Freshly Baked, <br /> Just for You!
            </h1>
            <p className="text-coffee-medium/70 mb-10 text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">
              Our bakery items are made daily with the finest ingredients to ensure the perfect taste and texture in every bite.
            </p>
            <button className="bg-coffee-medium text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-dark transition-all shadow-lg shadow-coffee-medium/20">
              Order Now
            </button>
          </div>
        </motion.div>
      </div>
    </div>
    
    {/* Decorative Croissants */}
    <div className="absolute top-10 right-10 opacity-20 hidden xl:block">
      <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=200" className="w-32 rotate-12" alt="croissant" referrerPolicy="no-referrer" />
    </div>
    <div className="absolute bottom-10 left-10 opacity-20 hidden xl:block">
      <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=200" className="w-32 -rotate-12" alt="croissant" referrerPolicy="no-referrer" />
    </div>
  </section>
);

const BakeryWhyChooseUs = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-1 bg-coffee-medium rounded-full" />
        </div>
        <h2 className="text-4xl font-serif font-bold text-coffee-dark mb-4">Why Choose Us?</h2>
        <p className="text-coffee-medium/60 max-w-2xl mx-auto text-sm leading-relaxed">
          We combine traditional baking techniques with modern flavors to create a unique and unforgettable experience for our customers.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Artisan Breads", img: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=600", desc: "Crafted with ancient grains and slow fermentation for deep flavor." },
          { title: "Sweet Pastries", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600", desc: "Buttery, flaky, and filled with seasonal fruits and creams." },
          { title: "Custom Cakes", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600", desc: "Elegant designs tailored for your most special celebrations." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-[#fdfaf6] rounded-3xl overflow-hidden shadow-sm border border-coffee-dark/5 group"
          >
            <div className="h-64 overflow-hidden">
              <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} referrerPolicy="no-referrer" />
            </div>
            <div className="p-8 text-center">
              <h3 className="text-2xl font-serif font-bold text-coffee-dark mb-4">{item.title}</h3>
              <p className="text-coffee-medium/60 text-sm mb-6 leading-relaxed">{item.desc}</p>
              <button className="bg-coffee-medium/10 text-coffee-medium px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-coffee-medium hover:text-white transition-all">
                View More
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const BakeryVisitUs = () => (
  <section className="py-24 bg-[#fdfaf6]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-serif font-bold text-coffee-dark mb-8 italic">Visit Us Today</h2>
          <p className="text-coffee-medium/70 mb-8 leading-relaxed">
            Experience the aroma of freshly baked goods and the warmth of our cozy bakery. We're open every day to serve you the best treats in town.
          </p>
          <p className="text-coffee-medium/70 mb-12 leading-relaxed">
            Our master bakers are always experimenting with new recipes, so there's always something new to discover at our counter.
          </p>
          <button className="bg-coffee-medium text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-dark transition-all shadow-lg shadow-coffee-medium/20">
            Visit Us Today
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-md" alt="bakery" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-md" alt="bakery" referrerPolicy="no-referrer" />
          </div>
          <div className="pt-8 space-y-4">
            <img src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-md" alt="bakery" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-md" alt="bakery" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const BakeryGallery = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "Ceylon Baking", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600" },
          { title: "Artisan Pastry", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600" },
          { title: "Sweet Delights", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600" }
        ].map((item, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="relative h-80 rounded-[2.5rem] overflow-hidden mb-6 shadow-lg">
              <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-coffee-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-coffee-dark shadow-lg">
                  <ArrowRight size={24} />
                </div>
              </div>
            </div>
            <h3 className="text-xl font-serif font-bold text-coffee-dark text-center">{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BakeryPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="bg-coffee-paper"
  >
    <BakeryHero />
    <BakeryWhyChooseUs />
    <BakeryVisitUs />
    <BakeryGallery />
  </motion.div>
);

// --- Shop Page Components ---

const ShopHero = () => (
  <section className="bg-coffee-dark text-coffee-paper py-20 overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <span className="text-coffee-light uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Premium Collection</span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Shop Our Collection</h1>
        <p className="text-coffee-paper/60 max-w-2xl mx-auto text-lg leading-relaxed">
          Bring the coffee shop experience home with our curated selection of beans, equipment, and exclusive merchandise.
        </p>
      </motion.div>
    </div>
    <div className="absolute top-0 right-0 w-64 h-64 bg-coffee-light/10 blur-3xl rounded-full -mr-32 -mt-32" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-coffee-medium/10 blur-3xl rounded-full -ml-32 -mb-32" />
  </section>
);

const ProductCard = ({ title, category, price, rating, img, isNew, onBuyNow, isWishlisted, onToggleWishlist, onAddToCart }: { title: string, category: string, price: string, rating: number, img: string, isNew?: boolean, onBuyNow: any, isWishlisted: boolean, onToggleWishlist: (product: any) => void, onAddToCart: (product: any) => void }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-coffee-dark/5 group flex flex-col h-full"
  >
    <div className="relative h-72 overflow-hidden bg-coffee-cream/10">
      {isNew && (
        <span className="absolute top-4 left-4 z-10 bg-coffee-dark text-coffee-paper text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">New Arrival</span>
      )}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist({ title, category, price, rating, img });
        }}
        className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
      >
        <Heart size={18} className={isWishlisted ? "text-red-500 fill-red-500" : "text-coffee-dark"} />
      </button>
      <motion.img 
        layoutId={`product-img-${title}`}
        src={img} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        referrerPolicy="no-referrer" 
      />
      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
        <button 
          onClick={() => onAddToCart({ title, category, price, rating, img })}
          className="flex-1 bg-coffee-light text-coffee-dark py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1 hover:bg-coffee-medium transition-colors"
        >
          <ShoppingBag size={14} /> CART
        </button>
        <button 
          onClick={() => onBuyNow({ title, category, price, rating, img })}
          className="flex-1 bg-coffee-dark text-coffee-paper py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1 hover:bg-coffee-medium transition-colors"
        >
          <Plus size={14} /> BUY
        </button>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-1">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold text-coffee-medium/60 uppercase tracking-widest">{category}</span>
        <div className="flex items-center gap-1">
          <Star size={12} className="text-orange-400 fill-orange-400" />
          <span className="text-xs font-bold text-coffee-dark">{rating}</span>
        </div>
      </div>
      <h3 className="text-lg font-serif font-bold text-coffee-dark mb-4 flex-1">{title}</h3>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-xl font-bold text-coffee-dark">{price}</span>
        <button 
          onClick={() => onAddToCart({ title, category, price, rating, img })}
          className="p-2 border border-coffee-dark/10 rounded-lg hover:bg-coffee-dark hover:text-white transition-all"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  </motion.div>
);

const ShopPage = ({ onBuyNow, wishlist, onToggleWishlist, onAddToCart }: { onBuyNow: any, wishlist: string[], onToggleWishlist: (product: any) => void, onAddToCart: (product: any) => void, key?: string }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Coffee Beans', 'Brewing Gear', 'Merchandise', 'Gift Sets'];
  
  const products = [
    { title: "Ethiopian Yirgacheffe", category: "Coffee Beans", price: "₹850", rating: 4.9, img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400", isNew: true },
    { title: "V60 Ceramic Dripper", category: "Brewing Gear", price: "₹2,400", rating: 4.8, img: "https://images.unsplash.com/photo-1544787210-2827448636b2?auto=format&fit=crop&q=80&w=400" },
    { title: "Signature Coffee Mug", category: "Merchandise", price: "₹1,200", rating: 4.7, img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=400" },
    { title: "French Press Classic", category: "Brewing Gear", price: "₹1,850", rating: 4.9, img: "https://images.unsplash.com/photo-1544190855-9037fe127388?auto=format&fit=crop&q=80&w=400" },
    { title: "Colombian Dark Roast", category: "Coffee Beans", price: "₹780", rating: 4.8, img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=400" },
    { title: "Barista Starter Kit", category: "Gift Sets", price: "₹8,500", rating: 5.0, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400", isNew: true },
    { title: "Electric Burr Grinder", category: "Brewing Gear", price: "₹12,500", rating: 4.9, img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400" },
    { title: "Canvas Tote Bag", category: "Merchandise", price: "₹450", rating: 4.6, img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400" },
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-coffee-paper min-h-screen"
    >
      <ShopHero />
      
      <section className="py-12 border-b border-coffee-dark/5 sticky top-20 z-40 bg-coffee-paper/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-coffee-dark text-coffee-paper shadow-lg' : 'bg-white text-coffee-dark/60 border border-coffee-dark/5 hover:border-coffee-dark/20'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-coffee-dark/60 hover:text-coffee-dark transition-colors">
                <Filter size={16} /> Filter
              </button>
              <select className="bg-transparent text-xs font-bold uppercase tracking-widest text-coffee-dark/60 hover:text-coffee-dark transition-colors focus:outline-none cursor-pointer">
                <option>Sort By: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <ProductCard {...product} onBuyNow={onBuyNow} isWishlisted={wishlist.includes(product.title)} onToggleWishlist={onToggleWishlist} onAddToCart={onAddToCart} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-coffee-medium/60 italic">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-coffee-dark rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
            <div className="relative z-10 flex-1">
              <span className="text-coffee-light uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Limited Edition</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-coffee-paper mb-8">The Barista <br /> Masterclass Kit</h2>
              <p className="text-coffee-paper/60 mb-10 text-lg leading-relaxed max-w-md">
                Everything you need to brew like a pro. Includes our signature beans, a precision scale, and a manual grinder.
              </p>
              <button className="bg-coffee-paper text-coffee-dark px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-light transition-all shadow-xl">
                Shop Now - $149
              </button>
            </div>
            <div className="relative z-10 flex-1">
              <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700" alt="Masterclass kit" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-coffee-paper rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-coffee-paper rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- About Page Components ---

const AboutHero = () => (
  <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-coffee-dark">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1920" 
        className="w-full h-full object-cover opacity-40"
        alt="Coffee farm"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="relative z-10 text-center text-coffee-paper px-4">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-serif font-bold mb-6"
      >
        Our Story
      </motion.h1>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-24 h-1 bg-coffee-light mx-auto mb-6"
      />
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-lg md:text-xl text-coffee-paper/80 max-w-2xl mx-auto italic"
      >
        "From bean to cup, we believe in quality, sustainability, and the perfect brew."
      </motion.p>
    </div>
  </section>
);

const AboutSection = ({ title, subtitle, text, img, reverse = false }: { title: string, subtitle: string, text: string, img: string, reverse?: boolean }) => (
  <section className={`py-24 ${reverse ? 'bg-white' : 'bg-coffee-paper'}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        <div className={reverse ? 'lg:order-2' : ''}>
          <span className="text-coffee-light uppercase tracking-[0.3em] text-xs font-bold mb-4 block">{subtitle}</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-dark mb-8 leading-tight">{title}</h2>
          <p className="text-coffee-medium/80 text-lg leading-relaxed mb-8">
            {text}
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-coffee-cream flex items-center justify-center text-coffee-dark">
              <Star size={24} />
            </div>
            <span className="font-bold text-coffee-dark uppercase tracking-widest text-sm">Award Winning Roasts</span>
          </div>
        </div>
        <div className={`relative ${reverse ? 'lg:order-1' : ''}`}>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <img src={img} alt={title} className="w-full h-[500px] object-cover" referrerPolicy="no-referrer" />
          </motion.div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-coffee-cream/30 rounded-full -z-10 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-coffee-light/20 rounded-full -z-10 blur-3xl" />
        </div>
      </div>
    </div>
  </section>
);

const AboutStats = () => (
  <section className="py-20 bg-coffee-dark text-coffee-paper">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {[
          { label: "Years of Experience", value: "12+" },
          { label: "Coffee Varieties", value: "50+" },
          { label: "Happy Customers", value: "100k+" },
          { label: "Expert Baristas", value: "25+" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl md:text-6xl font-serif font-bold text-coffee-light mb-2">{stat.value}</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-coffee-paper/60 font-bold">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CartPage = ({ cart, onUpdateQuantity, onRemove, onCheckout, onNavigate }: { cart: CartItem[], onUpdateQuantity: (id: string, q: number) => void, onRemove: (id: string) => void, onCheckout: () => void, onNavigate: any, key?: string }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen flex flex-col items-center justify-center p-4 bg-coffee-paper"
      >
        <div className="w-24 h-24 bg-coffee-cream/20 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={48} className="text-coffee-light" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-coffee-dark mb-4">Your Cart is Empty</h2>
        <p className="text-coffee-dark/60 mb-8 text-center max-w-xs">Looks like you haven't added any coffee goodness yet.</p>
        <button 
          onClick={() => onNavigate('home')}
          className="bg-coffee-dark text-coffee-paper px-12 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-light hover:text-coffee-dark transition-all"
        >
          Start Shopping
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-coffee-paper pt-32 pb-40"
    >
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-serif font-bold text-coffee-dark mb-8">Shopping Cart</h1>
        
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-3xl border border-coffee-dark/5 flex gap-4 shadow-sm">
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-coffee-dark">{item.title}</h3>
                    <p className="text-xs text-coffee-light font-bold uppercase tracking-widest">{item.category}</p>
                    <p className="text-xs text-coffee-dark/40 mt-1">Size: {item.size}</p>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="text-coffee-dark/20 hover:text-red-500 transition-colors">
                    <X size={18} />
                  </button>
                </div>
                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center gap-3 bg-coffee-paper rounded-full px-3 py-1">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center text-coffee-dark hover:text-coffee-light"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center text-coffee-dark hover:text-coffee-light"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-coffee-dark/40 line-through">₹{item.price + 200}</p>
                    <p className="text-lg font-bold text-coffee-dark">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white p-6 rounded-3xl border border-coffee-dark/5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-coffee-dark/60">Subtotal</span>
            <span className="font-bold">₹{total}</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-coffee-dark/60">Delivery Charge</span>
            <span className="text-green-600 font-bold uppercase text-xs tracking-widest">Free</span>
          </div>
          <div className="h-px bg-coffee-dark/5 my-4" />
          <div className="flex justify-between items-center">
            <span className="text-xl font-serif font-bold">Total Amount</span>
            <span className="text-2xl font-bold text-coffee-dark">₹{total}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-coffee-dark/5 z-40">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-coffee-dark/40 uppercase tracking-widest font-bold">Total Payable</p>
            <p className="text-xl font-bold text-coffee-dark">₹{total}</p>
          </div>
          <button 
            onClick={onCheckout}
            className="bg-coffee-dark text-coffee-paper px-12 py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-coffee-light hover:text-coffee-dark transition-all shadow-lg shadow-coffee-dark/20"
          >
            Checkout
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const CheckoutPage = ({ cart, onOrderSuccess, onNavigate }: { cart: CartItem[], onOrderSuccess: (orderId: string) => void, onNavigate: any, key?: string }) => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = 150;
  const delivery = 0;
  const finalAmount = total - discount + delivery;

  const handlePlaceOrder = (app?: string) => {
    if (paymentMethod === 'upi') {
      // Standard UPI URI - Most compatible for mobile app pickers
      let upiUrl = `upi://pay?pa=shaikhzaka@ybl&pn=Zakariya%20Siddiqui&am=${finalAmount}&cu=INR&tn=Coffee%20Order%20Payment`;
      
      // App specific deep links for direct opening
      if (app === 'phonepe') upiUrl = `phonepe://pay?pa=shaikhzaka@ybl&pn=Zakariya%20Siddiqui&am=${finalAmount}&cu=INR&tn=Coffee%20Order%20Payment`;
      if (app === 'gpay') upiUrl = `tez://pay?pa=shaikhzaka@ybl&pn=Zakariya%20Siddiqui&am=${finalAmount}&cu=INR&tn=Coffee%20Order%20Payment`;
      if (app === 'paytm') upiUrl = `paytmmp://pay?pa=shaikhzaka@ybl&pn=Zakariya%20Siddiqui&am=${finalAmount}&cu=INR&tn=Coffee%20Order%20Payment`;

      // Using window.location.href is often more reliable for deep links than window.open
      window.location.href = upiUrl;
      
      // For demo purposes, we simulate order success after a short delay
      // In production, this would be handled by a payment callback/webhook
      setTimeout(() => onOrderSuccess(`ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`), 5000);
    } else {
      onOrderSuccess(`ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-coffee-paper pt-32 pb-40"
    >
      <div className="max-w-3xl mx-auto px-4">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-coffee-dark/5 -translate-y-1/2 z-0" />
          {[1, 2, 3].map((s) => (
            <div key={s} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${step >= s ? 'bg-coffee-dark text-coffee-paper scale-110' : 'bg-white text-coffee-dark border border-coffee-dark/10'}`}>
                {step > s ? <Check size={16} /> : s}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${step >= s ? 'text-coffee-dark' : 'text-coffee-dark/20'}`}>
                {s === 1 ? 'Address' : s === 2 ? 'Summary' : 'Payment'}
              </span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="bg-white p-6 rounded-3xl border border-coffee-dark/5 shadow-sm mb-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl font-serif font-bold">Delivery Address</h2>
                <button className="text-xs font-bold text-coffee-light uppercase tracking-widest">Change</button>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-coffee-paper flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-coffee-dark" />
                  </div>
                  <div>
                    <p className="font-bold text-coffee-dark">Zakariya Siddiqui</p>
                    <p className="text-sm text-coffee-dark/60">Arman Boys Hostel, Integral University, Lucknow</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-coffee-dark/5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-coffee-dark/40 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="Enter 10 digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-coffee-paper border border-coffee-dark/5 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-coffee-light"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="bg-white p-6 rounded-3xl border border-coffee-dark/5 shadow-sm mb-6">
              <h2 className="text-xl font-serif font-bold mb-6">Order Summary</h2>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center py-4 border-b border-coffee-dark/5 last:border-0">
                    <img src={item.img} alt={item.title} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-sm">{item.title}</h3>
                      <p className="text-xs text-coffee-dark/40">Qty: {item.quantity} • Size: {item.size}</p>
                    </div>
                    <p className="font-bold">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-coffee-dark/5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-coffee-dark/60">Price ({cart.length} items)</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-coffee-dark/60">Discount</span>
                  <span className="text-green-600">-₹{discount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-coffee-dark/60">Delivery Charges</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-coffee-dark/5">
                  <span>Total Amount</span>
                  <span>₹{finalAmount}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="bg-white p-6 rounded-3xl border border-coffee-dark/5 shadow-sm mb-6">
              <h2 className="text-xl font-serif font-bold mb-6">Payment Options</h2>
              <div className="space-y-4">
                {[
                  { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', icon: <Smartphone size={20} /> },
                  { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard size={20} /> },
                  { id: 'net', label: 'Net Banking', icon: <Globe size={20} /> },
                  { id: 'cod', label: 'Cash on Delivery', icon: <Truck size={20} /> },
                ].map((method) => (
                  <div key={method.id}>
                    <label 
                      className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-coffee-dark bg-coffee-paper/50' : 'border-coffee-dark/5 hover:border-coffee-dark/20'}`}
                    >
                      <input 
                        type="radio" 
                        name="payment" 
                        className="hidden" 
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                      />
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === method.id ? 'bg-coffee-dark text-coffee-paper' : 'bg-coffee-paper text-coffee-dark'}`}>
                        {method.icon}
                      </div>
                      <span className="font-bold text-sm flex-grow">{method.label}</span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-coffee-dark' : 'border-coffee-dark/20'}`}>
                        {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-coffee-dark" />}
                      </div>
                    </label>

                    {/* App specific buttons for UPI */}
                    {method.id === 'upi' && paymentMethod === 'upi' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="grid grid-cols-1 gap-3 mt-4 px-2"
                      >
                        <button 
                          onClick={() => handlePlaceOrder('gpay')}
                          className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:bg-coffee-cream transition-all border border-coffee-dark/10 group shadow-sm"
                        >
                          <div className="w-10 h-10 flex items-center justify-center bg-coffee-paper rounded-full">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Pay_Logo.svg/2560px-Google_Pay_Logo.svg.png" className="h-4 object-contain" alt="GPay" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-bold text-coffee-dark">Pay with Google Pay</p>
                            <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest">Fast & Secure</p>
                          </div>
                          <ChevronRight size={16} className="ml-auto text-coffee-dark/20 group-hover:text-coffee-dark transition-colors" />
                        </button>

                        <button 
                          onClick={() => handlePlaceOrder('phonepe')}
                          className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:bg-coffee-cream transition-all border border-coffee-dark/10 group shadow-sm"
                        >
                          <div className="w-10 h-10 flex items-center justify-center bg-coffee-paper rounded-full">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/1200px-PhonePe_Logo.svg.png" className="h-4 object-contain" alt="PhonePe" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-bold text-coffee-dark">Pay with PhonePe</p>
                            <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest">Direct App Payment</p>
                          </div>
                          <ChevronRight size={16} className="ml-auto text-coffee-dark/20 group-hover:text-coffee-dark transition-colors" />
                        </button>

                        <button 
                          onClick={() => handlePlaceOrder('paytm')}
                          className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:bg-coffee-cream transition-all border border-coffee-dark/10 group shadow-sm"
                        >
                          <div className="w-10 h-10 flex items-center justify-center bg-coffee-paper rounded-full">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/1200px-Paytm_Logo_%28standalone%29.svg.png" className="h-4 object-contain" alt="Paytm" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-bold text-coffee-dark">Pay with Paytm</p>
                            <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest">Wallet & UPI</p>
                          </div>
                          <ChevronRight size={16} className="ml-auto text-coffee-dark/20 group-hover:text-coffee-dark transition-colors" />
                        </button>

                        <button 
                          onClick={() => handlePlaceOrder()}
                          className="flex items-center gap-4 p-4 bg-coffee-dark text-coffee-paper rounded-2xl hover:bg-coffee-light hover:text-coffee-dark transition-all group shadow-md mt-2"
                        >
                          <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full">
                            <Smartphone size={20} />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-bold">Pay with Any Other UPI App</p>
                            <p className="text-[10px] opacity-60 uppercase tracking-widest">Open App Chooser</p>
                          </div>
                          <ChevronRight size={16} className="ml-auto opacity-40 group-hover:opacity-100 transition-opacity" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[10px] text-center text-coffee-dark/40 italic px-4">
              * UPI payments work best on mobile devices with payment apps installed.
            </p>
          </motion.div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-coffee-dark/5 z-40">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-coffee-dark/40 uppercase tracking-widest font-bold">Total Payable</p>
            <p className="text-xl font-bold text-coffee-dark">₹{finalAmount}</p>
          </div>
          <button 
            onClick={() => {
              if (step < 3) setStep(step + 1);
              else handlePlaceOrder();
            }}
            className="bg-coffee-dark text-coffee-paper px-12 py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-coffee-light hover:text-coffee-dark transition-all shadow-lg shadow-coffee-dark/20"
          >
            {step === 3 ? (paymentMethod === 'cod' ? 'Place Order' : 'Pay Now') : 'Continue'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const OrderSuccessPage = ({ orderId, onNavigate }: { orderId: string, onNavigate: any, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="min-h-screen flex flex-col items-center justify-center p-4 bg-coffee-paper"
  >
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8"
    >
      <Check size={48} className="text-green-600" />
    </motion.div>
    <h1 className="text-4xl font-serif font-bold text-coffee-dark mb-2">Order Placed!</h1>
    <p className="text-coffee-dark/60 mb-8">Your coffee is on its way.</p>
    
    <div className="bg-white p-8 rounded-[2.5rem] border border-coffee-dark/5 shadow-sm w-full max-w-md mb-12">
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-coffee-dark/40">Order ID</span>
        <span className="font-mono font-bold text-coffee-dark">{orderId}</span>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-coffee-dark/60">Status</span>
          <span className="text-sm font-bold text-coffee-light uppercase tracking-widest">Preparing</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-coffee-dark/60">Estimated Delivery</span>
          <span className="text-sm font-bold">25 - 35 mins</span>
        </div>
      </div>
    </div>

    <button 
      onClick={() => onNavigate('home')}
      className="bg-coffee-dark text-coffee-paper px-12 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-coffee-light hover:text-coffee-dark transition-all"
    >
      Continue Shopping
    </button>
  </motion.div>
);

const AboutPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="bg-coffee-paper"
  >
    <AboutHero />
    <AboutSection 
      subtitle="Our Heritage"
      title="A Passion for the Perfect Cup"
      text="Founded in 2012, our journey began with a simple mission: to source the highest quality beans from sustainable farms around the world. We believe that coffee is more than just a drink—it's an experience that brings people together."
      img="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800"
    />
    <AboutStats />
    <AboutSection 
      reverse
      subtitle="Our Process"
      title="Mastering the Art of Roasting"
      text="Every batch of our coffee is roasted in small quantities to ensure maximum flavor and freshness. Our master roasters use a combination of traditional techniques and modern technology to bring out the unique characteristics of each bean."
      img="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800"
    />
    
    {/* Values Section */}
    <section className="py-24 bg-coffee-cream/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-coffee-dark mb-4 uppercase tracking-widest">Our Core Values</h2>
          <div className="w-24 h-1 bg-coffee-medium mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Quality First", desc: "We never compromise on the quality of our beans or our brewing process." },
            { title: "Sustainability", desc: "We work directly with farmers to ensure fair wages and eco-friendly practices." },
            { title: "Community", desc: "Our shops are designed to be welcoming spaces for everyone in the neighborhood." }
          ].map((value, i) => (
            <div key={i} className="text-center p-8 bg-white rounded-[2.5rem] shadow-sm border border-coffee-dark/5">
              <div className="w-16 h-16 rounded-full bg-coffee-paper flex items-center justify-center text-coffee-dark mx-auto mb-6">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-coffee-dark mb-4">{value.title}</h3>
              <p className="text-coffee-medium/70 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </motion.div>
);

// --- Login Page Components ---

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[calc(100vh-80px)] bg-coffee-paper flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-coffee-cream/20 blur-3xl rounded-full -ml-32 -mt-32" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-coffee-light/10 blur-3xl rounded-full -mr-32 -mb-32" />
      
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[3rem] shadow-2xl border border-coffee-dark/5 relative z-10">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-coffee-dark rounded-full flex items-center justify-center mb-6 shadow-lg">
            <Coffee className="text-coffee-paper" size={32} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-coffee-dark">Welcome Back</h2>
          <p className="mt-2 text-sm text-coffee-medium/60">
            Please enter your details to sign in
          </p>
        </div>
        
        <form className="mt-8 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <label className="text-xs font-bold uppercase tracking-widest text-coffee-dark/60 ml-4 mb-2 block">Email Address</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-medium/40" size={18} />
                <input
                  type="email"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-coffee-paper/50 border border-coffee-dark/5 focus:outline-none focus:border-coffee-light transition-all text-coffee-dark"
                  placeholder="name@example.com"
                />
              </div>
            </div>
            
            <div className="relative">
              <label className="text-xs font-bold uppercase tracking-widest text-coffee-dark/60 ml-4 mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-medium/40" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-coffee-paper/50 border border-coffee-dark/5 focus:outline-none focus:border-coffee-light transition-all text-coffee-dark"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-coffee-medium/40 hover:text-coffee-dark transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-coffee-dark focus:ring-coffee-light border-coffee-dark/10 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-coffee-medium/60">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-bold text-coffee-dark hover:text-coffee-light transition-colors">
                Forgot password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-2xl text-coffee-paper bg-coffee-dark hover:bg-coffee-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-coffee-dark transition-all shadow-xl shadow-coffee-dark/10 uppercase tracking-widest"
            >
              Sign In
            </button>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-coffee-dark/5"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-coffee-medium/40 uppercase tracking-widest text-[10px] font-bold">Or continue with</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center py-3 px-4 border border-coffee-dark/5 rounded-2xl bg-white hover:bg-coffee-paper transition-all">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="h-5 w-5 mr-2" alt="Google" />
              <span className="text-xs font-bold text-coffee-dark uppercase tracking-widest">Google</span>
            </button>
            <button className="flex items-center justify-center py-3 px-4 border border-coffee-dark/5 rounded-2xl bg-white hover:bg-coffee-paper transition-all">
              <Facebook className="h-5 w-5 mr-2 text-blue-600 fill-blue-600" />
              <span className="text-xs font-bold text-coffee-dark uppercase tracking-widest">Facebook</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-coffee-medium/60">
          Don't have an account?{' '}
          <a href="#" className="font-bold text-coffee-dark hover:text-coffee-light transition-colors">
            Sign up for free
          </a>
        </p>
      </div>
      
      {/* Background Image Decoration */}
      <div className="hidden lg:block absolute right-0 top-0 h-full w-1/3 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" 
          className="h-full w-full object-cover"
          alt="Coffee background"
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
};

// --- Footer Component ---

const Footer = ({ onNavigate }: { onNavigate: any }) => (
  <footer className="bg-coffee-dark text-coffee-paper pt-24 pb-12 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-coffee-light/30 to-transparent" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-8">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-10 h-10 rounded-full bg-coffee-paper text-coffee-dark flex items-center justify-center">
              <Coffee size={20} />
            </div>
            <span className="font-serif text-2xl tracking-tighter font-bold uppercase">Coffee</span>
          </div>
          <p className="text-coffee-paper/50 text-sm leading-relaxed max-w-xs">
            Crafting the perfect coffee experience since 2012. Join our community of coffee lovers and discover the art of the perfect brew.
          </p>
          <div className="flex space-x-4">
            {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-coffee-light hover:text-coffee-dark hover:border-coffee-light transition-all duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-coffee-light">Quick Links</h4>
          <ul className="space-y-4 text-coffee-paper/60 text-sm">
            {['Home', 'Menu', 'Bakery', 'Shop', 'About'].map((item) => (
              <li key={item}>
                <button 
                  onClick={() => onNavigate(item.toLowerCase())}
                  className="hover:text-coffee-light transition-colors flex items-center group"
                >
                  <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-coffee-light">Our Services</h4>
          <ul className="space-y-4 text-coffee-paper/60 text-sm">
            <li><a href="#" className="hover:text-coffee-light transition-colors">Order Ahead</a></li>
            <li><a href="#" className="hover:text-coffee-light transition-colors">Coffee Subscription</a></li>
            <li><a href="#" className="hover:text-coffee-light transition-colors">Wholesale</a></li>
            <li><a href="#" className="hover:text-coffee-light transition-colors">Events & Catering</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-8 uppercase tracking-[0.3em] text-coffee-light">Newsletter</h4>
          <p className="text-coffee-paper/50 text-sm mb-6">Subscribe to get special offers and coffee tips.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-coffee-light transition-colors"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-coffee-light text-coffee-dark px-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-coffee-paper transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-coffee-paper/30">
          © 2026 Coffee Shop Experience. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderId, setOrderId] = useState<string | null>(null);

  const toggleWishlist = (product: any) => {
    const title = typeof product === 'string' ? product : product.title;
    setWishlist(prev => {
      const exists = prev.find(item => item.title === title);
      if (exists) {
        return prev.filter(item => item.title !== title);
      } else {
        return [...prev, typeof product === 'string' ? { title: product } : product];
      }
    });
  };

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.title === product.title);
      if (existing) {
        return prev.map(item => item.title === product.title ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { 
        id: Math.random().toString(36).substr(2, 9),
        title: product.title,
        category: product.category,
        price: parseInt(product.price.replace('₹', '').replace(',', '')),
        img: product.img,
        quantity: 1,
        size: 'Medium'
      }];
    });
    // Optional: show toast or navigate to cart
  };

  const updateQuantity = (id: string, q: number) => {
    if (q < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleOrderSuccess = (id: string) => {
    setOrderId(id);
    setCart([]);
    setCurrentPage('success');
  };

  const wishlistTitles = wishlist.map(item => item.title);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen selection:bg-coffee-light selection:text-coffee-dark bg-coffee-paper">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        wishlistCount={wishlist.length} 
        onWishlistClick={() => setIsWishlistOpen(true)}
        cartCount={cart.length}
      />
      
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <LandingPage key="home" onNavigate={setCurrentPage} onBuyNow={setSelectedProduct} wishlist={wishlistTitles} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />
        ) : currentPage === 'menu' ? (
          <MenuPage key="menu" onNavigate={setCurrentPage} onBuyNow={setSelectedProduct} wishlist={wishlistTitles} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />
        ) : currentPage === 'bakery' ? (
          <BakeryPage key="bakery" />
        ) : currentPage === 'shop' ? (
          <ShopPage key="shop" onBuyNow={setSelectedProduct} wishlist={wishlistTitles} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />
        ) : currentPage === 'about' ? (
          <AboutPage key="about" />
        ) : currentPage === 'cart' ? (
          <CartPage key="cart" cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} onCheckout={() => setCurrentPage('checkout')} onNavigate={setCurrentPage} />
        ) : currentPage === 'checkout' ? (
          <CheckoutPage key="checkout" cart={cart} onOrderSuccess={handleOrderSuccess} onNavigate={setCurrentPage} />
        ) : currentPage === 'success' ? (
          <OrderSuccessPage key="success" orderId={orderId || ''} onNavigate={setCurrentPage} />
        ) : (
          <LoginPage key="login" />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </AnimatePresence>

      <WishlistDrawer 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
        wishlist={wishlist}
        onToggleWishlist={toggleWishlist}
        onBuyNow={setSelectedProduct}
      />

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
