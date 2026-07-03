import React, { useState, useEffect } from "react";
import { 
  ChevronRight, 
  Users, 
  Briefcase, 
  Server, 
  ArrowRight,
  Globe,
  CheckCircle2,
  Building2,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import "./_group.css";

export function Home() {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const capabilities = [
    {
      id: 1,
      title: "Staffing Solutions",
      color: "var(--accent-yellow)",
      twColor: "text-amber-500",
      bgHover: "hover:bg-amber-500/10",
      borderColor: "border-amber-500",
      icon: <Users className="w-6 h-6" />,
      desc: "Elite technology talent acquisition and contingent workforce management for the GCC's most demanding enterprises."
    },
    {
      id: 2,
      title: "Project Services",
      color: "var(--accent-green)",
      twColor: "text-emerald-500",
      bgHover: "hover:bg-emerald-500/10",
      borderColor: "border-emerald-500",
      icon: <Briefcase className="w-6 h-6" />,
      desc: "End-to-end digital transformation delivery, agile project management, and bespoke software engineering."
    },
    {
      id: 3,
      title: "Infrastructure & Managed Services",
      color: "var(--accent-orange)",
      twColor: "text-orange-500",
      bgHover: "hover:bg-orange-500/10",
      borderColor: "border-orange-500",
      icon: <Server className="w-6 h-6" />,
      desc: "Robust cloud architecture, 24/7 managed IT operations, and enterprise-grade cybersecurity solutions."
    }
  ];

  return (
    <div className="zyagulf-theme min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-500/30">
      {/* Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled 
            ? "bg-[#0a0f1e]/90 backdrop-blur-md border-white/10 py-4" 
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="/__mockup/preview/zyagulf/Home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 via-emerald-500 to-orange-500 p-0.5 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all">
              <div className="w-full h-full bg-[#0a0f1e] rounded-[7px] flex items-center justify-center">
                <span className="text-white font-bold text-xl tracking-tighter">ZG</span>
              </div>
            </div>
            <span className="text-white font-bold text-2xl tracking-tight hidden sm:block">ZyaGULF</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/__mockup/preview/zyagulf/Home" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Home</a>
            <a href="/__mockup/preview/zyagulf/Staffing" className="text-white/80 hover:text-amber-500 text-sm font-medium transition-colors">Staffing</a>
            <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-white/80 hover:text-emerald-500 text-sm font-medium transition-colors">Projects</a>
            <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-white/80 hover:text-orange-500 text-sm font-medium transition-colors">Managed Services</a>
          </nav>

          <div className="hidden md:block">
            <Button className="bg-white text-[#0a0f1e] hover:bg-slate-200 rounded-full px-6 font-semibold transition-all hover:scale-105 active:scale-95">
              Contact Us
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0a0f1e] pt-24 px-6 flex flex-col gap-6 md:hidden">
          <a href="/__mockup/preview/zyagulf/Home" className="text-white text-xl font-medium border-b border-white/10 pb-4">Home</a>
          <a href="/__mockup/preview/zyagulf/Staffing" className="text-amber-500 text-xl font-medium border-b border-white/10 pb-4">Staffing</a>
          <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-emerald-500 text-xl font-medium border-b border-white/10 pb-4">Projects</a>
          <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-orange-500 text-xl font-medium border-b border-white/10 pb-4">Managed Services</a>
          <Button className="w-full bg-white text-[#0a0f1e] hover:bg-slate-200 rounded-full py-6 mt-4 font-semibold">
            Contact Us
          </Button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] bg-[#0a0f1e] overflow-hidden flex items-center pt-20">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen">
          <img 
            src="/__mockup/images/zyagulf-hero-bg.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/40 via-[#0a0f1e]/80 to-[#0a0f1e] z-0"></div>

        <div className="container relative z-10 mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-6">
              <Globe className="w-4 h-4 text-emerald-500" />
              <span>Leading the GCC Technology Sector</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              One Partner.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-emerald-500 to-orange-500">
                Three Capabilities.
              </span><br />
              Unlimited Possibilities.
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
              We architect, build, and staff the digital future of the Middle East. Experience enterprise-grade managed services and elite talent solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-[#0a0f1e] hover:bg-slate-200 rounded-full px-8 h-14 text-base font-semibold transition-all hover:scale-105 active:scale-95">
                Learn About ZyaGULF <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-full px-8 h-14 text-base font-semibold">
                View Services
              </Button>
            </div>
          </div>

          {/* Interactive Orbital Graphic */}
          <div className="relative h-[500px] w-full flex items-center justify-center lg:justify-end animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-[400px] h-[400px]">
              {/* Center Logo */}
              <div className="absolute inset-0 m-auto w-24 h-24 bg-[#050811] rounded-full border border-white/20 z-20 flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                <span className="text-white font-bold text-3xl tracking-tighter">ZG</span>
              </div>

              {/* Orbital Rings */}
              <div className="absolute inset-0 m-auto w-full h-full border border-white/10 rounded-full orbit-ring z-10"></div>
              <div className="absolute inset-0 m-auto w-[280px] h-[280px] border border-white/5 rounded-full orbit-ring z-10" style={{ animationDirection: 'reverse', animationDuration: '30s' }}></div>

              {/* Nodes */}
              {capabilities.map((cap, index) => {
                const angle = (index * 360) / capabilities.length;
                const radian = angle * (Math.PI / 180);
                const radius = 200; // Half of 400px container
                const x = Math.sin(radian) * radius;
                const y = -Math.cos(radian) * radius;

                return (
                  <div 
                    key={cap.id}
                    className="absolute z-30 orbit-node cursor-pointer"
                    style={{
                      left: `calc(50% + ${x}px - 28px)`,
                      top: `calc(50% + ${y}px - 28px)`,
                      '--glow-color': cap.color === 'var(--accent-yellow)' ? '245, 158, 11' : cap.color === 'var(--accent-green)' ? '16, 185, 129' : '249, 115, 22'
                    } as React.CSSProperties}
                    onMouseEnter={() => setActiveNode(cap.id)}
                    onMouseLeave={() => setActiveNode(null)}
                  >
                    <div 
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                        activeNode === cap.id ? 'scale-125' : 'scale-100'
                      }`}
                      style={{ 
                        backgroundColor: '#0a0f1e',
                        border: `2px solid ${cap.color}`,
                        boxShadow: activeNode === cap.id ? `0 0 30px ${cap.color}50` : 'none'
                      }}
                    >
                      <div style={{ color: cap.color }}>{cap.icon}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Info Card that updates on hover */}
            <div 
              className={`absolute bottom-0 right-0 lg:-right-12 bg-[#050811]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl w-80 shadow-2xl transition-all duration-500 z-40 ${
                activeNode ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              {capabilities.map(cap => (
                <div 
                  key={`info-${cap.id}`} 
                  className={`absolute inset-0 p-6 transition-opacity duration-300 ${activeNode === cap.id ? 'opacity-100 relative' : 'opacity-0 hidden'}`}
                >
                  <div className={`text-sm font-bold tracking-wider uppercase mb-2 ${cap.twColor}`}>
                    {cap.title}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    {cap.desc}
                  </p>
                  <Button variant="link" className={`p-0 h-auto ${cap.twColor} group`}>
                    Explore Service <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="bg-[#050811] border-y border-white/5 relative z-20 py-8 lg:py-0">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x divide-white/10 text-center">
            {[
              { label: "Years Experience", value: "15+" },
              { label: "Consultants & Experts", value: "500+" },
              { label: "Successful Projects", value: "200+" },
              { label: "Enterprise Clients", value: "50+" },
              { label: "Regional Presence", value: "GCC" }
            ].map((stat, i) => (
              <div key={i} className="py-4 lg:py-10 flex flex-col items-center justify-center group cursor-default">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2 transition-transform duration-300 group-hover:scale-110 group-hover:text-amber-500">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-semibold mb-6">
                About ZyaGULF
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
                Technology Driven <br/>
                <span className="text-slate-400">by People.</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                In an era of rapid digital transformation, technology alone is not enough. We believe that true innovation happens at the intersection of elite human capital and cutting-edge platforms. 
              </p>
              <div className="space-y-4 mb-10">
                {[
                  "Deep-rooted GCC market expertise and cultural understanding",
                  "Rigorous vetting for top-tier technology talent",
                  "Agile delivery methodologies adapted for enterprise scale"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="bg-[#0a0f1e] text-white hover:bg-[#1a233a] rounded-full px-8 h-14 text-base font-semibold shadow-xl shadow-slate-900/10 transition-all hover:scale-105 active:scale-95">
                Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Right Column Graphic */}
            <div className="relative flex items-center justify-center h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 rounded-full scale-75 opacity-50"></div>
              
              <div className="relative w-full max-w-[400px] aspect-square rounded-full border border-slate-200 bg-white shadow-2xl p-8 flex flex-col items-center justify-center text-center group transition-transform duration-700 hover:rotate-180">
                <div className="transition-transform duration-700 group-hover:-rotate-180 flex flex-col items-center">
                  <div className="flex gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center shadow-inner">
                      <Users className="w-8 h-8" />
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-inner">
                      <Briefcase className="w-8 h-8" />
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shadow-inner">
                      <Server className="w-8 h-8" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">The ZyaGULF Synergy</h3>
                  <p className="text-slate-500 text-sm max-w-[250px]">
                    Integrating People, Execution, and Platforms for compounding digital value.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight (Light grey bg) */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Comprehensive Solutions</h2>
            <p className="text-slate-600">Explore our core service offerings designed for enterprise scalability and resilience.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map(cap => (
              <div key={cap.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${cap.twColor} bg-slate-50 border border-slate-100`}>
                  {cap.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{cap.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {cap.desc}
                </p>
                <a href="#" className={`inline-flex items-center font-semibold text-sm ${cap.twColor} group-hover:underline underline-offset-4`}>
                  Learn more <ChevronRight className="ml-1 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050811] pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, white 0%, transparent 50%)' }}></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            {/* Brand Col */}
            <div className="lg:col-span-1">
              <a href="/__mockup/preview/zyagulf/Home" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 via-emerald-500 to-orange-500 p-0.5">
                  <div className="w-full h-full bg-[#050811] rounded-[6px] flex items-center justify-center">
                    <span className="text-white font-bold text-sm tracking-tighter">ZG</span>
                  </div>
                </div>
                <span className="text-white font-bold text-xl tracking-tight">ZyaGULF</span>
              </a>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                One Partner. Three Capabilities. Unlimited Possibilities. The premier technology services provider in the GCC.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links Col 1 */}
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Capabilities</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="/__mockup/preview/zyagulf/Staffing" className="hover:text-amber-500 transition-colors">Staffing Solutions</a></li>
                <li><a href="/__mockup/preview/zyagulf/ProjectServices" className="hover:text-emerald-500 transition-colors">Project Services</a></li>
                <li><a href="/__mockup/preview/zyagulf/Infrastructure" className="hover:text-orange-500 transition-colors">Managed Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cybersecurity</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cloud Architecture</a></li>
              </ul>
            </div>

            {/* Links Col 2 */}
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Leadership Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News & Insights</a></li>
              </ul>
            </div>

            {/* Contact Col */}
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 mt-0.5 text-slate-500" />
                  <span>Dubai Internet City,<br/>Dubai, UAE</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <a href="mailto:contact@zyagulf.com" className="hover:text-white transition-colors">contact@zyagulf.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-slate-500" />
                  <a href="tel:+97140000000" className="hover:text-white transition-colors">+971 4 000 0000</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div>© {new Date().getFullYear()} ZyaGULF. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
