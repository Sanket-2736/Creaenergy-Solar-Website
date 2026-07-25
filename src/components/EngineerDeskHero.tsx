import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Laptop, 
  FileText, 
  Calculator as CalcIcon, 
  BookOpen, 
  Coffee, 
  Tablet as TabletIcon, 
  Sun, 
  ShieldCheck, 
  Sparkles, 
  X, 
  ArrowUpRight, 
  CheckCircle2, 
  Award, 
  Zap, 
  TrendingUp, 
  Layers, 
  Compass, 
  Ruler, 
  HelpCircle,
  Play
} from 'lucide-react';

interface ActiveModalContent {
  type: 'laptop' | 'calculator' | 'notebook' | 'coffeemug' | 'tablet' | 'helmet' | 'panel';
  title: string;
}

export default function EngineerDeskHero() {
  const [activeModal, setActiveModal] = useState<ActiveModalContent | null>(null);
  const [calcBill, setCalcBill] = useState<number>(300);

  const handleBlueprintClick = () => {
    const el = document.getElementById('corkboard-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleServicesClick = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTeamClick = () => {
    const el = document.getElementById('experts');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative w-full rounded-[2.5rem] overflow-hidden min-h-[92vh] flex flex-col justify-between p-4 sm:p-8 lg:p-10 border border-white/10 shadow-2xl bg-[#1e130b] text-white select-none">
      
      {/* ---------------------------------------------------- */}
      {/* REALISTIC WOODEN DESK BACKGROUND & SUNLIGHT ANIMATION */}
      {/* ---------------------------------------------------- */}
      
      {/* Wood Texture Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-95"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 30%, rgba(94, 55, 27, 0.9) 0%, rgba(35, 18, 8, 0.98) 100%),
            repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0, 0, 0, 0.15) 3px, rgba(0, 0, 0, 0.15) 6px),
            repeating-linear-gradient(90deg, rgba(74, 43, 20, 0.1) 0px, rgba(74, 43, 20, 0.1) 20px, rgba(30, 15, 5, 0.2) 20px, rgba(30, 15, 5, 0.2) 40px)
          `
        }}
      ></div>

      {/* Animated Sunlight Beam Passing Across the Wooden Desk */}
      <motion.div
        initial={{ x: '-100%', opacity: 0.1 }}
        animate={{ 
          x: ['-100%', '200%'],
          opacity: [0.1, 0.35, 0.1]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 3
        }}
        className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-amber-200/20 to-transparent skew-x-[-25deg] pointer-events-none z-10 blur-xl"
      />

      {/* Warm Ambient Desk Vignette & Desk Lamp Warm Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,200,100,0.15)_0%,transparent_60%)] pointer-events-none z-10"></div>
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.85)] pointer-events-none z-10 rounded-[2.5rem]"></div>

      {/* ---------------------------------------------------- */}
      {/* DESK NAVIGATION BAR */}
      {/* ---------------------------------------------------- */}
      <nav className="relative z-30 flex justify-between items-center text-white pb-4 border-b border-amber-900/30">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight cursor-pointer">
          <div className="bg-[#ccff00] text-black p-2 rounded-xl shadow-[0_0_15px_rgba(204,255,0,0.4)]">
            <Sparkles size={20} />
          </div>
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-white">Creaenergy</span>
            <span className="hidden sm:inline-block text-xs font-mono text-amber-300/80 ml-2 border border-amber-500/30 px-2 py-0.5 rounded-full">Engineer's Workspace</span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="hidden md:flex items-center gap-6 bg-black/60 backdrop-blur-xl border border-white/15 px-6 py-2 rounded-full text-xs font-semibold shadow-lg">
          <button onClick={() => setActiveModal({ type: 'laptop', title: 'About Creaenergy Solar' })} className="text-gray-200 hover:text-[#ccff00] transition">Laptop (About)</button>
          <button onClick={handleBlueprintClick} className="text-gray-200 hover:text-[#ccff00] transition">Blueprint (Projects)</button>
          <button onClick={() => setActiveModal({ type: 'calculator', title: 'Solar Savings Estimator' })} className="text-gray-200 hover:text-[#ccff00] transition">Calculator (Savings)</button>
          <button onClick={() => setActiveModal({ type: 'notebook', title: 'Engineering Field Notes' })} className="text-gray-200 hover:text-[#ccff00] transition">Notebook (Blog)</button>
          <button onClick={handleTeamClick} className="text-gray-200 hover:text-[#ccff00] transition">Coffee Mug (Team)</button>
          <button onClick={handleServicesClick} className="text-gray-200 hover:text-[#ccff00] transition">Tablet (Services)</button>
        </div>

        <button 
          onClick={() => setActiveModal({ type: 'calculator', title: 'Solar Savings Estimator' })}
          className="flex items-center gap-2 bg-[#ccff00] text-black px-5 py-2.5 rounded-full font-bold text-xs hover:bg-white transition shadow-[0_0_20px_rgba(204,255,0,0.4)]"
        >
          Instant Estimate <ArrowUpRight size={14} />
        </button>
      </nav>

      {/* Desk Title Header */}
      <div className="relative z-20 mt-4 mb-2 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-amber-900/40 border border-amber-500/30 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono text-amber-300 mb-2">
          <Compass size={13} /> INTERACTIVE ENGINEER DESK — CLICK ANY OBJECT TO INSPECT
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
          Crafting Tomorrow's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] via-emerald-300 to-amber-200">Solar Grid</span>
        </h1>
      </div>

      {/* ---------------------------------------------------- */}
      {/* TOP-DOWN ENGINEER DESK OBJECTS CANVAS */}
      {/* ---------------------------------------------------- */}
      <div className="relative z-20 my-auto min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] w-full grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center justify-items-center p-2 sm:p-6">

        {/* 1. LAPTOP (Opens About Company) */}
        <motion.div
          whileHover={{ scale: 1.05, y: -10, rotateX: 6, rotateY: -6 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModal({ type: 'laptop', title: 'About Creaenergy Solar' })}
          className="relative col-span-2 md:col-span-2 w-full max-w-[380px] h-[220px] sm:h-[240px] bg-[#1a1c23] border-4 border-[#2d313f] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.8)] cursor-pointer group flex flex-col justify-between overflow-hidden"
        >
          {/* Shimmer Light Reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>

          {/* Laptop Screen Content */}
          <div className="w-full h-full bg-[#0d111a] rounded-xl p-3 border border-white/10 flex flex-col justify-between relative overflow-hidden">
            {/* Screen Header */}
            <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono border-b border-white/10 pb-1.5">
              <span className="flex items-center gap-1.5"><Laptop size={12} className="text-[#ccff00]" /> CAD Solar Simulation v5.4</span>
              <span className="bg-[#ccff00]/20 text-[#ccff00] px-1.5 py-0.5 rounded">ONLINE</span>
            </div>

            {/* Simulated Solar Panel 3D Render Graphics */}
            <div className="my-auto flex items-center justify-between gap-2 bg-gradient-to-r from-emerald-950/40 to-black p-3 rounded-lg border border-emerald-500/20">
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#ccff00] transition">Click to Open About Us</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">Global leader in 450W Monocrystalline PV grid systems.</p>
                <div className="flex items-center gap-2 mt-2 text-[10px] font-bold text-[#ccff00]">
                  <Play size={10} fill="currentColor" /> Watch Corporate Showcase
                </div>
              </div>
              <div className="w-16 h-14 bg-emerald-500/10 border border-emerald-500/40 rounded-md flex items-center justify-center shrink-0">
                <Sun size={24} className="text-[#ccff00] animate-spin" style={{ animationDuration: '10s' }} />
              </div>
            </div>

            {/* Trackpad / Keyboard hinge base simulation */}
            <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono pt-1">
              <span>CPU: 4.8GHz Peak</span>
              <span className="text-gray-400">Click Laptop to Explore</span>
            </div>
          </div>
          {/* Laptop Lid Notch */}
          <div className="w-16 h-1 bg-[#3a3f52] rounded-full mx-auto -mt-1.5 shadow"></div>
        </motion.div>


        {/* 2. BLUEPRINT (Navigates to Projects Cork Board) */}
        <motion.div
          whileHover={{ scale: 1.06, y: -10, rotate: 2 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleBlueprintClick}
          className="relative w-full max-w-[200px] h-[210px] sm:h-[230px] bg-[#0c3b66] border-2 border-[#1c5d99] rounded-2xl p-4 shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-pointer group flex flex-col justify-between overflow-hidden"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '16px 16px'
          }}
        >
          {/* Blueprint Header */}
          <div className="flex justify-between items-center text-[9px] font-mono text-cyan-200 border-b border-cyan-400/30 pb-1">
            <span className="flex items-center gap-1 font-bold"><Layers size={10} /> BLUEPRINT #04</span>
            <span className="bg-cyan-500/30 px-1 rounded">PROJECTS</span>
          </div>

          {/* Schematic Diagram Graphics */}
          <div className="my-auto flex flex-col items-center text-center gap-2">
            <div className="w-14 h-14 border-2 border-dashed border-cyan-300/80 rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-90 transition duration-500">
              <Compass size={24} className="text-cyan-200 -rotate-45" />
            </div>
            <span className="text-xs font-extrabold text-white group-hover:text-[#ccff00] transition">
              View Projects Board
            </span>
            <span className="text-[9px] text-cyan-200/70">Click to jump to live installations</span>
          </div>

          <div className="text-[8px] font-mono text-cyan-300/60 text-right">
            SCALE 1:50 | APPROVED
          </div>
        </motion.div>


        {/* 3. CALCULATOR (Opens Solar Savings Estimator) */}
        <motion.div
          whileHover={{ scale: 1.06, y: -10, rotate: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModal({ type: 'calculator', title: 'Solar Savings Estimator' })}
          className="relative w-full max-w-[180px] h-[210px] sm:h-[230px] bg-[#18191c] border-2 border-[#31353d] rounded-2xl p-3.5 shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-pointer group flex flex-col justify-between"
        >
          {/* Calculator LCD Screen */}
          <div className="w-full bg-[#82997b] border-2 border-[#54664e] p-2 rounded-lg text-right font-mono text-gray-900 shadow-inner">
            <div className="text-[9px] text-[#2c3828] font-bold">SOLAR PAYBACK = 3.2 YRS</div>
            <div className="text-base font-black tracking-widest text-[#151c13]">$3,420 / YR</div>
          </div>

          {/* Solar Strip */}
          <div className="w-full h-3 bg-[#4a2e12] rounded border border-amber-700/50 my-1 flex justify-around items-center">
            <div className="w-2 h-full bg-amber-900/60 border-r border-amber-700/30"></div>
            <div className="w-2 h-full bg-amber-900/60 border-r border-amber-700/30"></div>
            <div className="w-2 h-full bg-amber-900/60"></div>
          </div>

          {/* Calculator Keypad Grid */}
          <div className="grid grid-cols-4 gap-1.5 mt-1">
            {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map((key, i) => (
              <div 
                key={i} 
                className={`h-5 rounded text-[10px] font-bold flex items-center justify-center ${
                  key === '=' ? 'bg-[#ccff00] text-black' : 'bg-[#292c33] text-gray-300'
                }`}
              >
                {key}
              </div>
            ))}
          </div>

          <div className="text-[9px] text-center text-gray-400 font-bold group-hover:text-[#ccff00] transition">
            Click: Savings Calculator
          </div>
        </motion.div>


        {/* 4. NOTEBOOK (Opens Blog / Engineering Notes) */}
        <motion.div
          whileHover={{ scale: 1.06, y: -10, rotate: -4 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModal({ type: 'notebook', title: 'Engineering Field Notes & Blog' })}
          className="relative w-full max-w-[190px] h-[200px] sm:h-[220px] bg-[#f5e6ca] text-gray-900 rounded-2xl p-4 shadow-[0_15px_30px_rgba(0,0,0,0.6)] cursor-pointer group flex flex-col justify-between border-l-8 border-[#3b2314]"
        >
          <div className="flex justify-between items-center text-[9px] font-mono text-gray-600 border-b border-gray-400 pb-1">
            <span className="flex items-center gap-1 font-bold"><BookOpen size={10} /> FIELD NOTES</span>
            <span className="bg-amber-200 text-amber-900 px-1 rounded font-bold">BLOG</span>
          </div>

          <div className="my-auto space-y-2">
            <h4 className="font-extrabold text-sm text-gray-900 leading-tight group-hover:text-amber-800 transition">
              Solar Tech Insights 2026
            </h4>
            <p className="text-[10px] text-gray-700 line-clamp-3 leading-relaxed">
              "Bi-facial monocrystalline cell efficiencies broke 24.8% barrier in Q3 field testing..."
            </p>
          </div>

          <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 pt-1 border-t border-gray-300">
            <span>Read 12 Articles</span>
            <span className="font-bold text-amber-900">Click to Open</span>
          </div>
        </motion.div>


        {/* 5. COFFEE MUG (Displays Team Members) */}
        <motion.div
          whileHover={{ scale: 1.1, y: -12, rotate: 6 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleTeamClick}
          className="relative w-28 h-28 sm:w-32 sm:h-32 bg-gradient-to-br from-amber-100 via-white to-amber-200 text-gray-900 rounded-full p-3 shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-pointer group flex flex-col items-center justify-center border-4 border-amber-300"
        >
          {/* Animated Steam */}
          <motion.div
            animate={{ y: [-2, -10, -2], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute -top-6 text-amber-200 text-xs font-bold pointer-events-none"
          >
            ♨ ♨
          </motion.div>

          {/* Coffee Liquid Center */}
          <div className="w-16 h-16 rounded-full bg-[#3d2314] border-2 border-amber-900 flex flex-col items-center justify-center text-center shadow-inner p-1">
            <Coffee size={16} className="text-amber-400 mb-0.5 group-hover:scale-125 transition" />
            <span className="text-[8px] font-black text-amber-200 leading-none">TEAM</span>
          </div>

          {/* Mug Handle */}
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-4 h-10 border-4 border-amber-200 rounded-r-xl"></div>
          
          <span className="text-[9px] font-bold text-gray-800 mt-1">Meet Experts</span>
        </motion.div>


        {/* 6. TABLET (Shows Services) */}
        <motion.div
          whileHover={{ scale: 1.06, y: -10, rotate: 3 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleServicesClick}
          className="relative w-full max-w-[190px] h-[200px] sm:h-[220px] bg-[#121316] border-2 border-[#2b2e36] rounded-2xl p-3 shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-pointer group flex flex-col justify-between"
        >
          <div className="flex justify-between items-center text-[9px] font-mono text-emerald-400 border-b border-white/10 pb-1">
            <span className="flex items-center gap-1 font-bold"><TabletIcon size={10} /> CREA TABLET</span>
            <span className="bg-emerald-500/20 px-1 rounded">SERVICES</span>
          </div>

          <div className="my-auto space-y-1.5 text-center">
            <div className="w-10 h-10 bg-[#ccff00]/10 border border-[#ccff00]/40 rounded-xl mx-auto flex items-center justify-center text-[#ccff00]">
              <Zap size={20} />
            </div>
            <h4 className="font-extrabold text-xs text-white group-hover:text-[#ccff00] transition">
              Solar Services Suite
            </h4>
            <p className="text-[9px] text-gray-400">Residential, Commercial & Battery</p>
          </div>

          <div className="text-[9px] font-mono text-center text-emerald-400 font-bold bg-white/5 py-1 rounded-lg">
            Click to View Services
          </div>
        </motion.div>


        {/* 7. SAFETY HELMET (Shows Safety & Certificates) */}
        <motion.div
          whileHover={{ scale: 1.08, y: -10, rotate: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal({ type: 'helmet', title: 'Safety & ISO Certifications' })}
          className="relative w-full max-w-[180px] h-[190px] sm:h-[210px] bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-gray-900 rounded-3xl p-4 shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-pointer group flex flex-col justify-between border-2 border-amber-300"
        >
          <div className="flex justify-between items-center text-[9px] font-bold text-amber-950">
            <span className="flex items-center gap-1"><ShieldCheck size={12} /> ISO 9001</span>
            <span className="bg-black/20 px-1.5 py-0.5 rounded text-white font-mono">SAFETY</span>
          </div>

          <div className="my-auto text-center">
            <ShieldCheck size={36} className="text-amber-950 mx-auto mb-1 group-hover:scale-110 transition" />
            <h4 className="font-black text-xs text-amber-950 uppercase tracking-tight">100% OSHA Certified</h4>
            <p className="text-[9px] text-amber-900 font-semibold mt-0.5">Licensed Engineers & Electricians</p>
          </div>

          <div className="text-[9px] font-black text-center text-amber-950 bg-black/10 py-1 rounded-xl">
            Click to Inspect Safety
          </div>
        </motion.div>


        {/* 8. SOLAR PANEL SAMPLE (Hardware Specs Modal) */}
        <motion.div
          whileHover={{ scale: 1.06, y: -10, rotate: 4 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveModal({ type: 'panel', title: 'Tier-1 Monocrystalline Panel Hardware' })}
          className="relative w-full max-w-[190px] h-[190px] sm:h-[210px] bg-[#0c1f38] border-2 border-[#1e4273] rounded-2xl p-3.5 shadow-[0_15px_30px_rgba(0,0,0,0.7)] cursor-pointer group flex flex-col justify-between overflow-hidden"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '14px 14px'
          }}
        >
          <div className="flex justify-between items-center text-[9px] font-mono text-cyan-300">
            <span className="flex items-center gap-1 font-bold"><Sun size={10} /> PV SAMPLE</span>
            <span className="bg-cyan-400/20 text-cyan-200 px-1 rounded">450W</span>
          </div>

          <div className="my-auto text-center">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/50 mx-auto flex items-center justify-center text-[#ccff00] mb-2 group-hover:rotate-12 transition">
              <Sun size={24} />
            </div>
            <h4 className="font-extrabold text-xs text-white group-hover:text-[#ccff00] transition">
              Panel Tech Specs
            </h4>
            <p className="text-[9px] text-cyan-200/80">22.8% Module Efficiency</p>
          </div>

          <div className="text-[9px] font-mono text-center text-cyan-200 font-bold bg-white/10 py-1 rounded-lg">
            Inspect Hardware
          </div>
        </motion.div>

      </div>

      {/* Decorative Desk Tools (Scale Ruler, Pen, Sticky Note) */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-amber-900/40 text-xs text-amber-200/70 font-mono">
        <div className="flex items-center gap-2">
          <Ruler size={14} className="text-amber-400" />
          <span>DESK SCALE: 1:1 REALISTIC CAD WORKSPACE</span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="bg-amber-400/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-300">
            💡 Tip: Click objects to launch interactive tools & specs
          </span>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* OBJECT CLICK INTERACTIVE MODALS */}
      {/* ---------------------------------------------------- */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-gray-900 border border-white/20 p-6 sm:p-8 rounded-3xl text-white shadow-2xl z-10 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/10 p-2 rounded-full transition"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-2 text-[#ccff00] text-xs font-mono font-bold uppercase mb-2">
                <Sparkles size={14} /> Desk Inspection View
              </div>

              <h3 className="text-2xl font-extrabold text-white mb-4">
                {activeModal.title}
              </h3>

              {/* Dynamic Content based on clicked desk object */}
              {activeModal.type === 'laptop' && (
                <div className="space-y-4 text-sm text-gray-300">
                  <p>
                    Creaenergy Solar is a premier clean energy solution provider engineering high-yield monocrystalline solar panel arrays, smart battery storage, and commercial solar infrastructure.
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <div className="text-xl font-black text-[#ccff00]">12,500+</div>
                      <div className="text-xs text-gray-400">Installations Completed</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <div className="text-xl font-black text-[#ccff00]">99.4%</div>
                      <div className="text-xs text-gray-400">Grid Uptime Rating</div>
                    </div>
                  </div>
                </div>
              )}

              {activeModal.type === 'calculator' && (
                <div className="space-y-4">
                  <p className="text-xs text-gray-300">
                    Adjust your current monthly utility bill to estimate annual solar bill savings:
                  </p>

                  <div className="bg-black/50 p-4 rounded-2xl border border-white/10">
                    <label className="block text-xs font-bold text-gray-300 mb-2">
                      Monthly Electricity Bill: <span className="text-[#ccff00] font-extrabold text-base">${calcBill}</span>
                    </label>
                    <input 
                      type="range" 
                      min="50" 
                      max="1000" 
                      step="25"
                      value={calcBill} 
                      onChange={(e) => setCalcBill(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#ccff00] mb-4"
                    />

                    <div className="flex justify-between items-center pt-3 border-t border-white/10">
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase font-mono">Estimated Annual Savings</div>
                        <div className="text-2xl font-black text-[#ccff00]">${Math.round(calcBill * 12 * 0.78).toLocaleString()} / yr</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-gray-400 uppercase font-mono">25-Yr Total Savings</div>
                        <div className="text-lg font-bold text-white">${(Math.round(calcBill * 12 * 0.78) * 25).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeModal.type === 'notebook' && (
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <div className="text-xs font-bold text-[#ccff00]">Article #1 — Oct 2026</div>
                    <div className="font-bold text-white mt-0.5">Bi-Facial Solar Cell Breakthroughs</div>
                    <p className="text-xs text-gray-400 mt-1">How ground reflection absorbs an additional 18% clean power output.</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <div className="text-xs font-bold text-[#ccff00]">Article #2 — Sep 2026</div>
                    <div className="font-bold text-white mt-0.5">Maximizing Federal 30% Tax Credit</div>
                    <p className="text-xs text-gray-400 mt-1">A step-by-step guide to filing Form 5695 for residential solar arrays.</p>
                  </div>
                </div>
              )}

              {activeModal.type === 'helmet' && (
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <CheckCircle2 size={18} /> OSHA Certified & Licensed Electrical Contractors
                  </div>
                  <ul className="space-y-2 text-xs text-gray-300">
                    <li className="flex items-center gap-2">✓ ISO 9001 Quality Management Certification</li>
                    <li className="flex items-center gap-2">✓ 100% Zero-Incident Field Installation Record</li>
                    <li className="flex items-center gap-2">✓ High-Voltage Master Electrician Crew Onsite</li>
                  </ul>
                </div>
              )}

              {activeModal.type === 'panel' && (
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="text-gray-400">Peak Wattage</div>
                      <div className="text-base font-bold text-white">450W Monocrystalline</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Module Efficiency</div>
                      <div className="text-base font-bold text-[#ccff00]">22.8% Premium</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Warranty</div>
                      <div className="text-base font-bold text-white">25-Year Linear Power</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Wind Uplift Rating</div>
                      <div className="text-base font-bold text-white">140 mph Grade</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Close Button Footer */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setActiveModal(null)}
                  className="bg-[#ccff00] text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-white transition"
                >
                  Close Desk Inspection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
