import React from 'react';
import s1 from '../../assets/s1.png'
import s2 from '../../assets/s2.png'
import s3 from '../../assets/s3.png'
import s4 from '../../assets/s4.png'


const products = [
  { id: 1, name: "T-shirt with Tape Details", price: 120, rating: 4.5, img: s1 },
  { id: 2, name: "Skinny Fit Jeans", price: 240, oldPrice: 260, discount: "-20%", rating: 3.5, img: s2 },
  { id: 3, name: "Checkered Shirt", price: 180, rating: 4.5, img: s3 },
  { id: 4, name: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, discount: "-30%", rating: 4.5, img: s4 },
];

const Arrivals: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 py-16 border-b border-gray-100">
      <h2 className="text-4xl md:text-5xl font-[900] text-center mb-12 uppercase tracking-tighter">
        NEW ARRIVALS
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            {/* Image Container */}
            <div className="bg-[#F0EEED] rounded-[20px] aspect-square flex items-center justify-center overflow-hidden mb-4">
              <img 
                src={product.img} 
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Product Info */}
            <h3 className="font-bold text-lg md:text-xl mb-1 truncate">{product.name}</h3>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-yellow-400 text-sm">
                {"★".repeat(Math.floor(product.rating))}
                {product.rating % 1 !== 0 && "☆"}
              </div>
              <span className="text-sm text-gray-500">{product.rating}/5</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold">${product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="text-2xl font-bold text-gray-400 line-through">${product.oldPrice}</span>
                  <span className="bg-red-100 text-red-500 text-xs px-3 py-1 rounded-full font-medium">
                    {product.discount}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button className="px-14 py-4 border border-gray-200 rounded-full font-medium hover:bg-black hover:text-white transition-all duration-300">
          View All
        </button>
      </div>
    </div>
  );
};

export default Arrivals;