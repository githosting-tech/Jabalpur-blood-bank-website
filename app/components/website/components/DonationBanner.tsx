import React from 'react';
import { Droplet, Heart, ArrowRight, Activity } from 'lucide-react';

const DonationBanner = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6">
      {/* Main Banner Container */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#b3001b] via-[#e60026] to-[#ff1a40] shadow-lg shadow-red-500/30">
        
        {/* Decorative Background Curves */}
        <div className="absolute -bottom-10 -left-10 w-[120%] h-24 bg-black/10 rounded-[50%] z-0"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl z-0"></div>

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 py-5 md:px-10 md:py-4 gap-6 md:gap-0">
          
          {/* Left Side: Icon + Text */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Custom Icon Container */}
            <div className="relative flex items-center justify-center w-14 h-16 md:w-16 md:h-20">
              {/* White Drop Background */}
              <Droplet className="absolute inset-0 w-full h-full text-white fill-white drop-shadow-md" strokeWidth={1} />
              {/* Red Heart Inside Drop */}
              <Heart className="relative z-10 w-6 h-6 md:w-7 md:h-7 text-[#b3001b] fill-[#b3001b] mt-2" />
            </div>

            {/* Text Content */}
            <div className="flex flex-col">
              <h1 className="text-white text-xl md:text-2xl font-bold tracking-wide">
                Be a Lifesaver Today
              </h1>
              <p className="text-red-100 text-sm md:text-base font-medium mt-1">
                Donate Blood. Spread Hope.
              </p>
            </div>
          </div>

          {/* Divider (Hidden on Mobile) */}
          <div className="hidden md:block w-px h-12 bg-white/30 mx-6"></div>

          {/* Right Side: Button + Graphics */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 w-full md:w-auto">
            
            {/* Register Button */}
            <button className="group flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-white text-white font-semibold text-sm md:text-base hover:bg-white hover:text-[#e60026] transition-all duration-300 w-full md:w-auto justify-center">
              Register as Donor
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Heartbeat Line (Desktop Only) */}
            <div className="hidden md:flex items-center justify-center opacity-80">
              <Activity className="w-20 h-10 text-white/80" strokeWidth={1.5} />
            </div>

            {/* Hand and Blood Drop Graphic (Simulated with CSS/Tailwind) */}
            <div className="hidden md:block relative w-24 h-20">
              {/* Hand Shape */}
              <div className="absolute bottom-0 right-0 w-20 h-10 bg-[#ffd1b3] rounded-t-full rounded-bl-xl rounded-br-sm rotate-[-10deg] shadow-[inset_-4px_-4px_8px_rgba(0,0,0,0.1)]"></div>
              
              {/* Glowing Blood Drop */}
              <div className="absolute bottom-8 right-6 w-7 h-10 bg-gradient-to-b from-[#ff1a40] to-[#b3001b] rounded-[50%_50%_50%_50%/60%_60%_40%_40%] shadow-[0_0_15px_rgba(255,26,64,0.8)] animate-pulse"></div>
              
              {/* Small Floating Blood Cells */}
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full opacity-60"></div>
              <div className="absolute top-8 right-16 w-1.5 h-1.5 bg-red-300 rounded-full opacity-40"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DonationBanner;