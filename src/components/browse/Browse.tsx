import React from 'react';

 import a1 from '../../assets/a1.png';
 import a2 from '../../assets/a2.png';
 import a3 from '../../assets/a3.png';
 import a4 from '../../assets/a4.png';

function Browse() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-10">
      {/* Негизги боз контейнер */}
      <div className="bg-[#F0F0F0] rounded-[40px] p-6 md:p-16">
        <h2 className="text-3xl md:text-5xl font-[900] text-center mb-10 md:mb-16 uppercase tracking-tighter text-black">
          BROWSE BY DRESS STYLE
        </h2>

        {/* Сетка (Grid System) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* 1. Casual (Кичине) */}
          <div className="md:col-span-1 relative h-[190px] md:h-[289px] bg-white rounded-[20px] overflow-hidden group cursor-pointer">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10 text-black">Casual</h3>
            <img 
              src={a1} 
              alt="Casual" 
              className="w-full h-full object-cover object-right-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 2. Formal (Чоң) */}
          <div className="md:col-span-2 relative h-[190px] md:h-[289px] bg-white rounded-[20px] overflow-hidden group cursor-pointer">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10 text-black">Formal</h3>
            <img 
              src={a2} 
              alt="Formal" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 3. Party (Чоң) */}
          <div className="md:col-span-2 relative h-[190px] md:h-[289px] bg-white rounded-[20px] overflow-hidden group cursor-pointer">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10 text-black">Party</h3>
            <img 
              src={a3} 
              alt="Party" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 4. Gym (Кичине) */}
          <div className="md:col-span-1 relative h-[190px] md:h-[289px] bg-white rounded-[20px] overflow-hidden group cursor-pointer">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10 text-black">Gym</h3>
            <img 
              src={a4} 
              alt="Gym" 
              className="w-full h-full object-cover object-right-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Browse;