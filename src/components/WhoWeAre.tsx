import { ArrowUpRight, Award, Leaf, Zap, Clock, Star, ShieldCheck } from 'lucide-react';

export default function WhoWeAre() {
  const features = [
    { 
      icon: Award, 
      title: "Certified Experts", 
      desc: "Experienced solar engineers and licensed technicians handling every step of your installation." 
    },
    { 
      icon: Leaf, 
      title: "Eco-Friendly Systems", 
      desc: "Environmentally conscious and ultra-efficient solar panel architectures." 
    },
    { 
      icon: Zap, 
      title: "Seamless Installation", 
      desc: "Hassle-free process from spatial assessment to grid activation." 
    },
    { 
      icon: Clock, 
      title: "Long-Term Savings", 
      desc: "Drastically reduce utility bills and maximize long-term energy independence." 
    }
  ];

  return (
    <section id="whoweare" className="py-12 sm:py-20">
      <div className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image Stack */}
          <div className="flex flex-col gap-4 relative">
            <img 
              src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80" 
              alt="Solar village" 
              className="w-[85%] h-56 object-cover rounded-3xl self-end border border-white/10 shadow-lg hover:scale-[1.02] transition duration-300" 
            />
            <img 
              src="https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80" 
              alt="Lake solar" 
              className="w-[90%] h-64 object-cover rounded-3xl z-10 -mt-12 border-4 border-black/80 shadow-2xl hover:scale-[1.02] transition duration-300" 
            />
            <img 
              src="https://images.unsplash.com/photo-1542317148-8b4bdccb33ea?auto=format&fit=crop&q=80" 
              alt="Snow mountain solar" 
              className="w-[70%] h-40 object-cover rounded-3xl -mt-10 self-end border border-white/10 shadow-lg hover:scale-[1.02] transition duration-300" 
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col items-start gap-8">
            <div className="flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5 w-fit">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00] animate-ping"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ccff00]">Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              We provide sustainable and affordable solar energy solutions to power homes{' '}
              <span className="text-gray-400 font-normal">
                and commercial enterprises, driving down energy costs while protecting planet Earth.
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-6">
              <button className="flex items-center gap-2 bg-[#ccff00] text-black px-6 py-3 rounded-full font-bold hover:bg-white transition shadow-lg group">
                Read More About Us 
                <span className="bg-black text-white group-hover:bg-black group-hover:text-[#ccff00] p-1 rounded-full transition">
                  <ArrowUpRight size={16} />
                </span>
              </button>

              <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm">
                <div className="flex -space-x-3">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&q=80" className="w-10 h-10 rounded-full border-2 border-black object-cover" alt="Customer" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&q=80" className="w-10 h-10 rounded-full border-2 border-black object-cover" alt="Customer" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&q=80" className="w-10 h-10 rounded-full border-2 border-black object-cover" alt="Customer" />
                </div>
                <div className="flex flex-col">
                  <div className="flex text-[#ccff00] gap-0.5">
                    <Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/>
                  </div>
                  <span className="text-xs font-bold mt-0.5 text-gray-200">500+ Happy Customers</span>
                </div>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-4">
              {features.map((f, idx) => (
                <div key={idx} className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-3xl transition duration-300 backdrop-blur-sm group">
                  <div className="w-12 h-12 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-center mb-4 text-[#ccff00] group-hover:scale-110 transition">
                    <f.icon strokeWidth={1.5} size={24} />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">{f.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
