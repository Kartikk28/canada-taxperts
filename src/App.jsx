import React, { useMemo, useState } from "react";
import {
  Building2, Calculator, CheckCircle2, ChevronDown,
  ClipboardList, FileText, Globe, MapPin, ShieldCheck, 
  Sparkles, BookOpen, Download, GraduationCap, Info, Phone
} from "lucide-react";

export default function App() {
  const [activeStudent, setActiveStudent] = useState(false);
  const [openService, setOpenService] = useState(null);

  const services = useMemo(() => [
    { 
      title: "Personal Taxes", 
      desc: "Optimized filing for T4, RRSP, and investments.", 
      details: "We analyze your slips to ensure you claim every possible credit, including the Climate Action Incentive and Ontario Trillium Benefit.",
      icon: FileText, color: "text-blue-500" 
    },
    { 
      title: "Corporate Tax", 
      desc: "T2 filings and year-end compliance.", 
      details: "Full preparation of financial statements and corporate returns to keep your Ontario business CRA-compliant and tax-efficient.",
      icon: Building2, color: "text-indigo-400" 
    },
    { 
      title: "Bookkeeping", 
      desc: "Monthly reconciliation for small businesses.", 
      details: "Digital tracking of your expenses and revenue, making your year-end filing effortless and accurate.",
      icon: ClipboardList, color: "text-purple-400" 
    },
    { 
      title: "GST/HST Returns", 
      desc: "Accurate filing for Ontario registrants.", 
      details: "Whether you file monthly, quarterly, or annually, we handle the calculations to maximize your ITCs.",
      icon: Calculator, color: "text-emerald-400" 
    },
    { 
      title: "Non-Resident", 
      desc: "Section 216 and rental income treaties.", 
      details: "Specialized filing for those living abroad with Canadian income sources or property investments.",
      icon: Globe, color: "text-orange-400" 
    },
    { 
      title: "CRA Audit Support", 
      desc: "Professional representation.", 
      details: "If the CRA requests more info, we organize your documents and communicate with them on your behalf.",
      icon: ShieldCheck, color: "text-red-400" 
    },
  ], []);

  return (
    <div className="min-h-screen bg-[#0a0c10] text-white selection:bg-blue-600 font-sans">
      <Navbar />

      <main className="pt-32">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 py-20 text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full" />
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 relative z-10 leading-[0.9]">
            Digital taxes for <br/>
            <span className="text-blue-500">the modern life.</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 font-medium relative z-10">
            Professional Ontario-wide tax filing from home. Secure, fast, and 100% digital.
          </p>
          <div className="flex justify-center gap-4 relative z-10 mb-20">
            <a href="#contact" className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20">Start Filing</a>
          </div>

          {/* IMAGE 1: MAIN HERO - High-end workspace */}
          <div className="relative max-w-5xl mx-auto mt-12 px-4 group">
            <div className="absolute -inset-1 bg-blue-500/20 rounded-[3.5rem] blur-2xl group-hover:bg-blue-500/30 transition duration-500"></div>
            <div className="relative bg-[#161b22] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl aspect-[21/9]">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Modern Financial Dashboard" 
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent"></div>
            </div>
          </div>
        </section>

        {/* SERVICES BENTO GRID */}
        <section id="services" className="max-w-7xl mx-auto px-4 py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((s, i) => (
                <div 
                  key={i} 
                  onClick={() => setOpenService(openService === i ? null : i)}
                  className={`group cursor-pointer bg-[#161b22] p-8 rounded-[2.5rem] border border-white/5 transition-all duration-500 ${openService === i ? 'ring-2 ring-blue-500 shadow-2xl shadow-blue-500/10' : 'hover:border-blue-500/30'}`}
                >
                  <div className={`w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 ${s.color}`}>
                    <s.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-black mb-2 flex justify-between items-center text-white">
                    {s.title} <ChevronDown size={18} className={`transition-transform ${openService === i ? 'rotate-180' : ''}`} />
                  </h3>
                  <p className="text-slate-400 text-sm font-bold">{s.desc}</p>
                  {openService === i && (
                    <div className="pt-4 mt-4 border-t border-white/5 text-slate-300 text-sm leading-relaxed animate-in fade-in slide-in-from-top-2 font-medium">
                      {s.details}
                    </div>
                  )}
                </div>
              ))}

              {/* STUDENT HUB */}
              <div 
                onClick={() => setActiveStudent(!activeStudent)}
                className="sm:col-span-2 bg-gradient-to-br from-blue-700 to-indigo-900 rounded-[3rem] p-10 relative overflow-hidden group cursor-pointer shadow-2xl shadow-blue-900/20"
              >
                <GraduationCap className="absolute -right-6 -bottom-6 w-48 h-48 text-white/10" />
                <h3 className="text-3xl font-black mb-6">Student Hub</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 font-bold text-sm text-white"><CheckCircle2 size={18} className="text-blue-300"/> Tuition Credit Optimization</div>
                  <div className="flex items-center gap-3 font-bold text-sm text-white"><CheckCircle2 size={18} className="text-blue-300"/> Ontario Rent Credit</div>
                  {activeStudent && (
                    <div className="bg-white/10 p-4 rounded-2xl text-xs font-bold leading-relaxed animate-in fade-in slide-in-from-bottom-2 text-blue-50">
                      💡 Even with $0 income, filing ensures you receive the GST/HST credit and OTB rebates!
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-200 mt-4">
                    <Info size={14} /> {activeStudent ? "Click to close" : "Click for more info"}
                  </div>
                </div>
              </div>
            </div>

            {/* CHECKLIST SIDEBAR + IMAGE 2 */}
            <div className="md:col-span-4 space-y-6">
              {/* IMAGE 2: Supporting visual - Abstract Business/Network */}
              <div className="bg-[#161b22] rounded-[2.5rem] overflow-hidden border border-white/5 h-56 relative group">
                <img 
                   src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop" 
                   alt="Data Analysis" 
                   className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>

              <div className="bg-[#161b22] border border-white/5 rounded-[3rem] p-8 sticky top-28 shadow-2xl">
                <h4 className="font-black text-xl mb-6 flex items-center gap-3">
                  <BookOpen size={20} className="text-blue-500" /> 2025 Checklist
                </h4>
                <div className="space-y-6 mb-8">
                  <DocCategory title="Income Slips" items={["T4 (Employment)", "T4A / T5 (Other)"]} />
                  <DocCategory title="Deductions" items={["T2202 Tuition", "Rent/Property Tax"]} />
                </div>
                <button 
                  onClick={() => window.print()}
                  className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all shadow-lg"
                >
                  <Download size={18} /> Print PDF Checklist
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="max-w-7xl mx-auto px-4 py-24 border-t border-white/5">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-5xl font-black mb-8 leading-tight text-white">Ready to start <br/>your return?</h2>
              <div className="space-y-4">
                <ContactBox label="Toronto Support" val="647 967 9101" />
                <ContactBox label="Kitchener Support" val="647 367 6472" />
                <ContactBox label="Official Email" val="ontariotaxperts@gmail.com" />
              </div>
            </div>
            
            <form action="https://formspree.io/f/xojaawoe" method="POST" className="bg-[#161b22] p-10 rounded-[3rem] border border-white/5 space-y-6 shadow-2xl">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <input name="name" required className="w-full bg-[#0a0c10] border border-white/10 rounded-2xl p-4 outline-none focus:border-blue-500 transition-colors text-white" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                <input name="email" type="email" required className="w-full bg-[#0a0c10] border border-white/10 rounded-2xl p-4 outline-none focus:border-blue-500 transition-colors text-white" placeholder="email@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Message</label>
                <textarea name="message" rows={4} className="w-full bg-[#0a0c10] border border-white/10 rounded-2xl p-5 outline-none focus:border-blue-500 transition-colors resize-none text-white" placeholder="How can we help?" />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
                Send Notification
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 text-center bg-[#0a0c10]">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Logo />
          <span className="font-black text-lg text-white ml-2">Canada Taxperts</span>
        </div>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">© 2025 Digital Tax Filing Ontario</p>
      </footer>
    </div>
  );
}

/* --- REUSABLE UI COMPONENTS --- */

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-[100] h-24 bg-[#0a0c10]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Logo />
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tighter leading-none text-white">Canada Taxperts</span>
            <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest mt-1">File From Home</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 font-black text-[10px] uppercase tracking-widest text-slate-400">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          <a href="#contact" className="bg-white text-black px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-lg">Get Started</a>
        </div>
      </div>
    </nav>
  );
}

