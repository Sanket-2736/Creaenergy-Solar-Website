import { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, Shield, ArrowRight } from 'lucide-react';

const EXPERTS = [
  {
    name: "Alicia Green",
    role: "Chief Solar Engineer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
    bio: "Designs high-efficiency photovoltaic systems tailored for maximum energy output and long-term sustainability. Over 12 years leading renewable projects worldwide."
  },
  {
    name: "Marcus Vance",
    role: "Head of Grid Integration",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80",
    bio: "Specializes in smart grid infrastructure and battery storage synchronization to guarantee 99.99% system uptime for commercial facilities."
  },
  {
    name: "Elena Rostova",
    role: "Sustainability Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
    bio: "Oversees environmental compliance, carbon credit offset optimization, and clean energy transition strategy for clients."
  }
];

export default function MeetExperts() {
  const [selectedExpertIndex, setSelectedExpertIndex] = useState(0);
  const activeExpert = EXPERTS[selectedExpertIndex];

  return (
    <section id="experts" className="py-12 sm:py-20 pb-28">
      <div className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Images Masonry/Grid */}
          <div className="flex gap-4 h-full">
            <div className="flex flex-col gap-4 w-[42%]">
              <img 
                src="https://images.unsplash.com/photo-1542317148-8b4bdccb33ea?auto=format&fit=crop&q=80" 
                alt="Solar panels snow" 
                className="w-full h-44 object-cover rounded-3xl border border-white/10 shadow-lg hover:scale-[1.02] transition" 
              />
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80" 
                alt="Solar panels field" 
                className="w-full h-36 object-cover rounded-3xl border border-white/10 shadow-lg hover:scale-[1.02] transition" 
              />
              <img 
                src="https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80" 
                alt="Solar lake" 
                className="w-full h-48 object-cover rounded-3xl border border-white/10 shadow-lg hover:scale-[1.02] transition" 
              />
            </div>
            <div className="w-[58%]">
              <img 
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80" 
                alt="Large solar field" 
                className="w-full h-full min-h-[420px] object-cover rounded-3xl border border-white/10 shadow-xl hover:scale-[1.01] transition" 
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center gap-8">
            <div className="flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5 w-fit">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00]"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ccff00]">Meet Experts</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
              Passionate People<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                Behind Your Solar Grid
              </span>
            </h2>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-md">
              Our multidisciplinary engineering team combines technical precision and passion to deliver the world's finest solar innovations.
            </p>

            {/* Team Selection Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {EXPERTS.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedExpertIndex(idx)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition shrink-0 ${
                    idx === selectedExpertIndex 
                      ? 'bg-[#ccff00] text-black shadow-md' 
                      : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <img src={exp.image} alt={exp.name} className="w-5 h-5 rounded-full object-cover" />
                  {exp.name}
                </button>
              ))}
            </div>

            {/* Expert Card */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 max-w-lg shadow-2xl relative overflow-hidden">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={activeExpert.image} 
                  alt={activeExpert.name} 
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#ccff00] shadow-md" 
                />
                <div>
                  <h3 className="font-bold text-xl text-white">{activeExpert.name}</h3>
                  <p className="text-xs text-[#ccff00] font-semibold mt-0.5">{activeExpert.role}</p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                "{activeExpert.bio}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-4 text-gray-400">
                  <a href="#" className="hover:text-[#ccff00] transition"><Facebook size={18} /></a>
                  <a href="#" className="hover:text-[#ccff00] transition"><Twitter size={18} /></a>
                  <a href="#" className="hover:text-[#ccff00] transition"><Instagram size={18} /></a>
                  <a href="#" className="hover:text-[#ccff00] transition"><Linkedin size={18} /></a>
                </div>

                <a href="#contact" className="flex items-center gap-1 text-xs font-bold text-white hover:text-[#ccff00] transition">
                  Contact Team <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
