import React from 'react';

function Footer() {
  return (
    <footer className="relative bg-[#F0F0F0] pt-40 pb-10 mt-40">
      
      {/* 1. Black Subscription Box (Үстүндө калкып турат) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[1240px] bg-black rounded-[20px] p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <h2 className="text-3xl md:text-5xl font-[900] text-white leading-tight max-w-[550px] uppercase">
          STAY UP TO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <div className="w-full md:w-[350px] flex flex-col gap-3">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">✉️</span>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full py-3 pl-12 pr-4 rounded-full outline-none text-black"
            />
          </div>
          <button className="w-full bg-white text-black py-3 rounded-full font-bold hover:bg-gray-200 transition">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {/* 2. Main Footer Content */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 grid grid-cols-2 md:grid-cols-5 gap-12 text-gray-600">
        
        {/* Logo and About */}
        <div className="col-span-2 md:col-span-1 flex flex-col gap-6">
          <h1 className="text-3xl font-[900] text-black tracking-tighter">SHOP.CO</h1>
          <p className="text-sm leading-relaxed">
            We have clothes that suits your style and which you're proud to wear. From women to men.
          </p>
          <div className="flex gap-4">
            {/* Соц тармактар иконкалары (мисалы: Twitter, FB, IG, GitHub) */}
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-300 cursor-pointer hover:bg-black hover:text-white transition">🐦</div>
            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center cursor-pointer">f</div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-300 cursor-pointer">📸</div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-300 cursor-pointer">🐙</div>
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="font-bold text-black uppercase mb-6 tracking-widest">Company</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>About</li>
            <li>Features</li>
            <li>Works</li>
            <li>Career</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-black uppercase mb-6 tracking-widest">Help</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>Customer Support</li>
            <li>Delivery Details</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-black uppercase mb-6 tracking-widest">FAQ</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>Account</li>
            <li>Manage Deliveries</li>
            <li>Orders</li>
            <li>Payments</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-black uppercase mb-6 tracking-widest">Resources</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>Free eBooks</li>
            <li>Development Tutorial</li>
            <li>How to - Blog</li>
            <li>Youtube Playlist</li>
          </ul>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 mt-12 pt-6 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">Shop.co © 2000-2023, All Rights Reserved</p>
        <div className="flex gap-2">
          {/* Төлөм системаларынын логотиптери (Visa, Master, PayPal ж.б.) */}
          <div className="bg-white px-2 py-1 rounded border border-gray-200 text-[10px] font-bold">VISA</div>
          <div className="bg-white px-2 py-1 rounded border border-gray-200 text-[10px] font-bold">MasterCard</div>
          <div className="bg-white px-2 py-1 rounded border border-gray-200 text-[10px] font-bold">PayPal</div>
          <div className="bg-white px-2 py-1 rounded border border-gray-200 text-[10px] font-bold">ApplePay</div>
          <div className="bg-white px-2 py-1 rounded border border-gray-200 text-[10px] font-bold">GPay</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;