// UPDATE THE SRC BELOW WITH YOUR OWN PNG PATH
function Logo() {
  return (
    <div className="flex items-center overflow-hidden">
      <img 
        src="/image1.png" // Ensure your file is in the 'public' folder
        alt="Canada Taxperts" 
        /* h-12: Increases the height (Zoomed in)
           hover:scale-110: Zooms in an extra 10% when hovering
           transition-transform: Makes the zoom smooth
        */
        className="h-12 w-auto object-contain transition-transform duration-300 ease-in-out hover:scale-110 cursor-pointer"
        onError={(e) => { e.target.src = "https://i.ibb.co/v4mS88D/tax-logo-interlocking.png" }} 
      />
    </div>
  );
}

function DocCategory({ title, items }) {
  return (
    <div>
      <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3 ml-1">{title}</p>
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item} className="text-sm font-bold text-slate-300 flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactBox({ label, val }) {
  return (
    <div className="bg-[#161b22] p-6 rounded-2xl border border-white/5 group hover:border-blue-500 transition-all flex justify-between items-center shadow-lg">
      <div>
        <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-xl font-black text-white group-hover:text-blue-400 transition-colors">{val}</p>
      </div>
      <Phone size={20} className="text-slate-700 group-hover:text-blue-500 transition-colors" />
    </div>
  );
}