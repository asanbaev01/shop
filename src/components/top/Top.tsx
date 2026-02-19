import React from 'react';
import z1 from '../../assets/z1.png'
import z2 from '../../assets/z2.png'
import z3 from '../../assets/z3.png'
import z4 from '../../assets/z4.png'


const topSellingProducts = [
  {
    id: 1,
    name: "Vertical Striped Shirt",
    price: 212,
    oldPrice: 232,
    discount: "-20%",
    rating: 5.0,
    img: z1, // Бул жерге өзүңүздүн сүрөтүңүздү коюңуз
  },
  {
    id: 2,
    name: "Courage Graphic T-shirt",
    price: 145,
    rating: 4.0,
    img: z2,
  },
  {
    id: 3,
    name: "Loose Fit Bermuda Shorts",
    price: 80,
    rating: 3.0,
    img: z3,
  },
  {
    id: 4,
    name: "Faded Skinny Jeans",
    price: 210,
    rating: 4.5,
    img: z4,
  },
];

function Top() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 py-16">
      {/* Башкы аты */}
      <h2 className="text-4xl md:text-5xl font-[900] text-center mb-12 uppercase tracking-tighter text-black">
        TOP SELLING
      </h2>

      {/* Продукттардын сеткасы (Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topSellingProducts.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            {/* Сүрөт контейнери */}
            <div className="bg-[#F0EEED] rounded-[20px] aspect-square flex items-center justify-center overflow-hidden mb-4">
              <img 
                src={product.img} 
                alt={product.name}
                className="w-[80%] h-[80%] object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Продукттун аты */}
            <h3 className="font-bold text-lg md:text-xl mb-1 text-black truncate">
              {product.name}
            </h3>
            
            {/* Рейтинг (Жылдызчалар) */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-yellow-400 text-sm">
                {/* Жылдызчаларды автоматтык түрдө чыгаруу */}
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < Math.floor(product.rating) ? "★" : "☆"}</span>
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {product.rating}/<span className="text-gray-400">5</span>
              </span>
            </div>

            {/* Баасы */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-black">${product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="text-2xl font-bold text-gray-400 line-through">
                    ${product.oldPrice}
                  </span>
                  <span className="bg-red-100 text-red-500 text-xs px-3 py-1 rounded-full font-medium">
                    {product.discount}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* "View All" баскычы */}
      <div className="flex justify-center mt-12">
        <button className="px-20 py-4 border border-gray-200 rounded-full font-medium text-black hover:bg-black hover:text-white transition-all duration-300">
          View All
        </button>
      </div>
    </section>
  );
}

export default Top;