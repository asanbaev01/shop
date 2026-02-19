import React from 'react'

// Сүрөттөрдү импорттоо
import f1 from '../../assets/f1.png'
import f2 from '../../assets/f2.png'
import f3 from '../../assets/f3.png'
import f4 from '../../assets/f4.png'
import f5 from '../../assets/f5.png'
import f6 from '../../assets/f6.png'
import f7 from '../../assets/f7.png'
import f8 from '../../assets/f8.png'
import f9 from '../../assets/f9.png'

function Causal() {
  const products = [
    { id: 1, name: "Gradient Graphic T-shirt", price: 145, rating: 3.5, img: f1 },
    { id: 2, name: "Polo with Tipping Details", price: 180, rating: 4.5, img: f2 },
    { id: 3, name: "Black Striped T-shirt", price: 120, oldPrice: 150, discount: "-30%", rating: 5.0, img: f3 },
    { id: 4, name: "Skinny Fit Jeans", price: 240, oldPrice: 260, discount: "-20%", rating: 3.5, img: f4 },
    { id: 5, name: "Checkered Shirt", price: 180, rating: 4.5, img: f5 },
    { id: 6, name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, discount: "-30%", rating: 4.5, img: f6 },
    { id: 7, name: "Vertical Striped Shirt", price: 212, oldPrice: 232, discount: "-20%", rating: 5.0, img: f7 },
    { id: 8, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, img: f8 },
    { id: 9, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, img: f9 }
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-10 font-sans">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-gray-500 text-sm mb-8">
        <span>Home</span> <span>{'>'}</span> <span className="text-black font-medium">Casual</span>
      </nav>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <div className="hidden lg:flex flex-col w-[295px] border border-gray-200 rounded-[20px] p-6 h-fit">
          <div className="flex justify-between items-center pb-6 border-b border-gray-100 mb-6">
            <h3 className="text-xl font-bold">Filters</h3>
            <span className="text-gray-400 cursor-pointer text-xl">⚙️</span>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4 pb-6 border-b border-gray-100 mb-6 text-gray-500 font-medium">
            {['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'].map(item => (
              <div key={item} className="flex justify-between items-center cursor-pointer hover:text-black group transition">
                {item} <span className="text-gray-400 group-hover:text-black">{'>'}</span>
              </div>
            ))}
          </div>

          {/* Price Range */}
          <div className="pb-6 border-b border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Price</h3>
              <span className="rotate-90 text-xs">{'<'}</span>
            </div>
            <div className="relative h-1.5 bg-gray-100 rounded-full mb-4">
              <div className="absolute left-[20%] right-[30%] h-full bg-black rounded-full"></div>
              <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-5 h-5 bg-black rounded-full border-2 border-white shadow-md cursor-pointer"></div>
              <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-5 h-5 bg-black rounded-full border-2 border-white shadow-md cursor-pointer"></div>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>$50</span><span>$200</span>
            </div>
          </div>

          <div className="pb-6 border-b border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Colors</h3>
              <span className="rotate-90 text-xs">{'<'}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                'bg-[#00C12B]', 'bg-[#F50606]', 'bg-[#F5DD06]', 'bg-[#F57906]', 'bg-[#06BDFF]',
                'bg-[#063AFF]', 'bg-[#7D06F5]', 'bg-[#F506A4]', 'bg-white', 'bg-black'
              ].map((color, i) => (
                <div key={i} className={`w-9 h-9 rounded-full ${color} border border-gray-200 cursor-pointer flex items-center justify-center`}>
                  {color === 'bg-[#063AFF]' && <span className="text-white text-xs">✓</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="pb-6 border-b border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Size</h3>
              <span className="rotate-90 text-xs">{'<'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'].map(size => (
                <button key={size} className={`px-4 py-2 rounded-full text-sm font-medium transition ${size === 'Large' ? 'bg-black text-white' : 'bg-[#F0F0F0] text-gray-500 hover:bg-black hover:text-white'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pb-6 border-b border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Dress Style</h3>
              <span className="rotate-90 text-xs">{'<'}</span>
            </div>
            <div className="flex flex-col gap-4 text-gray-500 font-medium">
              {['Casual', 'Formal', 'Party', 'Gym'].map(style => (
                <div key={style} className="flex justify-between items-center cursor-pointer hover:text-black transition group">
                  {style} <span className="text-gray-400 group-hover:text-black">{'>'}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition active:scale-95">
            Apply Filter
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold">Casual</h2>
            <p className="text-gray-500 text-sm hidden md:block">
              Showing 1-10 of 100 Products Sort by: <span className="text-black font-medium cursor-pointer">Most Popular ▼</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="bg-[#F0EEED] rounded-[20px] aspect-square flex items-center justify-center overflow-hidden mb-4">
                  <img src={product.img} alt={product.name} className="w-[85%] h-[85%] object-contain group-hover:scale-105 transition duration-300" />
                </div>
                <h3 className="font-bold text-base mb-1 uppercase line-clamp-1">{product.name}</h3>
                <div className="flex items-center gap-2 mb-2 text-yellow-400 text-sm">
                  {"★".repeat(Math.floor(product.rating))} <span className="text-gray-400 ml-1 text-black font-normal">{product.rating}/5</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold">${product.price}</span>
                  {product.oldPrice && <span className="text-xl font-bold text-gray-300 line-through">${product.oldPrice}</span>}
                  {product.discount && <span className="bg-red-100 text-red-500 text-[10px] px-3 py-1 rounded-full font-medium">{product.discount}</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-100">
            <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 font-medium transition text-sm">← Previous</button>
            <div className="flex gap-1">
              {[1, 2, 3, '...', 8, 9, 10].map((n, i) => (
                <button key={i} className={`w-10 h-10 rounded-lg text-sm font-medium ${n === 1 ? 'bg-gray-100 text-black' : 'text-gray-500 hover:bg-gray-50'}`}>{n}</button>
              ))}
            </div>
            <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 font-medium transition text-sm">Next →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Causal