import React from 'react';
import aas from '../../assets/aas.png'

const Header: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
     

      {/* 3. Hero Section */}
      <section className="bg-[#F2F0F1] w-full pt-10 md:pt-0">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 flex flex-col md:flex-row items-center relative">
          
          {/* Text Side */}
          <div className="w-full md:w-1/2 pt-10 pb-10 md:pb-20 z-10">
            <h2 className="text-4xl md:text-7xl font-[900] leading-[1.1] mb-6 tracking-tight">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h2>
            <p className="text-gray-500 text-sm md:text-base mb-8 max-w-[545px] leading-relaxed">
              Browse through our diverse range of meticulously crafted garments, designed 
              to bring out your individuality and cater to your sense of style.
            </p>
            
            <button className="w-full md:w-auto bg-black text-white px-14 py-4 rounded-full font-medium hover:bg-gray-800 transition-all active:scale-95 mb-12">
              Shop Now
            </button>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 md:gap-12">
              <div>
                <h3 className="text-2xl md:text-4xl font-bold">200+</h3>
                <p className="text-gray-400 text-xs md:text-sm">International Brands</p>
              </div>
              <div className="w-[1px] h-12 bg-gray-300 hidden sm:block"></div>
              <div>
                <h3 className="text-2xl md:text-4xl font-bold">2,000+</h3>
                <p className="text-gray-400 text-xs md:text-sm">High-Quality Products</p>
              </div>
              <div className="w-[1px] h-12 bg-gray-300 hidden md:block"></div>
              <div>
                <h3 className="text-2xl md:text-4xl font-bold">30,000+</h3>
                <p className="text-gray-400 text-xs md:text-sm">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="w-full md:w-1/2 relative min-h-[400px]">
            {/* Sparkle Icons */}
            <div className="absolute top-10 right-0 text-5xl md:text-7xl animate-pulse">✦</div>
            <div className="absolute top-1/2 left-4 text-3xl md:text-5xl animate-pulse delay-75">✦</div>
            
            {/* Бул жерге сүрөт коюңуз */}
            <div className="w-full h-full flex justify-end items-end overflow-hidden">
               <img 
                 src={aas} 
                 alt="Fashion Models" 
                 className="w-full max-h-[600px] object-contain object-bottom"
               />
            </div>
          </div>
        </div>

        {/* 4. Brand Logos Bar */}
        <div className="bg-black py-8 w-full">
          <div className="max-w-[1440px] mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-10">
            <span className="text-white text-xl md:text-3xl font-serif font-bold tracking-widest px-4">VERSACE</span>
            <span className="text-white text-xl md:text-3xl font-sans font-bold tracking-tighter px-4">ZARA</span>
            <span className="text-white text-xl md:text-3xl font-serif font-bold px-4">GUCCI</span>
            <span className="text-white text-xl md:text-3xl font-serif font-bold tracking-tight px-4">PRADA</span>
            <span className="text-white text-xl md:text-3xl font-sans font-medium px-4">Calvin Klein</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;  