import React, { useEffect, useState } from "react";
import {
  Server,
  Database,
  Network,
  Cloud,
  MonitorSmartphone,
  ShieldCheck,
  Settings,
  ArrowRight,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import "./infra.css";

export function Infrastructure() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="zyagulf-infra-wrapper min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-[#ff5a00] selection:text-white">
      {/* Import Google Font */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
        rel="stylesheet"
      />
      <style dangerouslySetInnerHTML={{ __html: `
        .font-sans { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}} />

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "zyagulf-glass-nav py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <a href="/__mockup/preview/zyagulf/Home" className="flex items-center gap-2">
            <span className="text-white font-bold text-2xl tracking-tight">
              Zya<span className="font-light">GULF</span>
            </span>
            <div className="w-2 h-2 rounded-full bg-[#ff5a00] animate-pulse"></div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/__mockup/preview/zyagulf/Staffing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Staffing Solutions
            </a>
            <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Project Services
            </a>
            <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-sm font-medium text-white border-b-2 border-[#ff5a00] pb-1">
              Infrastructure
            </a>
            <a href="/__mockup/preview/zyagulf/Home" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Home
            </a>
          </div>

          <div className="hidden md:flex items-center">
            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border border-white/10 hover:border-white/30 flex items-center gap-2">
              Partner With Us <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#070b14]/95 backdrop-blur-md border-t border-white/10 px-6 py-6 flex flex-col gap-5">
            <a href="/__mockup/preview/zyagulf/Home" className="text-slate-300 hover:text-white text-lg font-medium transition-colors">Home</a>
            <a href="/__mockup/preview/zyagulf/Staffing" className="text-slate-300 hover:text-white text-lg font-medium transition-colors">Staffing Solutions</a>
            <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-slate-300 hover:text-white text-lg font-medium transition-colors">Project Services</a>
            <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-[#ff5a00] text-lg font-semibold">Infrastructure</a>
            <button className="bg-[#ff5a00] hover:bg-[#e04f00] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 mt-2">
              Partner With Us <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center bg-[#070b14] overflow-hidden pt-20">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="/__mockup/images/zyagulf-infra-hero.png"
            alt="Digital Infrastructure"
            className="w-full h-full object-cover opacity-30 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Hero Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff5a00]/10 border border-[#ff5a00]/20 text-[#ff5a00] text-sm font-semibold tracking-wide uppercase mb-6">
              <Settings className="w-4 h-4" />
              Managed Services
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              Building <br/>
              <span className="zyagulf-gradient-text">Intelligent Digital</span><br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5a00] to-[#ff8c42]">Infrastructure.</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-xl">
              Robust, secure, and scalable digital foundations for the modern enterprise. We manage the complexity so you can focus on innovation across the GCC.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#ff5a00] hover:bg-[#e04f00] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.3)] hover:shadow-[0_0_30px_rgba(255,90,0,0.5)] flex items-center justify-center gap-2">
                Explore Capabilities
              </button>
              <button className="bg-transparent hover:bg-white/5 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-white/10 hover:border-white/30 flex items-center justify-center gap-2">
                Speak to an Architect <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hero Graphic */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="zyagulf-orbit-container">
              {/* Outer Ring */}
              <div className="zyagulf-orbit-ring zyagulf-orbit-ring-1">
                <div className="zyagulf-node"></div>
                <div className="zyagulf-node" style={{ top: '100%', left: '50%' }}></div>
              </div>
              {/* Middle Ring */}
              <div className="zyagulf-orbit-ring zyagulf-orbit-ring-2">
                <div className="zyagulf-node zyagulf-node-blue"></div>
              </div>
              {/* Inner Orange Ring */}
              <div className="zyagulf-orbit-ring zyagulf-orbit-ring-3">
                <div className="zyagulf-node zyagulf-node-orange"></div>
              </div>
              {/* Core */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#0c1222] border border-white/10 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.5)] z-10 backdrop-blur-md">
                <Server className="w-10 h-10 text-[#ff5a00]" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-white text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-[#0c1222] border-y border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 divide-x divide-white/10 text-center">
            <div className="px-4">
              <div className="text-3xl font-bold text-white mb-1">15+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Years Exp</div>
            </div>
            <div className="px-4">
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Consultants</div>
            </div>
            <div className="px-4">
              <div className="text-3xl font-bold text-white mb-1">200+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Projects</div>
            </div>
            <div className="px-4">
              <div className="text-3xl font-bold text-white mb-1">50+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Enterprise Clients</div>
            </div>
            <div className="px-4 col-span-2 md:col-span-1 border-x md:border-x-0 border-white/10">
              <div className="text-3xl font-bold text-white mb-1">GCC</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Regional Presence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-32 relative bg-white">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ff5a00 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-[#ff5a00] font-semibold tracking-wide uppercase text-sm mb-3">Our Core Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Engineered for Reliability</h3>
            <p className="text-lg text-slate-600">
              We provide end-to-end infrastructure management and project services designed to optimize performance, enhance security, and drive digital transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Capability 1 */}
            <div className="zyagulf-card-hover bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group">
              <div className="zyagulf-icon-wrapper w-14 h-14 rounded-2xl bg-[#fff0e6] text-[#ff5a00] flex items-center justify-center mb-6">
                <Settings className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">AI Infrastructure</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                Purpose-built infrastructure to support demanding AI and machine learning workloads with optimized compute and storage.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-[#ff5a00] transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </div>

            {/* Capability 2 */}
            <div className="zyagulf-card-hover bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group">
              <div className="zyagulf-icon-wrapper w-14 h-14 rounded-2xl bg-[#fff0e6] text-[#ff5a00] flex items-center justify-center mb-6">
                <Database className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Data Centre Services</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                Comprehensive data centre design, migration, and management ensuring high availability and seamless disaster recovery.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-[#ff5a00] transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </div>

            {/* Capability 3 */}
            <div className="zyagulf-card-hover bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group">
              <div className="zyagulf-icon-wrapper w-14 h-14 rounded-2xl bg-[#fff0e6] text-[#ff5a00] flex items-center justify-center mb-6">
                <Network className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Enterprise Network</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                SD-WAN, robust switching/routing, and wireless solutions that connect your distributed enterprise securely.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-[#ff5a00] transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </div>

            {/* Capability 4 */}
            <div className="zyagulf-card-hover bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group">
              <div className="zyagulf-icon-wrapper w-14 h-14 rounded-2xl bg-[#fff0e6] text-[#ff5a00] flex items-center justify-center mb-6">
                <Cloud className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Cloud Infrastructure</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                Public, private, and hybrid cloud architectures. AWS, Azure, and GCP environment provisioning and management.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-[#ff5a00] transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </div>

            {/* Capability 5 */}
            <div className="zyagulf-card-hover bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group">
              <div className="zyagulf-icon-wrapper w-14 h-14 rounded-2xl bg-[#fff0e6] text-[#ff5a00] flex items-center justify-center mb-6">
                <MonitorSmartphone className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">End User Computing</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                VDI, unified endpoint management, and modern workplace solutions empowering your remote and onsite teams.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-[#ff5a00] transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </div>

            {/* Capability 6 */}
            <div className="zyagulf-card-hover bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group">
              <div className="zyagulf-icon-wrapper w-14 h-14 rounded-2xl bg-[#fff0e6] text-[#ff5a00] flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Cyber Security Services</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                Zero-trust architectures, SOC operations, identity management, and proactive threat hunting for absolute protection.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-[#ff5a00] transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </div>

            {/* Capability 7 - Full width span on desktop to center the odd one out elegantly */}
            <div className="zyagulf-card-hover bg-[#070b14] border border-[#070b14] rounded-3xl p-8 relative overflow-hidden group md:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-center justify-between">
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ff5a00] rounded-full filter blur-[150px] opacity-10 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              
              <div className="md:w-2/3 mb-8 md:mb-0 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide uppercase mb-4 border border-white/10">
                  Core Offering
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-3">Managed Infrastructure Services</h4>
                <p className="text-slate-400 leading-relaxed max-w-2xl text-lg">
                  We don't just build; we operate. Our 24/7 NOC/SOC teams provide proactive monitoring, patch management, and L1-L3 support to keep your operations flawless.
                </p>
              </div>
              
              <div className="md:w-1/3 flex justify-end relative z-10 w-full">
                <button className="w-full md:w-auto bg-[#ff5a00] hover:bg-[#e04f00] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                  View Service SLAs <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Callout Banner */}
      <section className="bg-[#070b14] py-32 relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ff5a00] rounded-full filter blur-[200px] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 leading-[1.1]">
            Powering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5a00] to-[#ff8c42]">digital foundations</span> of tomorrow.
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Ready to upgrade your infrastructure? Connect with our regional experts to design a solution tailored to your enterprise.
          </p>
          <button className="bg-white hover:bg-slate-100 text-slate-900 px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-xl flex items-center justify-center gap-2 mx-auto">
            Schedule a Consultation <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0f1e] border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-white font-bold text-2xl tracking-tight">
                  Zya<span className="font-light">GULF</span>
                </span>
                <div className="w-2 h-2 rounded-full bg-[#ff5a00]"></div>
              </div>
              <p className="text-slate-400 mb-8 max-w-sm leading-relaxed">
                One Partner. Three Capabilities. Unlimited Possibilities. Leading technology staffing and managed services across the GCC region.
              </p>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#ff5a00] hover:text-white transition-all cursor-pointer">
                  In
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#ff5a00] hover:text-white transition-all cursor-pointer">
                  Tw
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6">Capabilities</h4>
              <ul className="space-y-4">
                <li><a href="/__mockup/preview/zyagulf/Staffing" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Staffing Solutions</a></li>
                <li><a href="/__mockup/preview/zyagulf/ProjectServices" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Project Services</a></li>
                <li><a href="/__mockup/preview/zyagulf/Infrastructure" className="text-[#ff5a00]">Infrastructure</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-[#ff5a00] transition-colors">About Us</a></li>
                <li><a href="#" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Leadership</a></li>
                <li><a href="#" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Careers</a></li>
                <li><a href="#" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-[#ff5a00] transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} ZyaGULF. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Operating in UAE, Saudi Arabia, Qatar, Bahrain, Kuwait, Oman</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
