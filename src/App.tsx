import { useState } from 'react';
import SolarCanvas from './components/SolarCanvas';
import EngineerDeskHero from './components/EngineerDeskHero';
import BlueprintViewer from './components/BlueprintViewer';
import WhoWeAre from './components/WhoWeAre';
import OurServices from './components/OurServices';
import MeetExperts from './components/MeetExperts';
import CorkBoard from './components/CorkBoard';
import Contact from './components/Contact';
import { ArrowUp, Sparkles } from 'lucide-react';

export default function App() {
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const handleFrameUpdate = (frameIndex: number, progress: number) => {
    setCurrentFrame(frameIndex);
    setScrollProgress(progress);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-white selection:bg-[#ccff00] selection:text-black font-sans">
      {/* Scroll-based 3D Canvas Background */}
      <SolarCanvas onFrameUpdate={handleFrameUpdate} />

      {/* Top Floating Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-white/10">
        <div 
          className="h-full bg-gradient-to-r from-[#ccff00] via-emerald-400 to-[#ccff00] transition-all duration-75 shadow-[0_0_10px_#ccff00]"
          style={{ width: `${scrollProgress * 100}%` }}
        ></div>
      </div>

      {/* Floating 3D Frame HUD Badge */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2.5 bg-black/70 backdrop-blur-xl border border-white/15 px-4 py-2 rounded-full text-xs font-mono text-gray-300 shadow-2xl">
        <div className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse"></div>
        <span>3D MODEL FRAME: {String(currentFrame).padStart(3, '0')} / 239</span>
      </div>

      {/* Main Content Layout */}
      <main id="hero" className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 space-y-16 sm:space-y-24">
        {/* Top-Down Engineer's Wooden Desk Hero Section */}
        <EngineerDeskHero />
        
        {/* Rolled Blueprint Component */}
        <BlueprintViewer />

        <WhoWeAre />
        <OurServices />
        <MeetExperts />
        <CorkBoard />
        <Contact />

        {/* Footer */}
        <footer className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 sm:p-12 text-gray-400 text-sm">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="bg-[#ccff00] text-black p-2 rounded-xl">
                <Sparkles size={20} />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">Creaenergy</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#hero" className="hover:text-[#ccff00] transition">Home</a>
              <a href="#whoweare" className="hover:text-[#ccff00] transition">About Us</a>
              <a href="#services" className="hover:text-[#ccff00] transition">Services</a>
              <a href="#experts" className="hover:text-[#ccff00] transition">Team</a>
              <a href="#corkboard-section" className="hover:text-[#ccff00] transition">Projects Board</a>
              <a href="#contact-section" className="hover:text-[#ccff00] transition">Contact</a>
            </div>

            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 bg-white/10 hover:bg-[#ccff00] hover:text-black text-white px-4 py-2 rounded-full border border-white/10 transition"
            >
              Back to Top <ArrowUp size={14} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Creaenergy Solar Solutions. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Powered by 3D Scroll Canvas Engine & React.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
