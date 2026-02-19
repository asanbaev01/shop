import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShoppingBag, Heart, X, Trash2, Search, CheckCircle, 
  CreditCard, Eye, Plus, Minus, ArrowRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Сиздин импорттор
import v1 from '../../assets/v1.jpg'; import v2 from '../../assets/v2.jpg'; import v3 from '../../assets/v3.jpg'; import v4 from '../../assets/v4.jpg';
import za1 from '../../assets/za1.jpg'; import za2 from '../../assets/za2.jpg'; import za3 from '../../assets/za3.jpg'; import za4 from '../../assets/za4.jpg';
import gu1 from '../../assets/gu1.jpg'; import gu2 from '../../assets/gu2.jpg'; import gu3 from '../../assets/gu3.jpg'; import gu4 from '../../assets/gu4.jpg';
import pr1 from '../../assets/pr1.jpg'; import pr2 from '../../assets/pr2.jpg'; import pr3 from '../../assets/pr3.jpg'; import pr4 from '../../assets/pr4.jpg';
import ck1 from '../../assets/ck1.jpg'; import ck2 from '../../assets/ck2.jpg'; import ck3 from '../../assets/ck3.jpg'; import ck4 from '../../assets/ck4.jpg';

export function Brand() {
  // --- STATES ---
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('luxe_cart') || '[]'));
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('luxe_wishlist') || '[]'));
  const [searchTerm, setSearchTerm] = useState("");
  const [activeModal, setActiveModal] = useState(null); // 'cart', 'wishlist', 'checkout', 'product'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [activeBrand, setActiveBrand] = useState("All");
  const [customerInfo, setCustomerInfo] = useState({ name: "", phone: "", address: "" });

  const TELEGRAM_TOKEN = "8328648177:AAFZvhieIniqfRbarcORmQr9J2nThiE_DPs"; 
  const TELEGRAM_CHAT_ID = "1575793870"; 

  // --- PERSISTENCE ---
  useEffect(() => localStorage.setItem('luxe_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('luxe_wishlist', JSON.stringify(favorites)), [favorites]);

  // --- DATA ---
  const brandsInfo = [
    { name: "VERSACE", font: "font-serif", images: [v1, v2, v3, v4] },
    { name: "ZARA", font: "font-sans", images: [za1, za2, za3, za4] },
    { name: "GUCCI", font: "font-serif", images: [gu1, gu2, gu3, gu4] },
    { name: "PRADA", font: "font-serif", images: [pr1, pr2, pr3, pr4] },
    { name: "Calvin Klein", font: "font-sans", images: [ck1, ck2, ck3, ck4] }
  ];

  const allProducts = useMemo(() => {
    const p = [];
    brandsInfo.forEach((brand) => {
      brand.images.forEach((img, iIndex) => {
        p.push({
          id: `${brand.name}-${iIndex}`,
          name: `${brand.name} Premium Collection`,
          brand: brand.name,
          price: Math.floor(Math.random() * 800) + 200,
          image: img,
          description: "Exclusive luxury piece crafted with the finest materials for a sophisticated lifestyle."
        });
      });
    });
    return p;
  }, []);

  const filteredProducts = allProducts.filter(p => 
    (activeBrand === "All" || p.brand === activeBrand) &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const total = cart.reduce((sum, i) => sum + (i.price * (i.quantity || 1)), 0);

  // --- ACTIONS ---
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setActiveModal('cart');
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) } : item
    ));
  };

  const toggleFavorite = (p) => {
    setFavorites(prev => prev.find(f => f.id === p.id) ? prev.filter(f => f.id !== p.id) : [...prev, p]);
  };

  const handleCheckout = async () => {
    if (!customerInfo.name || !customerInfo.phone) return alert("Сураныч, маалыматты толтуруңуз!");
    const date = new Date().toLocaleString();
    let message = `🚀 *ЖАҢЫ ЗАКАЗ!*\n\n👤 *Кардар:* ${customerInfo.name}\n📞 *Тел:* ${customerInfo.phone}\n📍 *Дарек:* ${customerInfo.address}\n\n🛍️ *Товарлар:*\n`;
    cart.forEach((item, index) => { message += `${index + 1}. ${item.name} (x${item.quantity}) - *$${item.price * item.quantity}*\n`; });
    message += `\n💰 *Жалпы сумма: $${total}*`;

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, parse_mode: 'Markdown' })
      });
      if (res.ok) { setOrderSuccess(true); setCart([]); }
    } catch (e) { console.error(e); }
  };

  return (
    <div className="bg-white min-h-screen text-zinc-900 font-sans selection:bg-black selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-[60] border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
          <h1 className="text-2xl font-black italic tracking-tighter cursor-pointer" onClick={() => setActiveBrand("All")}>
            LUXE<span className="text-blue-600">.</span>GLOBAL
          </h1>
          
          <div className="hidden md:flex relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" placeholder="Search brands..." 
              className="w-full bg-gray-100 rounded-2xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-5 items-center">
            <button onClick={() => setActiveModal('wishlist')} className="relative group">
              <Heart size={24} className={favorites.length > 0 ? "fill-red-500 text-red-500" : "group-hover:scale-110 transition-transform"} />
              {favorites.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">{favorites.length}</span>}
            </button>
            <button onClick={() => setActiveModal('cart')} className="relative group">
              <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
              {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* --- BRAND SCROLLER --- */}
      <div className="mt-20 py-8 bg-zinc-900 overflow-hidden">
        <div className="flex justify-center gap-8 md:gap-16 px-6 overflow-x-auto no-scrollbar">
          {["All", ...brandsInfo.map(b => b.name)].map((bName) => (
            <button 
              key={bName}
              onClick={() => setActiveBrand(bName)}
              className={`text-xl md:text-3xl font-bold tracking-widest uppercase transition-all whitespace-nowrap
                ${activeBrand === bName ? 'text-white scale-110' : 'text-zinc-600 hover:text-zinc-400'}`}
            >
              {bName}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div 
                layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                key={p.id} className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100 rounded-[2rem] shadow-sm">
                  <img src={p.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                  
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button onClick={() => toggleFavorite(p)} className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-white transition-all">
                      <Heart size={18} className={favorites.find(f => f.id === p.id) ? "fill-red-500 text-red-500" : "text-zinc-400"} />
                    </button>
                    <button onClick={() => { setSelectedProduct(p); setActiveModal('product'); }} className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-white transition-all md:opacity-0 group-hover:opacity-100">
                      <Eye size={18} />
                    </button>
                  </div>

                  <button 
                    onClick={() => addToCart(p)}
                    className="absolute bottom-6 left-6 right-6 bg-black text-white py-4 rounded-2xl font-bold text-xs uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-2xl"
                  >
                    Add to Bag
                  </button>
                </div>
                
                <div className="mt-5 flex justify-between items-start px-2">
                  <div>
                    <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-1">{p.brand}</p>
                    <h3 className="text-sm font-bold text-zinc-800 line-clamp-1">{p.name}</h3>
                  </div>
                  <span className="font-black text-lg">${p.price}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* --- SIDEBARS (Cart/Wishlist) --- */}
      <AnimatePresence>
        {(activeModal === 'cart' || activeModal === 'wishlist') && (
          <div className="fixed inset-0 z-[100]">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setActiveModal(null)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25 }} className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
              <div className="p-8 border-b flex justify-between items-center bg-zinc-50">
                <h2 className="text-2xl font-black uppercase">{activeModal}</h2>
                <button onClick={() => setActiveModal(null)} className="p-2 border rounded-full hover:bg-white transition-all"><X size={20} /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {(activeModal === 'cart' ? cart : favorites).length === 0 ? (
                  <p className="text-center text-gray-400 mt-20 italic font-medium">Your {activeModal} is empty.</p>
                ) : (
                  (activeModal === 'cart' ? cart : favorites).map((item) => (
                    <motion.div layout key={item.id} className="flex gap-4 border-b pb-6">
                      <img src={item.image} className="w-24 h-32 object-cover rounded-2xl bg-zinc-100" alt="" />
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h4 className="font-bold text-sm">{item.name}</h4>
                          <p className="text-blue-600 text-[10px] font-black uppercase">{item.brand}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          {activeModal === 'cart' ? (
                            <div className="flex items-center gap-3 bg-zinc-100 rounded-lg p-1">
                              <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded-md"><Minus size={14}/></button>
                              <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded-md"><Plus size={14}/></button>
                            </div>
                          ) : <button onClick={() => addToCart(item)} className="text-xs font-bold underline">Add to Cart</button>}
                          <div className="text-right">
                            <p className="font-black text-lg">${item.price * (item.quantity || 1)}</p>
                            <button onClick={() => activeModal === 'cart' ? setCart(cart.filter(i => i.id !== item.id)) : toggleFavorite(item)} className="text-red-500 text-[10px] font-bold uppercase">Remove</button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {activeModal === 'cart' && cart.length > 0 && (
                <div className="p-8 bg-zinc-50 border-t space-y-4">
                  <div className="flex justify-between text-2xl font-black"><span>Total</span><span>${total}</span></div>
                  <button onClick={() => setActiveModal('checkout')} className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all">Checkout <ArrowRight size={20}/></button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- QUICK VIEW PRODUCT --- */}
      <AnimatePresence>
        {activeModal === 'product' && selectedProduct && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setActiveModal(null)} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
              <button onClick={() => setActiveModal(null)} className="absolute top-6 right-6 z-10 p-2 bg-white/50 backdrop-blur rounded-full"><X size={20}/></button>
              <div className="md:w-1/2 h-80 md:h-auto"><img src={selectedProduct.image} className="w-full h-full object-cover" alt="" /></div>
              <div className="md:w-1/2 p-10 space-y-6">
                <div>
                  <p className="text-blue-600 font-black tracking-widest text-xs mb-2 uppercase">{selectedProduct.brand}</p>
                  <h2 className="text-3xl font-black leading-tight mb-4">{selectedProduct.name}</h2>
                  <p className="text-4xl font-black text-zinc-900">${selectedProduct.price}</p>
                </div>
                <p className="text-zinc-500 leading-relaxed">{selectedProduct.description}</p>
                <div className="pt-6 space-y-4">
                  <button onClick={() => addToCart(selectedProduct)} className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase shadow-xl active:scale-95 transition-all">Add to Shopping Bag</button>
                  <button onClick={() => toggleFavorite(selectedProduct)} className="w-full border-2 py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-50 transition-all">
                    <Heart size={20} className={favorites.find(f => f.id === selectedProduct.id) ? "fill-red-500 text-red-500" : ""} />
                    Add to Wishlist
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- CHECKOUT --- */}
      <AnimatePresence>
        {activeModal === 'checkout' && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setActiveModal(null)} />
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative bg-white w-full max-w-lg p-10 rounded-[3rem] shadow-2xl text-center">
              {!orderSuccess ? (
                <div className="space-y-6 text-left">
                  <h2 className="text-3xl font-black uppercase mb-6 flex items-center gap-3"><CreditCard className="text-blue-600" /> Checkout</h2>
                  <div className="space-y-4 font-bold text-sm">
                    <input onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})} type="text" placeholder="Full Name" className="w-full bg-zinc-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-600" />
                    <input onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})} type="text" placeholder="Phone Number" className="w-full bg-zinc-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-600" />
                    <input onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})} type="text" placeholder="Shipping Address" className="w-full bg-zinc-100 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-600" />
                  </div>
                  <div className="flex justify-between py-6 text-3xl font-black border-t mt-6 italic"><span>Total:</span><span>${total}</span></div>
                  <button onClick={handleCheckout} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-200 active:scale-95 transition-all">Complete Order</button>
                </div>
              ) : (
                <div className="py-10 space-y-8">
                  <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto"><CheckCircle size={50} className="text-green-500" /></div>
                  <h2 className="text-4xl font-black uppercase">Order Placed!</h2>
                  <p className="text-zinc-500 font-medium leading-relaxed">Thank you for your order. Our team will contact you soon for confirmation.</p>
                  <button onClick={() => { setActiveModal(null); setOrderSuccess(false); }} className="w-full bg-black text-white py-5 rounded-2xl uppercase font-black">Return to Store</button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}