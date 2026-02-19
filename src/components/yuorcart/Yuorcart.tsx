import { Trash2, Minus, Plus, ArrowRight, Tag } from 'lucide-react' // Иконкалар үчүн

import p1 from '../../assets/p1.png'
import p2 from '../../assets/p2.png'
import p3 from '../../assets/p3.png'

function Yuorcart() {
  const cartItems = [
    {
      id: 1,
      name: "Gradient Graphic T-shirt",
      size: "Large",
      color: "White",
      price: 145,
      img: p1
    },
    {
      id: 2,
      name: "Checkered Shirt",
      size: "Medium",
      color: "Red",
      price: 180,
      img: p2
    },
    {
      id: 3,
      name: "Skinny Fit Jeans",
      size: "Large",
      color: "Blue",
      price: 240,
      img: p3
    }
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-10 font-sans">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-gray-500 text-sm mb-6">
        <span>Home</span> <span>{'>'}</span> <span className="text-black">Cart</span>
      </nav>

      <h1 className="text-4xl font-extrabold mb-8 uppercase italic">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-5">
        
        {/* 1. Cart Items List */}
        <div className="flex-1 border border-gray-200 rounded-[20px] p-4 md:p-6 space-y-6">
          {cartItems.map((item, index) => (
            <div key={item.id} className={`flex gap-4 pb-6 ${index !== cartItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className="w-[100px] h-[100px] md:w-[124px] md:h-[124px] bg-[#F0EEED] rounded-[10px] flex items-center justify-center overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-contain" />
              </div>
              
              <div className="flex flex-col justify-between flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg md:text-xl line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-gray-600">Size: <span className="text-gray-400">{item.size}</span></p>
                    <p className="text-sm text-gray-600">Color: <span className="text-gray-400">{item.color}</span></p>
                  </div>
                  <button className="text-red-500 hover:scale-110 transition">
                    <Trash2 size={20} fill="currentColor" />
                  </button>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <span className="text-xl md:text-2xl font-bold">${item.price}</span>
                  <div className="flex items-center gap-4 bg-[#F0F0F0] px-4 py-2 rounded-full">
                    <button className="hover:text-black text-gray-500"><Minus size={18} /></button>
                    <span className="font-medium text-sm">1</span>
                    <button className="hover:text-black text-gray-500"><Plus size={18} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Order Summary */}
        <div className="w-full lg:w-[500px] h-fit border border-gray-200 rounded-[20px] p-6">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-gray-500 text-lg">
              <span>Subtotal</span>
              <span className="text-black font-bold">$565</span>
            </div>
            <div className="flex justify-between text-gray-500 text-lg">
              <span>Discount (-20%)</span>
              <span className="text-red-500 font-bold">-$113</span>
            </div>
            <div className="flex justify-between text-gray-500 text-lg pb-4 border-b border-gray-100">
              <span>Delivery Fee</span>
              <span className="text-black font-bold">$15</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-2">
              <span>Total</span>
              <span>$467</span>
            </div>
          </div>

          {/* Promo Code Input */}
          <div className="flex gap-3 mb-6">
            <div className="flex-1 flex items-center gap-3 bg-[#F0F0F0] px-4 py-3 rounded-full">
              <Tag className="text-gray-400 rotate-90" size={20} />
              <input 
                type="text" 
                placeholder="Add promo code" 
                className="bg-transparent outline-none w-full text-sm"
              />
            </div>
            <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">
              Apply
            </button>
          </div>

          <button className="w-full bg-black text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition active:scale-[0.98]">
            Go to Checkout <ArrowRight size={20} />
          </button>
        </div>

      </div>
    </div>
  )
}

export default Yuorcart