import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronRight, Settings2, MoreHorizontal, Check, Plus, Minus, UserCircle } from 'lucide-react';

// Сиздин активдериңиз
import x1 from '../../assets/x1.png'; import x2 from '../../assets/x2.png'; import x3 from '../../assets/x3.png'; import x4 from '../../assets/x4.png';
import v1 from '../../assets/v1.png'; import v2 from '../../assets/v2.png'; import v3 from '../../assets/v3.png'; import v4 from '../../assets/v4.png';

function Onelife() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [selectedColor, setSelectedColor] = useState('#4F4631');
  const [activeTab, setActiveTab] = useState('Rating & Reviews');
  const [mainImage, setMainImage] = useState(x1);

  // --- REVIEW STATE ---
  const [reviews, setReviews] = useState([
    { name: "Samantha D.", date: "August 14, 2023", text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable." },
    { name: "Alex M.", date: "August 15, 2023", text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch." },
  ]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", text: "" });

  const colors = [
    { id: 1, hex: '#4F4631', name: "Olive" },
    { id: 2, hex: '#314F4A', name: "Forest" },
    { id: 3, hex: '#31344F', name: "Navy" },
  ];

  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

  const relatedProducts = [
    { id: 1, name: "Polo with Contrast Trims", price: 212, oldPrice: 242, discount: "-20%", rating: 4.0, img: v1 },
    { id: 2, name: "Gradient Graphic T-shirt", price: 145, rating: 3.5, img: v2 },
    { id: 3, name: "Polo with Tipping Details", price: 180, rating: 4.5, img: v3 },
    { id: 4, name: "Black Striped T-shirt", price: 120, oldPrice: 150, discount: "-30%", rating: 5.0, img: v4 },
  ];

  // Отзыв кошуу функциясы
  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;
    const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    setReviews([{ ...newReview, date }, ...reviews]);
    setNewReview({ name: "", text: "" });
    setShowReviewForm(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-[1440px] mx-auto px-4 md:px-12 py-6 md:py-10 font-sans">
      
      {/* --- BREADCRUMBS --- */}
      <nav className="flex items-center gap-2 text-gray-500 text-xs md:text-sm mb-8">
        <span className="cursor-pointer hover:text-black">Home</span> <ChevronRight size={14} />
        <span className="cursor-pointer hover:text-black">Shop</span> <ChevronRight size={14} />
        <span className="text-black font-medium">T-shirts</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">
        {/* --- IMAGE GALLERY --- */}
        <div className="flex flex-col-reverse md:flex-row gap-4 lg:w-[55%]">
          <div className="flex md:flex-col gap-3 md:gap-4 overflow-x-auto no-scrollbar">
            {[x1, x2, x3, x4].map((img, index) => (
              <motion.div 
                key={index} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setMainImage(img)}
                className={`flex-shrink-0 w-24 h-24 md:w-[150px] md:h-[150px] bg-[#F0EEED] rounded-[20px] overflow-hidden border-2 cursor-pointer transition-all ${mainImage === img ? 'border-black' : 'border-transparent'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="thumb" />
              </motion.div>
            ))}
          </div>
          <div className="flex-1 bg-[#F0EEED] rounded-[20px] md:rounded-[40px] overflow-hidden aspect-square">
            <AnimatePresence mode="wait">
              <motion.img 
                key={mainImage} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
                src={mainImage} className="w-full h-full object-cover" alt="Main" 
              />
            </AnimatePresence>
          </div>
        </div>

        {/* --- PRODUCT INFO --- */}
        <div className="lg:w-[45%] flex flex-col gap-6">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic">ONE LIFE GRAPHIC T-SHIRT</h1>
          
          <div className="flex items-center gap-3">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} />)}
            </div>
            <span className="text-sm font-bold">4.5/5</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold">$260</span>
            <span className="text-2xl text-gray-300 line-through font-bold">$300</span>
            <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-xs font-black">-40%</span>
          </div>

          {/* Түс тандоо */}
          <div className="py-4 border-t">
            <h4 className="text-gray-500 mb-3 text-sm font-bold uppercase tracking-widest">Select Color</h4>
            <div className="flex gap-3">
              {colors.map((c) => (
                <button 
                  key={c.id} onClick={() => setSelectedColor(c.hex)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${selectedColor === c.hex ? 'ring-2 ring-black ring-offset-2' : ''}`}
                  style={{ backgroundColor: c.hex }}
                >
                  {selectedColor === c.hex && <Check size={18} className="text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Размер тандоо */}
          <div className="py-4 border-t">
            <h4 className="text-gray-500 mb-3 text-sm font-bold uppercase tracking-widest">Choose Size</h4>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button 
                  key={s} onClick={() => setSelectedSize(s)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${selectedSize === s ? 'bg-black text-white' : 'bg-[#F0F0F0] text-gray-600 hover:bg-black hover:text-white'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Корзинага кошуу */}
          <div className="flex gap-4 pt-4 border-t">
            <div className="flex items-center bg-[#F0F0F0] rounded-full px-6 py-4 gap-8">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:scale-125 transition"><Minus size={20}/></button>
              <span className="font-black text-lg w-4 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="hover:scale-125 transition"><Plus size={20}/></button>
            </div>
            <button className="flex-1 bg-black text-white rounded-full font-black uppercase tracking-widest hover:bg-zinc-800 transition active:scale-95 shadow-lg">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* --- REVIEWS SECTION --- */}
      <div className="mt-20">
        <div className="flex border-b border-gray-200 mb-8">
          {['Product Details', 'Rating & Reviews', 'FAQs'].map((tab) => (
            <button 
              key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-black' : 'text-gray-400'}`}
            >
              {tab}
              {activeTab === tab && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-1 bg-black" />}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl md:text-2xl font-black">All Reviews ({reviews.length})</h3>
          <div className="flex gap-3">
            <button onClick={() => setShowReviewForm(!showReviewForm)} className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-zinc-800 transition">
              Write a Review
            </button>
          </div>
        </div>

        {/* Отзыв жазуу формасы */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.form 
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              onSubmit={handleAddReview} className="mb-10 bg-zinc-50 p-6 rounded-[20px] overflow-hidden"
            >
              <div className="flex flex-col gap-4">
                <input 
                  type="text" placeholder="Your Name" value={newReview.name}
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  className="p-4 rounded-xl border-none ring-1 ring-zinc-200 focus:ring-2 focus:ring-black outline-none"
                />
                <textarea 
                  placeholder="Share your experience..." rows="3" value={newReview.text}
                  onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                  className="p-4 rounded-xl border-none ring-1 ring-zinc-200 focus:ring-2 focus:ring-black outline-none"
                />
                <button type="submit" className="bg-black text-white py-4 rounded-xl font-bold uppercase">Submit Review</button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((review, i) => (
            <div key={i} className="border border-zinc-200 rounded-[30px] p-6 md:p-8 hover:border-black transition-all">
              <div className="flex text-yellow-400 mb-4">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-black text-lg">{review.name}</span>
                <Check size={14} className="bg-green-500 text-white rounded-full p-0.5" />
              </div>
              <p className="text-zinc-500 mb-6 italic">"{review.text}"</p>
              <p className="text-zinc-400 text-sm font-bold">Posted on {review.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- RELATED PRODUCTS --- */}
      <div className="mt-32">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12 uppercase italic">You Might Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {relatedProducts.map((p) => (
            <motion.div 
              key={p.id} whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="bg-[#F0EEED] rounded-[30px] aspect-square overflow-hidden mb-4 relative">
                <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt={p.name} />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition" />
              </div>
              <h3 className="font-black text-sm md:text-lg mb-1 truncate uppercase">{p.name}</h3>
              <div className="flex items-center gap-2 mb-2">
                <Star size={14} className="text-yellow-400" fill="currentColor" />
                <span className="text-xs font-bold">{p.rating}/5</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black">${p.price}</span>
                {p.oldPrice && <span className="text-gray-300 line-through text-sm font-bold">${p.oldPrice}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Onelife;