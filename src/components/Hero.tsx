import { useState } from 'react';
import { ArrowUpRight, Play, Sparkles, Leaf, Menu, X, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section className="relative w-full rounded-[2.5rem] overflow-hidden min-h-[90vh] flex flex-col justify-between p-6 md:p-10 border border-white/10 shadow-2xl backdrop-blur-sm bg-black/30">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80 pointer-events-none z-0"></div>

      {/* Nav */}
      <nav className="relative z-20 flex justify-between items-center text-white">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight cursor-pointer">
          <div className="bg-[#ccff00] text-black p-2 rounded-xl">
            <Sparkles size={20} />
          </div>
          <span className="text-2xl font-extrabold tracking-tight">Creaenergy</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 bg-white/10 backdrop-blur-xl border border-white/15 px-6 py-2.5 rounded-full text-sm font-medium shadow-lg">
          <a href="#hero" className="bg-[#ccff00] text-black px-4 py-1.5 rounded-full font-semibold shadow-sm transition hover:scale-105">Home</a>
          <a href="#whoweare" className="text-gray-200 hover:text-white transition">About</a>
          <a href="#services" className="text-gray-200 hover:text-white transition">Services</a>
          <a href="#experts" className="text-gray-200 hover:text-white transition">Team</a>
          <a href="#corkboard-section" className="text-gray-200 hover:text-white transition">Projects Board</a>
          <a href="#contact-section" className="text-gray-200 hover:text-white transition">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-[#ccff00] hover:text-black transition shadow-lg group">
            Get Started 
            <span className="bg-black text-white group-hover:bg-black group-hover:text-[#ccff00] p-1 rounded-full transition">
              <ArrowUpRight size={14} />
            </span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden text-white p-2 rounded-xl bg-white/10 border border-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="relative z-30 md:hidden mt-4 p-6 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl flex flex-col gap-4 text-white animate-in fade-in slide-in-from-top-4">
          <a href="#hero" className="font-semibold text-[#ccff00]" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#whoweare" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#services" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#experts" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Team</a>
          <a href="#corkboard-section" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Projects Board</a>
          <a href="#contact-section" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <button className="flex items-center justify-center gap-2 bg-[#ccff00] text-black px-4 py-2.5 rounded-full font-semibold text-sm mt-2">
            Get Started <ArrowUpRight size={16} />
          </button>
        </div>
      )}

      {/* Huge Decorative Watermark Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <h1 className="text-[15vw] font-black text-white/10 leading-none tracking-tighter uppercase whitespace-nowrap blur-[1px]">
          Solar Power
        </h1>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16 lg:mt-24 items-end">
        <div className="flex flex-col justify-end items-start gap-6">
          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-xl text-white px-4 py-2 rounded-full text-xs font-semibold border border-white/20 shadow-lg">
            <Leaf size={14} className="text-[#ccff00]" />
            Renew. Power. Thrive.
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] max-w-lg tracking-tight">
            Clean Energy,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-[#ccff00]">
              Infinite Possibilities
            </span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base max-w-md leading-relaxed backdrop-blur-sm bg-black/20 p-2 rounded-xl border border-white/5">
            Transitioning the world to high-efficiency solar grid solutions. Turn sunlight into sustainable energy independence today.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 bg-[#ccff00] text-black px-6 py-3.5 rounded-full font-bold hover:bg-white transition shadow-[0_0_20px_rgba(204,255,0,0.4)] group">
              Explore Solar Solutions 
              <span className="bg-black text-white group-hover:bg-[#ccff00] group-hover:text-black p-1.5 rounded-full transition">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>

        {/* Right Stats & Video Preview */}
        <div className="flex flex-col sm:flex-row lg:flex-row justify-end items-end gap-6 w-full">
          <div className="flex sm:flex-col gap-6 text-white w-full sm:w-32 justify-between sm:justify-start bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl">
            <div className="flex-1">
              <div className="text-3xl font-extrabold text-[#ccff00]">72%</div>
              <div className="text-[10px] text-gray-400 font-semibold uppercase mt-1">Cost Reduction</div>
              <div className="w-full h-1.5 bg-white/20 rounded-full mt-2 overflow-hidden">
                <div className="w-[72%] h-full bg-[#ccff00] rounded-full"></div>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-3xl font-extrabold text-white">89%</div>
              <div className="text-[10px] text-gray-400 font-semibold uppercase mt-1">Efficiency Boost</div>
              <div className="w-full h-1.5 bg-white/20 rounded-full mt-2 overflow-hidden">
                <div className="w-[89%] h-full bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Interactive Card */}
          <div 
            onClick={() => setIsVideoModalOpen(true)}
            className="bg-black/60 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 flex gap-4 w-full sm:w-80 items-center cursor-pointer hover:border-[#ccff00]/60 transition group shadow-xl"
          >
            <div className="relative shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?auto=format&fit=crop&q=80" 
                alt="Panel Preview" 
                className="w-20 h-20 rounded-2xl object-cover group-hover:scale-105 transition duration-300" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#ccff00] text-black p-2 rounded-full shadow-lg group-hover:scale-110 transition">
                  <Play size={14} fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-white text-sm font-bold leading-tight group-hover:text-[#ccff00] transition">
                Accelerating Renewable Expansion
              </h4>
              <p className="text-gray-400 text-[11px] line-clamp-2">
                Discover how we're transforming energy systems globally.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-white/20 p-6 rounded-3xl max-w-lg w-full relative">
            <button 
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/10 p-2 rounded-full"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold text-white mb-2">Solar Energy Expansion</h3>
            <p className="text-gray-400 text-sm mb-4">
              Watch how our high-yield solar panel array generates sustainable power continuously.
            </p>
            <div className="aspect-video bg-black rounded-2xl overflow-hidden flex items-center justify-center border border-white/10">
              <div className="text-center p-6">
                <CheckCircle2 size={48} className="text-[#ccff00] mx-auto mb-3" />
                <p className="text-white font-semibold">Solar Animation Interactive Preview Running</p>
                <p className="text-xs text-gray-400 mt-1">Scroll down to observe frame-by-frame solar panel deployment.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
