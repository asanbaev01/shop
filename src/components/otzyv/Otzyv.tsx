import React from 'react';

// Пикирлердин маалыматтары
const reviews = [
  {
    id: 1,
    rating: 5,
    name: "Sarah M.",
    verified: true,
    comment: "I'm blown away by the quality and style of the clothes I received from SHOP.CO. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
  },
  {
    id: 2,
    rating: 5,
    name: "Alex K.",
    verified: true,
    comment: "Finding clothes that align with my personal style used to be a challenge until I discovered SHOP.CO. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."
  },
  {
    id: 3,
    rating: 5,
    name: "James L.",
    verified: true,
    comment: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon SHOP.CO. The selection of clothes is not only diverse but also on-point with the latest trends."
  }
];

function Otzyv() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-16 overflow-hidden">
      {/* Башкы бөлүк: Аты жана Башкаруу баскычтары */}
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-3xl md:text-5xl font-[900] uppercase tracking-tighter text-black">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex gap-4">
          <button className="text-2xl hover:scale-110 transition">←</button>
          <button className="text-2xl hover:scale-110 transition text-black">→</button>
        </div>
      </div>

      {/* Пикирлердин сеткасы */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div 
            key={review.id} 
            className="border border-gray-100 rounded-[20px] p-6 md:p-8 flex flex-col gap-4 hover:shadow-md transition-shadow"
          >
            {/* Жылдызчалар */}
            <div className="flex text-yellow-400 text-xl">
              {"★".repeat(review.rating)}
            </div>

            {/* Аты жана Verified белгиси */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg md:text-xl text-black">{review.name}</span>
              {review.verified && (
                <span className="bg-green-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                  ✓
                </span>
              )}
            </div>

            {/* Пикирдин тексти */}
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              "{review.comment}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Otzyv;