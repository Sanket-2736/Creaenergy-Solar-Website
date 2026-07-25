import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  MapPin, 
  Calendar, 
  User, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Zap, 
  FileText, 
  Search
} from 'lucide-react';

export interface ProjectNote {
  id: string;
  title: string;
  category: string;
  status: 'Completed' | 'In Progress' | 'Scheduled' | 'Under Review' | 'Action Needed';
  engineer: string;
  location: string;
  timeline: string;
  description: string;
  details: string[];
  noteColor: 'yellow' | 'blue' | 'green' | 'pink' | 'amber' | 'purple';
  pinColor: 'red' | 'blue' | 'yellow' | 'green' | 'silver' | 'purple';
  rotation: number; // e.g. -4, 3, -5, 6
  priority: 'High' | 'Medium' | 'Standard';
  tape?: boolean;
}

const PROJECT_NOTES: ProjectNote[] = [
  {
    id: 'note-1',
    title: 'Site Inspection & Sun Path',
    category: 'Assessment',
    status: 'Completed',
    engineer: 'Alicia Green',
    location: 'Silicon Valley Campus - Roof Tech-B',
    timeline: 'Completed Oct 14, 2026',
    description: 'Detailed drone 3D spatial scan performed. Maximum solar irradiance confirmed at 1,850 kWh/m²/year with zero winter shading.',
    details: ['Structural integrity load test passed', 'Sun azimuth angle: 195° S-SW', 'Zero obstruction clearance verified'],
    noteColor: 'yellow',
    pinColor: 'red',
    rotation: -3,
    priority: 'High'
  },
  {
    id: 'note-2',
    title: 'Roof Layout & LiDAR CAD',
    category: 'Engineering',
    status: 'Completed',
    engineer: 'Marcus Vance',
    location: 'Residential Phase 4, Bay Area',
    timeline: 'Approved Oct 18, 2026',
    description: 'Precision CAD model generated for 480 Monocrystalline 450W solar panels with 15° optimal pitch tilt mounts.',
    details: ['3D CAD layout synced to grid inverter', 'Wind uplift rating: 140 mph withstand', 'Wiring conduit path finalized'],
    noteColor: 'blue',
    pinColor: 'blue',
    rotation: 4,
    priority: 'Standard'
  },
  {
    id: 'note-3',
    title: 'Installation Phase 2',
    category: 'Construction',
    status: 'In Progress',
    engineer: 'Elena Rostova',
    location: 'GreenTech Logistics Hub',
    timeline: 'Oct 20 - Nov 05, 2026',
    description: 'Mounting rack ballast framework deployed. Currently running main DC heavy-gauge copper conduits to central inverter bay.',
    details: ['320 / 480 panels mounted', 'String inverter cabling 70% done', 'Safety line anchors double-inspected'],
    noteColor: 'green',
    pinColor: 'green',
    rotation: -4,
    priority: 'High',
    tape: true
  },
  {
    id: 'note-4',
    title: 'Customer Feedback Audit',
    category: 'Quality Assurance',
    status: 'Completed',
    engineer: 'Sophia Martinez',
    location: 'Palo Alto Commercial Complex',
    timeline: 'Verified Oct 22, 2026',
    description: 'Client reported 84% utility bill drop in first month post-activation. System operating at 99.4% peak efficiency rating.',
    details: ['Client Satisfaction Score: 5.0 / 5.0', 'Zero net-metering discrepancies', 'Smart app notification setup active'],
    noteColor: 'pink',
    pinColor: 'silver',
    rotation: 5,
    priority: 'Standard'
  },
  {
    id: 'note-5',
    title: 'Gov Subsidy & Tax Credit',
    category: 'Regulatory',
    status: 'Under Review',
    engineer: 'David Chen',
    location: 'State Utility Regulatory Office',
    timeline: 'Filing Deadline Nov 15, 2026',
    description: 'Federal 30% Investment Tax Credit (ITC) & State Clean Energy rebate paperwork prepared and submitted to commission.',
    details: ['30% Federal ITC Claim Form #5695', 'State Solar Renewable Energy Credit (SREC)', '$42,500 total estimated rebate'],
    noteColor: 'amber',
    pinColor: 'purple',
    rotation: -2,
    priority: 'High'
  },
  {
    id: 'note-6',
    title: 'Comprehensive Energy Audit',
    category: 'Analysis',
    status: 'Completed',
    engineer: 'Alicia Green',
    location: 'Apex Medical Facility Grid',
    timeline: 'Oct 10, 2026',
    description: 'Thermal imaging scan completed across all breaker panels. Micro-inverters showing optimal thermal dissipation under full peak load.',
    details: ['Peak load handling: 120 kW', 'Thermal hotspots: NONE detected', 'Power factor reading: 0.99 (Ideal)'],
    noteColor: 'purple',
    pinColor: 'yellow',
    rotation: 3,
    priority: 'Standard'
  },
  {
    id: 'note-7',
    title: 'Bi-Annual Maintenance',
    category: 'Service',
    status: 'Scheduled',
    engineer: 'Marcus Vance',
    location: 'North Bay Solar Farm',
    timeline: 'Scheduled Nov 28, 2026',
    description: 'Scheduled robotic panel washing and anti-reflective coating check. High-voltage DC breaker torque testing on array #4.',
    details: ['Robotic panel washing crew booked', 'Inverter firmware update v4.2.1', 'Battery electrolyte level check'],
    noteColor: 'yellow',
    pinColor: 'red',
    rotation: -5,
    priority: 'Standard'
  },
  {
    id: 'note-8',
    title: '25-Yr Performance Guarantee',
    category: 'Legal / Warranty',
    status: 'Completed',
    engineer: 'Elena Rostova',
    location: 'Global Operations Headquarters',
    timeline: 'Active through 2051',
    description: 'Comprehensive 25-Year Linear Power Warranty backed by Tier-1 manufacturer guarantee. Includes 24/7 automated monitoring coverage.',
    details: ['90% power output guaranteed at Year 10', '80% power output guaranteed at Year 25', 'Zero-cost replacement clause included'],
    noteColor: 'green',
    pinColor: 'silver',
    rotation: 2,
    priority: 'High'
  },
  {
    id: 'note-9',
    title: 'Battery Reserve Sync',
    category: 'Storage',
    status: 'Action Needed',
    engineer: 'David Chen',
    location: 'High-Tech Manufacturing Plant',
    timeline: 'Urgent — Target Nov 02, 2026',
    description: 'Integrating 4x Tesla Powerwall 3 industrial battery stacks with automatic grid islanding switch for zero-downtime hospital backup.',
    details: ['108 kWh backup capacity', 'Response time: < 10 milliseconds', 'Smart load shedding logic enabled'],
    noteColor: 'pink',
    pinColor: 'purple',
    rotation: -3,
    priority: 'High',
    tape: true
  }
];

