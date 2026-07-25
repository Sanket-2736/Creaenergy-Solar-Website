import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Sparkles, ArrowUpRight, Calculator, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Residential Solar',
    message: ''
  });
  const [monthlyBill, setMonthlyBill] = useState(250);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: 'Residential Solar', message: '' });
    }, 5000);
  };

  // Solar Savings Calculation Estimate
  const estimatedSavingsYearly = Math.round(monthlyBill * 12 * 0.75);

  return (
    <section id="contact-section" className="py-12 sm:py-20">
      <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 sm:p-10 lg:p-14 shadow-2xl relative overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#ccff00]/10 blur-[130px] pointer-events-none"></div>

        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-14 max-w-2xl mx-auto">
          <div className="flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5 w-fit">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#ccff00]">Contact Us</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
            Ready to Transition to<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] via-emerald-300 to-white">
              Clean Solar Energy?
            </span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Have questions or want a customized solar estimate for your home or business? Get in touch with our certified solar engineers today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Contact Info & Solar Calculator */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Quick Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4 hover:border-[#ccff00]/40 transition group">
                <div className="w-12 h-12 rounded-xl bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                  <Phone size={22} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase">Phone Consultation</div>
                  <div className="text-white font-bold text-sm sm:text-base mt-0.5">+1 (800) 555-SOLAR</div>
                  <div className="text-[11px] text-[#ccff00]">Toll-Free 24/7 Support</div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4 hover:border-[#ccff00]/40 transition group">
                <div className="w-12 h-12 rounded-xl bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase">Email Support</div>
                  <div className="text-white font-bold text-sm sm:text-base mt-0.5">contact@creaenergy.com</div>
                  <div className="text-[11px] text-[#ccff00]">Response within 2 hours</div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4 hover:border-[#ccff00]/40 transition group">
                <div className="w-12 h-12 rounded-xl bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                  <MapPin size={22} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase">Headquarters</div>
                  <div className="text-white font-bold text-sm sm:text-base mt-0.5">100 Solar Way, Suite 400</div>
                  <div className="text-[11px] text-gray-400">Silicon Valley, CA 94025</div>
                </div>
              </div>
            </div>

            {/* Interactive Solar Savings Calculator Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/15 p-6 rounded-3xl backdrop-blur-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-[#ccff00] font-bold text-sm">
                  <Calculator size={18} />
                  <span>Instant Solar Savings Estimator</span>
                </div>
                <span className="text-[10px] bg-[#ccff00] text-black px-2 py-0.5 rounded-full font-extrabold uppercase">Live Estimate</span>
              </div>

              <label className="block text-xs font-semibold text-gray-300 mb-2">
                Average Monthly Electricity Bill: <span className="text-[#ccff00] font-bold text-base">${monthlyBill}</span>
              </label>

              <input 
                type="range" 
                min="50" 
                max="1000" 
                step="25"
                value={monthlyBill} 
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00] mb-6"
              />

              <div className="bg-black/60 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-gray-400 font-semibold uppercase">Estimated Annual Savings</div>
                  <div className="text-2xl font-extrabold text-[#ccff00] mt-0.5">${estimatedSavingsYearly.toLocaleString()} / year</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-gray-400 font-semibold uppercase">25-Yr Total Offset</div>
                  <div className="text-lg font-bold text-white mt-0.5">${(estimatedSavingsYearly * 25).toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 bg-white/5 border border-white/15 p-6 sm:p-10 rounded-3xl backdrop-blur-xl shadow-2xl">
            <h3 className="text-2xl font-extrabold text-white mb-2">Schedule Free Solar Assessment</h3>
            <p className="text-xs sm:text-sm text-gray-400 mb-8">
              Fill out the form below to receive a custom 3D solar layout design & zero-down proposal.
            </p>

            {submitted ? (
              <div className="bg-[#ccff00]/10 border border-[#ccff00]/40 p-8 rounded-2xl text-center flex flex-col items-center gap-4 animate-in fade-in zoom-in">
                <CheckCircle2 size={48} className="text-[#ccff00]" />
                <h4 className="text-xl font-bold text-white">Inquiry Submitted Successfully!</h4>
                <p className="text-sm text-gray-300 max-w-md">
                  Thank you for reaching out to Creaenergy. Our senior solar engineer will review your property parameters and contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ccff00] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ccff00] transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ccff00] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Service Interested In</label>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ccff00] transition cursor-pointer"
                    >
                      <option value="Residential Solar" className="bg-gray-900">Residential Solar Installation</option>
                      <option value="Commercial Infrastructure" className="bg-gray-900">Commercial & Industrial Solar</option>
                      <option value="Battery Storage" className="bg-gray-900">Smart Battery Backup Systems</option>
                      <option value="Solar Maintenance" className="bg-gray-900">System Audit & Maintenance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Project Notes / Property Address</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your roof orientation, energy goals, or specific solar requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ccff00] transition resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-400 my-1">
                  <ShieldCheck size={16} className="text-[#ccff00]" />
                  Your information is kept 100% confidential. No spam guaranteed.
                </div>

                <button 
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-[#ccff00] text-black py-4 px-8 rounded-2xl font-extrabold text-sm sm:text-base hover:bg-white transition shadow-[0_0_25px_rgba(204,255,0,0.3)] group cursor-pointer"
                >
                  Request Solar Proposal 
                  <Send size={18} className="group-hover:translate-x-1 transition duration-200" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
