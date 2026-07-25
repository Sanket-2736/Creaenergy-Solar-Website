import { useState } from 'react';
import { ArrowUpRight, ArrowUp, ArrowDown, Star, CheckCircle2, Zap } from 'lucide-react';

const SERVICES_DATA = [
  {
    id: 1,
    title: "Residential Solar Installation",
    rating: "5.0",
    price: "$299.99",
    oldPrice: "$399.99",
    image: "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?auto=format&fit=crop&q=80",
    description: "Custom solar panel systems for modern homes, ensuring high grid efficiency and long-term utility cost savings."
  },
  {
    id: 2,
    title: "Commercial & Industrial Systems",
    rating: "4.9",
    price: "$899.99",
    oldPrice: "$1199.99",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80",
    description: "Turnkey enterprise solar infrastructure engineered for high-demand business facilities and industrial complexes."
  },
  {
    id: 3,
    title: "Smart Battery Storage Solutions",
    rating: "4.9",
    price: "$499.99",
    oldPrice: "$649.99",
    image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80",
    description: "24/7 backup power reserves utilizing lithium iron phosphate smart battery banks for uninterrupted grid resilience."
  }
];

export default function OurServices() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const handleNext = () => {
    setActiveServiceIndex((prev) => (prev + 1) % SERVICES_DATA.length);
  };

  const handlePrev = () => {
    setActiveServiceIndex((prev) => (prev - 1 + SERVICES_DATA.length) % SERVICES_DATA.length);
  };

  const currentService = SERVICES_DATA[activeServiceIndex];

  return (
    <section id="services" className="py-12 sm:py-20">
      <div className="bg-[#0a0a0c]/90 backdrop-blur-2xl border border-white/10 text-white rounded-[2.5rem] p-8 md:p-14 lg:p-20 shadow-2xl relative overflow-hidden">
        {/* Subtle Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#ccff00]/10 blur-[120px] pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 justify-between items-center relative z-10">
          {/* Left info */}
          <div className="flex flex-col gap-6 max-w-md w-full">
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 w-fit border border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00]"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ccff00]">Our Services</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-white">
              Harness the Sun<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-white">
                Energy Solutions
              </span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-2">
              Explore our wide spectrum of solar engineering services engineered to lower your carbon footprint, maximize tax incentives, and deliver independence.
            </p>

            <div className="flex items-center gap-3 mt-2 text-xs font-semibold text-gray-300">
              <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <CheckCircle2 size={14} className="text-[#ccff00]" /> 25-Year Panel Warranty
              </div>
              <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <Zap size={14} className="text-[#ccff00]" /> Smart Monitoring
              </div>
            </div>
          </div>

          {/* Right Card and Navigation Controls */}
          <div className="flex items-center gap-8 w-full lg:w-auto justify-end">
            <div className="bg-[#141418] border border-white/15 rounded-3xl overflow-hidden w-full max-w-[440px] shadow-2xl hover:border-[#ccff00]/50 transition duration-300">
              <div className="relative">
                <img 
                  src={currentService.image} 
                  alt={currentService.title} 
                  className="w-full h-60 object-cover" 
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#ccff00] border border-white/10">
                  Service {activeServiceIndex + 1} of {SERVICES_DATA.length}
                </div>
              </div>

              <div className="p-8 flex flex-col gap-5">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-xl font-bold leading-tight text-white">{currentService.title}</h3>
                  <div className="flex shrink-0 items-center gap-1 bg-[#ccff00]/10 border border-[#ccff00]/30 px-2.5 py-1 rounded-lg text-xs font-bold text-[#ccff00]">
                    <Star size={12} fill="currentColor" /> {currentService.rating}
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {currentService.description}
                </p>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                  <button className="flex items-center gap-2 bg-[#ccff00] text-black px-5 py-2.5 rounded-full font-bold hover:bg-white transition text-sm shadow-md group">
                    Get Started 
                    <span className="bg-black text-white group-hover:bg-black group-hover:text-[#ccff00] p-1 rounded-full transition">
                      <ArrowUpRight size={14} />
                    </span>
                  </button>

                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-[#ccff00]">{currentService.price}</div>
                    <div className="text-xs text-gray-500 line-through">{currentService.oldPrice}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Navigation Arrows */}
            <div className="hidden md:flex flex-col items-center gap-6">
              <button 
                onClick={handlePrev}
                className="bg-[#ccff00] text-black p-3.5 rounded-full hover:bg-white transition shadow-lg hover:scale-110 active:scale-95"
                title="Previous Service"
              >
                <ArrowUp size={20} />
              </button>

              <div className="w-px h-28 bg-gray-800 relative">
                <div 
                  className="absolute left-1/2 -translate-x-1/2 w-1.5 h-8 bg-[#ccff00] rounded-full shadow-[0_0_12px_rgba(204,255,0,0.8)] transition-all duration-300"
                  style={{ top: `${(activeServiceIndex / (SERVICES_DATA.length - 1)) * 70}%` }}
                ></div>
              </div>

              <button 
                onClick={handleNext}
                className="border border-white/20 text-gray-300 p-3.5 rounded-full hover:text-black hover:bg-[#ccff00] hover:border-[#ccff00] transition shadow-lg hover:scale-110 active:scale-95"
                title="Next Service"
              >
                <ArrowDown size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
