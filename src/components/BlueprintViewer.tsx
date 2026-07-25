import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sun, 
  Zap, 
  Battery, 
  Compass, 
  CheckCircle2, 
  Maximize2,
  FileCheck,
  Cpu
} from 'lucide-react';

export default function BlueprintViewer() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'all' | 'panels' | 'wiring' | 'battery' | 'inverter'>('all');

  // Handle Escape key to close unrolled blueprint
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative z-30 my-8 flex flex-col items-center">
      
      {/* ---------------------------------------------------- */}
      {/* ROLLED BLUEPRINT SCROLL (INITIAL STATE) */}
      {/* ---------------------------------------------------- */}
      {!isOpen && (
        <motion.div
          onClick={() => setIsOpen(true)}
          tabIndex={0}
          role="button"
          aria-label="Click to unroll architectural solar CAD blueprint"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen(true);
            }
          }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{
            scale: 1.05,
            y: -8,
            boxShadow: '0 20px 40px -10px rgba(12, 59, 102, 0.8)',
            rotateZ: [0, -1, 1, 0],
            transition: { duration: 0.3 }
          }}
          whileTap={{ scale: 0.96 }}
          className="relative max-w-lg w-full bg-gradient-to-r from-[#0a2846] via-[#10477d] to-[#0a2846] border-2 border-cyan-400/60 rounded-full p-4 shadow-[0_15px_30px_rgba(0,0,0,0.6)] cursor-pointer group flex items-center justify-between select-none overflow-hidden"
        >
          {/* Shimmer reflection */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-200/20 to-transparent -translate-x-full group-hover:translate-x-full transition duration-1000"></div>

          {/* Rolled Paper Ribbon Strap */}
          <div className="absolute left-10 inset-y-0 w-4 bg-amber-600/80 border-x border-amber-300 shadow-md"></div>
          <div className="absolute right-10 inset-y-0 w-4 bg-amber-600/80 border-x border-amber-300 shadow-md"></div>

          {/* Rolled End Detail */}
          <div className="flex items-center gap-3 pl-14">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-300/60 flex items-center justify-center text-cyan-200 group-hover:rotate-45 transition duration-500">
              <Layers size={20} />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-1.5">
                <FileCheck size={12} /> Architectural Blueprint #CAD-2026
              </div>
              <h3 className="font-extrabold text-white text-sm sm:text-base group-hover:text-[#ccff00] transition">
                Solar Array & Grid Wiring Schematic
              </h3>
            </div>
          </div>

          <div className="pr-14 hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-mono bg-cyan-400/20 border border-cyan-400/40 text-cyan-200 px-2 py-0.5 rounded-full font-bold uppercase">
              Click to Unroll
            </span>
            <span className="text-[9px] text-cyan-300/70 mt-0.5">Scale 1:50</span>
          </div>
        </motion.div>
      )}

      {/* ---------------------------------------------------- */}
      {/* UNROLLED EXPANDED BLUEPRINT SCHEMATIC (ON CLICK) */}
      {/* ---------------------------------------------------- */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true">
            
            {/* Dark Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Unfolding Blueprint Container */}
            <motion.div
              initial={{ scaleX: 0.05, scaleY: 0.2, opacity: 0, rotateY: 30 }}
              animate={{ scaleX: 1, scaleY: 1, opacity: 1, rotateY: 0 }}
              exit={{ scaleX: 0.05, scaleY: 0.2, opacity: 0, transition: { duration: 0.3 } }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="relative w-full max-w-5xl h-[85vh] sm:h-[88vh] bg-[#0b335c] border-4 border-[#246bb5] rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.9)] z-10 flex flex-col overflow-hidden text-cyan-100 font-mono select-none"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px),
                  linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px, 40px 40px, 8px 8px, 8px 8px'
              }}
            >
              {/* Paper Roll Edge Curl Overlays */}
              <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>

              {/* ---------------------------------------------------- */}
              {/* BLUEPRINT TOP CONTROL BAR */}
              {/* ---------------------------------------------------- */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#072442]/90 border-b border-cyan-400/30 backdrop-blur-md relative z-20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
                    <Layers size={18} />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-sm sm:text-base text-white tracking-wider uppercase">
                      Solar System Architectural CAD Blueprint
                    </h2>
                    <div className="text-[10px] text-cyan-300/80 flex items-center gap-2">
                      <span>DOC ID: #CAD-SOLAR-2026</span>
                      <span>•</span>
                      <span>STAMP: APPROVED FOR GRID HOOKUP</span>
                    </div>
                  </div>
                </div>

                {/* Interactive View Filter Tabs */}
                <div className="flex items-center gap-1.5 bg-black/40 border border-cyan-400/30 p-1 rounded-xl text-xs">
                  {[
                    { id: 'all', label: 'Complete CAD' },
                    { id: 'panels', label: 'Panels' },
                    { id: 'wiring', label: 'Wiring' },
                    { id: 'battery', label: 'Battery' },
                    { id: 'inverter', label: 'Inverter' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-3 py-1 rounded-lg font-bold transition whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'bg-[#ccff00] text-black shadow-md'
                          : 'text-cyan-200 hover:text-white hover:bg-cyan-500/20'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Zoom Controls & Roll Back Close Button */}
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.0))}
                    className="p-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-200 border border-cyan-400/30 transition"
                    title="Zoom In"
                  >
                    <ZoomIn size={16} />
                  </button>
                  <button 
                    onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                    className="p-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-200 border border-cyan-400/30 transition"
                    title="Zoom Out"
                  >
                    <ZoomOut size={16} />
                  </button>
                  <button 
                    onClick={() => setZoomLevel(1)}
                    className="p-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-200 border border-cyan-400/30 transition"
                    title="Reset Zoom"
                  >
                    <RotateCcw size={16} />
                  </button>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="ml-2 flex items-center gap-1.5 bg-rose-500/80 hover:bg-rose-600 text-white font-bold px-4 py-1.5 rounded-xl border border-rose-400/50 shadow-md transition"
                    aria-label="Roll back blueprint"
                  >
                    <X size={16} /> Roll Back Blueprint
                  </button>
                </div>
              </div>

              {/* ---------------------------------------------------- */}
              {/* SCHEMATIC CANVAS AREA (ZOOMABLE) */}
              {/* ---------------------------------------------------- */}
              <div className="relative flex-1 overflow-auto p-6 sm:p-10 flex items-center justify-center">
                <motion.div
                  animate={{ scale: zoomLevel }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="w-full max-w-4xl bg-[#092949]/70 border-2 border-dashed border-cyan-300/40 p-6 rounded-2xl relative shadow-inner space-y-8"
                >
                  
                  {/* Architectural Stamp & Compass Rose */}
                  <div className="absolute top-4 right-4 flex items-center gap-4 opacity-80 pointer-events-none">
                    {/* Compass Rose */}
                    <div className="w-16 h-16 rounded-full border-2 border-cyan-300/60 flex items-center justify-center relative font-bold text-[10px]">
                      <span className="absolute top-1 text-cyan-200">N</span>
                      <span className="absolute bottom-1 text-cyan-200">S</span>
                      <span className="absolute left-1 text-cyan-200">W</span>
                      <span className="absolute right-1 text-cyan-200">E</span>
                      <Compass size={24} className="text-[#ccff00] rotate-45" />
                    </div>

                    {/* Official Engineer Stamp */}
                    <div className="border-2 border-cyan-300 text-cyan-200 p-2 rounded-lg text-[9px] text-center font-mono leading-tight">
                      <div className="font-black uppercase">Licensed Engineer</div>
                      <div>Creaenergy Solar Corp</div>
                      <div className="text-[#ccff00] font-bold mt-0.5">VERIFIED OK</div>
                    </div>
                  </div>

                  {/* SECTION 1: SOLAR PANEL LAYOUT ARRAY */}
                  {(activeTab === 'all' || activeTab === 'panels') && (
                    <div className="border-2 border-cyan-400/60 p-4 rounded-xl bg-black/20 relative">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#ccff00] mb-3">
                        <Sun size={16} /> SECTION A: SOLAR PANEL ARRAY LAYOUT (480 MONOCRYSTALLINE 450W MODULES)
                      </div>
                      
                      {/* Grid representation of solar panels */}
                      <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 p-3 bg-cyan-950/40 rounded-lg border border-cyan-500/30">
                        {Array.from({ length: 36 }).map((_, i) => (
                          <div 
                            key={i} 
                            className="h-7 bg-cyan-600/30 border border-cyan-300/60 rounded flex items-center justify-center text-[8px] font-bold text-cyan-200 hover:bg-[#ccff00] hover:text-black transition cursor-pointer"
                          >
                            P-{i+1}
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-cyan-300/80 mt-2 font-mono">
                        <span>ARRAY AZIMUTH: 195° SOUTH-SOUTHWEST</span>
                        <span>TILT ANGLE: 15° OPTIMAL TILT</span>
                        <span>STRING EFFICIENCY: 22.8%</span>
                      </div>
                    </div>
                  )}

                  {/* SECTION 2: WIRING DIAGRAM */}
                  {(activeTab === 'all' || activeTab === 'wiring') && (
                    <div className="border-2 border-cyan-400/60 p-4 rounded-xl bg-black/20 relative">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#ccff00] mb-3">
                        <Zap size={16} /> SECTION B: HEAVY-GAUGE DC WIRING & DISCONNECT JUNCTION BOX
                      </div>

                      {/* Wiring Diagram Schematic Lines */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-cyan-950/40 rounded-lg border border-cyan-500/30 text-xs">
                        <div className="flex items-center gap-2 bg-cyan-900/60 p-2.5 rounded-lg border border-cyan-400/40">
                          <Zap size={16} className="text-[#ccff00]" />
                          <div>
                            <div className="font-bold">PV String #1</div>
                            <div className="text-[9px] text-cyan-300">600V DC High Current</div>
                          </div>
                        </div>

                        <div className="w-12 h-0.5 bg-[#ccff00] relative flex items-center justify-center">
                          <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping"></span>
                        </div>

                        <div className="flex items-center gap-2 bg-amber-900/60 p-2.5 rounded-lg border border-amber-400/40">
                          <Cpu size={16} className="text-amber-300" />
                          <div>
                            <div className="font-bold">DC Safety Disconnect</div>
                            <div className="text-[9px] text-amber-200">Rapid Shutdown Active</div>
                          </div>
                        </div>

                        <div className="w-12 h-0.5 bg-[#ccff00] relative flex items-center justify-center">
                          <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping"></span>
                        </div>

                        <div className="flex items-center gap-2 bg-emerald-900/60 p-2.5 rounded-lg border border-emerald-400/40">
                          <CheckCircle2 size={16} className="text-emerald-300" />
                          <div>
                            <div className="font-bold">Main Grid Inverter Bay</div>
                            <div className="text-[9px] text-emerald-200">Dual 50kW Utility Feed</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SECTION 3: BATTERY RESERVE & INVERTER POSITION */}
                  {(activeTab === 'all' || activeTab === 'battery' || activeTab === 'inverter') && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Battery Placement */}
                      <div className="border-2 border-cyan-400/60 p-4 rounded-xl bg-black/20">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#ccff00] mb-2">
                          <Battery size={16} /> SECTION C: TESLA POWERWALL 3 BATTERY BANK
                        </div>
                        <div className="p-3 bg-cyan-950/40 rounded-lg border border-cyan-500/30 text-xs space-y-1.5">
                          <div className="flex justify-between font-bold">
                            <span>RESERVE CAPACITY:</span>
                            <span className="text-[#ccff00]">108 kWh Lithium Iron</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-cyan-300">
                            <span>AUTONOMY DURATION:</span>
                            <span>24 Hours Uninterrupted</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-cyan-300">
                            <span>ISLANDING SWITCH:</span>
                            <span>Sub-10ms Auto Transfer</span>
                          </div>
                        </div>
                      </div>

                      {/* Inverter Position */}
                      <div className="border-2 border-cyan-400/60 p-4 rounded-xl bg-black/20">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#ccff00] mb-2">
                          <Cpu size={16} /> SECTION D: SMART INVERTER & NET METERING
                        </div>
                        <div className="p-3 bg-cyan-950/40 rounded-lg border border-cyan-500/30 text-xs space-y-1.5">
                          <div className="flex justify-between font-bold">
                            <span>INVERTER TYPE:</span>
                            <span className="text-[#ccff00]">Smart Hybrid Micro-Array</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-cyan-300">
                            <span>EFFICIENCY RATING:</span>
                            <span>99.4% CEC Rated</span>
                          </div>
                          <div className="flex justify-between text-[10px] text-cyan-300">
                            <span>GRID INTERFACE:</span>
                            <span>Bi-Directional Smart Meter</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                </motion.div>
              </div>

              {/* ---------------------------------------------------- */}
              {/* BLUEPRINT FOOTER TITLE BLOCK */}
              {/* ---------------------------------------------------- */}
              <div className="p-4 bg-[#072442]/90 border-t border-cyan-400/30 flex flex-wrap items-center justify-between gap-4 text-[10px] text-cyan-300/80 font-mono">
                <div>
                  <span className="font-bold text-white">PROJECT:</span> CREAENERGY COMMERCIAL SOLAR EXPANSION
                </div>
                <div>
                  <span className="font-bold text-white">DRAWN BY:</span> ALICIA GREEN, CHIEF ENGINEER
                </div>
                <div>
                  <span className="font-bold text-white">DATE:</span> OCT 24, 2026
                </div>
                <div className="text-[#ccff00] font-bold border border-[#ccff00]/40 px-2 py-0.5 rounded">
                  SHEET 01 OF 04
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