// Color styling mappings for notes
const NOTE_COLOR_MAP = {
  yellow: {
    bg: 'bg-[#fffab3]',
    border: 'border-[#ebd96e]',
    text: 'text-gray-900',
    badge: 'bg-amber-200/80 text-amber-900 border-amber-300',
    shadow: 'rgba(217, 167, 0, 0.25)'
  },
  blue: {
    bg: 'bg-[#dcf2ff]',
    border: 'border-[#a8daf7]',
    text: 'text-gray-900',
    badge: 'bg-sky-200/80 text-sky-900 border-sky-300',
    shadow: 'rgba(2, 132, 199, 0.25)'
  },
  green: {
    bg: 'bg-[#d9f9e2]',
    border: 'border-[#a6e6b8]',
    text: 'text-gray-900',
    badge: 'bg-emerald-200/80 text-emerald-900 border-emerald-300',
    shadow: 'rgba(22, 163, 74, 0.25)'
  },
  pink: {
    bg: 'bg-[#ffdce5]',
    border: 'border-[#f7b0c2]',
    text: 'text-gray-900',
    badge: 'bg-rose-200/80 text-rose-900 border-rose-300',
    shadow: 'rgba(225, 29, 72, 0.25)'
  },
  amber: {
    bg: 'bg-[#ffedd5]',
    border: 'border-[#fcd34d]',
    text: 'text-gray-900',
    badge: 'bg-orange-200/80 text-orange-900 border-orange-300',
    shadow: 'rgba(234, 88, 12, 0.25)'
  },
  purple: {
    bg: 'bg-[#f3e8ff]',
    border: 'border-[#d8b4fe]',
    text: 'text-gray-900',
    badge: 'bg-purple-200/80 text-purple-900 border-purple-300',
    shadow: 'rgba(147, 51, 234, 0.25)'
  }
};

