import React from 'react'
import { Link } from 'react-router-dom'
function Heaeder1() {
  return (
    <div>
       {/* 1. Top Banner */}
      <div className="w-full bg-black text-white py-2 px-4 text-center text-xs sm:text-sm relative">
        <p>
          Sign up and get 20% off to your first order.{" "}
          <a href="#" className="underline font-semibold hover:text-gray-300">Sign Up Now</a>
        </p>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:block opacity-70">✕</button>
      </div>

      {/* 2. Navigation Bar */}
      <header className="max-w-[1440px] mx-auto px-4 md:px-12 py-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-10">
<Link to="/" className="text-3xl font-[900] tracking-tighter">
  SHOP.CO
</Link>          
          <nav className="hidden lg:flex items-center gap-6 text-base">
            <a href="#" className="flex items-center gap-1">Shop <span>▼</span></a>
           <Link to="/sale">On Sale</Link>
  <Link to="/new">New Arrivals</Link>
            <Link to="/brands">Brands</Link>
          </nav>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-lg bg-[#F0F0F0] rounded-full px-4 py-3 items-center gap-3">
          <span className="text-gray-400">🔍</span>
          <input 
            type="text" 
            placeholder="Search for products..." 
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-xl">
          <button className="hover:scale-110 transition">🛒</button>
          <button className="hover:scale-110 transition">👤</button>
        </div>
      </header>
    </div>
  )
}

export default Heaeder1