const PIN_COLOR_MAP = {
  red: 'from-red-400 via-red-600 to-red-950 shadow-red-900/50',
  blue: 'from-cyan-400 via-blue-600 to-blue-950 shadow-blue-900/50',
  yellow: 'from-amber-300 via-yellow-500 to-amber-900 shadow-yellow-900/50',
  green: 'from-emerald-400 via-green-600 to-green-950 shadow-green-900/50',
  silver: 'from-slate-200 via-slate-400 to-slate-800 shadow-slate-900/50',
  purple: 'from-purple-300 via-purple-600 to-purple-950 shadow-purple-900/50'
};

export default function CorkBoard() {
  const [selectedNote, setSelectedNote] = useState<ProjectNote | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Handle ESC key press for closing modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNote(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredNotes = PROJECT_NOTES.filter(note => {
    const matchesFilter = activeFilter === 'All' || note.status === activeFilter;
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.engineer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="corkboard-section" className="py-16 sm:py-24 relative overflow-hidden text-white select-none">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[#ccff00]/5 blur-[160px] pointer-events-none rounded-full"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5 w-fit mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ccff00]">Interactive Project Desk</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Solar Operations <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-emerald-300">Cork Board</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
              Pinpoint live solar engineering updates, site audits, and government subsidy progress pinned straight from our field engineers.
            </p>
          </div>

          {/* Controls: Filter Tabs & Search */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 md:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text"
                placeholder="Search notes or engineer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#ccff00] transition"
              />
            </div>

            {/* Status Filter Buttons */}
            <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/10 p-1 rounded-full text-xs overflow-x-auto">
              {['All', 'Completed', 'In Progress', 'Action Needed'].map((status) => (
                <button
                  key={status}
                  onClick={() => setActiveFilter(status)}
                  className={`px-3 py-1.5 rounded-full font-semibold transition whitespace-nowrap ${
                    activeFilter === status 
                      ? 'bg-[#ccff00] text-black shadow-md' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* REALISTIC CORK BOARD FRAME */}
        {/* ---------------------------------------------------- */}
        <div className="relative rounded-[2.5rem] p-4 sm:p-8 lg:p-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-[#1e110a] bg-gradient-to-b from-[#4a2e1b] via-[#382112] to-[#26150a]">
          
          {/* Beveled Wooden Frame Inner Shadow & Brass Nails */}
          <div className="absolute inset-0 rounded-[2.2rem] border-[12px] sm:border-[18px] border-[#2c190e] shadow-[inset_0_0_25px_rgba(0,0,0,0.8)] pointer-events-none z-20">
            {/* Wooden Grain Texture simulation overlay */}
            <div className="absolute inset-0 opacity-25 mix-blend-overlay bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            {/* Metallic Corner Braces */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-amber-600/60 rounded-tl-lg"></div>
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-amber-600/60 rounded-tr-lg"></div>
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-amber-600/60 rounded-bl-lg"></div>
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-amber-600/60 rounded-br-lg"></div>
          </div>

          {/* Authentic Natural Cork Texture Surface */}
          <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] rounded-[1.6rem] overflow-hidden p-6 sm:p-10 bg-[#bd8b52] border border-[#7a532a] shadow-[inset_0_4px_30px_rgba(0,0,0,0.5)]">
            
            {/* Realistic Cork Texture Gradients */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-90"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 30%, rgba(138, 88, 40, 0.4) 0%, transparent 40%),
                  radial-gradient(circle at 80% 70%, rgba(94, 57, 22, 0.5) 0%, transparent 40%),
                  radial-gradient(circle at 50% 50%, rgba(189, 139, 82, 0.8) 0%, transparent 100%),
                  repeating-radial-gradient(circle at 10% 10%, rgba(77, 44, 15, 0.12) 0, rgba(77, 44, 15, 0.12) 2px, transparent 2px, transparent 6px)
                `
              }}
            ></div>

            {/* Cork Board Title Branding Stamp */}
            <div className="absolute top-4 left-6 sm:top-6 sm:left-10 opacity-30 select-none pointer-events-none">
              <div className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[#42250d] font-mono border-2 border-dashed border-[#42250d] p-2 rounded-lg rotate-[-2deg]">
                Creaenergy Solar Grid Operations
              </div>
            </div>

            {/* Desktop / Responsive Layout of Sticky Notes */}
            <div className="relative w-full h-full min-h-[540px] sm:min-h-[600px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 items-start justify-items-center py-4">
              
              {filteredNotes.length === 0 ? (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center text-[#4a2d16]">
                  <FileText size={48} className="mb-3 opacity-60 animate-bounce" />
                  <p className="font-bold text-lg">No matching project notes found.</p>
                  <p className="text-xs opacity-75">Try selecting a different filter or clearing search.</p>
                </div>
              ) : (
                filteredNotes.map((note, index) => {
                  const style = NOTE_COLOR_MAP[note.noteColor];
                  const pinClass = PIN_COLOR_MAP[note.pinColor];

                  return (
                    <motion.div
                      key={note.id}
                      layoutId={`note-card-${note.id}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`Project Note: ${note.title}. Status: ${note.status}. Click to open details.`}
                      onClick={() => setSelectedNote(note)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNote(note);
                        }
                      }}
                      initial={{ opacity: 0, scale: 0.8, rotate: note.rotation * 2 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        rotate: note.rotation,
                        y: [0, -3, 0, 3, 0] // Gentle periodic float
                      }}
                      transition={{
                        opacity: { duration: 0.3 },
                        scale: { duration: 0.3 },
                        rotate: { type: 'spring', stiffness: 200, damping: 15 },
                        y: {
                          duration: 4 + (index % 3),
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.4
                        }
                      }}
                      whileHover={{
                        scale: 1.06,
                        y: -12,
                        rotate: note.rotation > 0 ? note.rotation + 2 : note.rotation - 2,
                        zIndex: 30,
                        transition: { duration: 0.2, ease: 'easeOut' }
                      }}
                      whileTap={{ scale: 0.97 }}
                      className={`relative w-full max-w-[310px] sm:max-w-[320px] p-5 rounded-2xl border-t-2 border-l-2 ${style.bg} ${style.border} ${style.text} shadow-[0_12px_25px_-5px_rgba(0,0,0,0.4)] cursor-pointer group focus:outline-none focus:ring-4 focus:ring-[#ccff00]`}
                      style={{
                        boxShadow: `0 14px 28px -6px ${style.shadow}, 0 8px 16px -4px rgba(0,0,0,0.3)`
                      }}
                    >
                      {/* Realistic Push Pin */}
                      <motion.div 
                        className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
                        whileHover={{
                          rotate: [-5, 5, -5, 5, 0],
                          transition: { duration: 0.4 }
                        }}
                      >
                        {/* Metallic Pin Head */}
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${pinClass} border border-white/40 shadow-md relative flex items-center justify-center`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-white/70 absolute top-1 left-1"></div>
                        </div>
                        {/* Pin Shadow on Note */}
                        <div className="w-2 h-1 bg-black/40 rounded-full blur-[1px] mt-0.5"></div>
                      </motion.div>

                      {/* Optional Tape Strip Effect for varied realism */}
                      {note.tape && (
                        <div className="absolute -top-3 left-6 w-16 h-5 bg-white/40 backdrop-blur-[1px] border-y border-white/50 rotate-[-12deg] shadow-sm pointer-events-none"></div>
                      )}

                      {/* Paper Texture Ruled Lines */}
                      <div 
                        className="absolute inset-0 rounded-2xl pointer-events-none opacity-20"
                        style={{
                          backgroundImage: `repeating-linear-gradient(transparent, transparent 23px, #000 24px)`
                        }}
                      ></div>

                      {/* Card Content Header */}
                      <div className="flex justify-between items-start gap-2 mb-3 relative z-10 pt-1">
                        <span className="text-[10px] font-mono uppercase font-bold tracking-wider opacity-70">
                          #{note.category}
                        </span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${style.badge}`}>
                          {note.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-extrabold text-base sm:text-lg leading-tight mb-2 tracking-tight line-clamp-2">
                        {note.title}
                      </h3>

                      {/* Brief Excerpt */}
                      <p className="text-xs text-gray-800 leading-relaxed line-clamp-2 mb-4 font-medium opacity-90">
                        {note.description}
                      </p>

                      {/* Footer Info */}
                      <div className="flex items-center justify-between pt-3 border-t border-black/10 text-[11px] font-semibold opacity-80">
                        <span className="flex items-center gap-1">
                          <User size={12} className="text-gray-700" /> {note.engineer}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-[10px] bg-black/5 px-2 py-0.5 rounded-md">
                          <Calendar size={10} /> {note.timeline.split(' ')[0]}
                        </span>
                      </div>

                      {/* Dog-ear Corner Effect */}
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-gradient-to-bl from-black/20 via-black/5 to-transparent rounded-br-2xl pointer-events-none"></div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* EXPANDED PAPER CARD MODAL (ON CLICK) */}
        {/* ---------------------------------------------------- */}
        <AnimatePresence>
          {selectedNote && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Blurred Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedNote(null)}
                className="absolute inset-0 bg-black/75 backdrop-blur-md"
              />

              {/* Unfolded Detailed Paper Card */}
              <motion.div
                layoutId={`note-card-${selectedNote.id}`}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className={`relative w-full max-w-2xl p-6 sm:p-10 rounded-3xl border-2 ${NOTE_COLOR_MAP[selectedNote.noteColor].bg} ${NOTE_COLOR_MAP[selectedNote.noteColor].border} ${NOTE_COLOR_MAP[selectedNote.noteColor].text} shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] z-10 overflow-hidden text-left`}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedNote(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-black/10 hover:bg-black/20 transition text-gray-900 focus:outline-none focus:ring-2 focus:ring-black"
                  aria-label="Close details modal"
                >
                  <X size={22} />
                </button>

                {/* Top Badge & Priority Tag */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full border ${NOTE_COLOR_MAP[selectedNote.noteColor].badge}`}>
                    {selectedNote.status}
                  </span>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider bg-black/10 px-3 py-1 rounded-full">
                    Category: {selectedNote.category}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${selectedNote.priority === 'High' ? 'bg-rose-500 text-white' : 'bg-black/10 text-gray-800'}`}>
                    {selectedNote.priority} Priority
                  </span>
                </div>

                {/* Title */}
                <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
                  {selectedNote.title}
                </h3>

                {/* Full Description */}
                <p className="text-sm sm:text-base leading-relaxed mb-6 font-medium text-gray-800 bg-white/40 border border-black/5 p-4 rounded-2xl backdrop-blur-sm">
                  {selectedNote.description}
                </p>

                {/* Technical Bullet Points */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase font-bold tracking-wider text-gray-700 mb-3">
                    Project Verification Checkpoints:
                  </h4>
                  <ul className="space-y-2">
                    {selectedNote.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-800">
                        <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Metadata Footer */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-black/10 text-xs font-semibold">
                  <div className="flex items-center gap-2 bg-white/30 p-3 rounded-xl">
                    <User size={16} className="text-gray-700 shrink-0" />
                    <div>
                      <div className="text-[10px] opacity-70 uppercase font-mono">Lead Engineer</div>
                      <div className="font-bold text-gray-900">{selectedNote.engineer}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-white/30 p-3 rounded-xl">
                    <MapPin size={16} className="text-gray-700 shrink-0" />
                    <div>
                      <div className="text-[10px] opacity-70 uppercase font-mono">Location</div>
                      <div className="font-bold text-gray-900 truncate">{selectedNote.location}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-white/30 p-3 rounded-xl">
                    <Calendar size={16} className="text-gray-700 shrink-0" />
                    <div>
                      <div className="text-[10px] opacity-70 uppercase font-mono">Timeline</div>
                      <div className="font-bold text-gray-900">{selectedNote.timeline}</div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setSelectedNote(null)}
                    className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-md transition"
                  >
                    Close Project Note
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
