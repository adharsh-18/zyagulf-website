import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Landmark, 
  Radio, 
  Building2, 
  Stethoscope, 
  Zap, 
  Wrench, 
  Factory, 
  Cpu, 
  GraduationCap, 
  Menu, 
  X, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter,
  ArrowRight
} from 'lucide-react';
import './_staffing.css';

export function Staffing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    "Resource Augmentation",
    "Contract Staffing",
    "Permanent Recruitment",
    "Executive Search",
    "Payroll Management",
    "Offshore Development Centers",
    "Government Workforce Solutions"
  ];

  const industries = [
    { name: "Government", icon: Landmark },
    { name: "Telecommunications", icon: Radio },
    { name: "Banking & Finance", icon: Building2 },
    { name: "Healthcare", icon: Stethoscope },
    { name: "Energy & Utilities", icon: Zap },
    { name: "Engineering", icon: Wrench },
    { name: "Manufacturing", icon: Factory },
    { name: "Technology", icon: Cpu },
    { name: "Education", icon: GraduationCap }
  ];

  return (
    <div className="font-pj min-h-screen bg-gray-50 text-slate-900 selection:bg-zyagulf-amber selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zyagulf-dark/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/__mockup/preview/zyagulf/Home" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-zyagulf-amber to-orange-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-xl">Z</span>
              </div>
              <span className="text-white font-bold text-2xl tracking-tight">Zya<span className="font-light">GULF</span></span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="/__mockup/preview/zyagulf/Home" className="text-white hover:text-zyagulf-amber transition-colors text-sm font-medium">Home</a>
              <a href="/__mockup/preview/zyagulf/Staffing" className="text-zyagulf-amber text-sm font-medium border-b-2 border-zyagulf-amber pb-1">Staffing Solutions</a>
              <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Project Services</a>
              <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Managed Services</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">About</a>
              <button className="bg-white/10 hover:bg-zyagulf-amber hover:text-white text-white px-5 py-2.5 rounded-sm transition-all duration-300 text-sm font-medium border border-white/20 hover:border-transparent">
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:text-zyagulf-amber p-2"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-zyagulf-dark border-t border-slate-800 shadow-xl">
            <div className="px-6 py-4 space-y-4 flex flex-col">
              <a href="/__mockup/preview/zyagulf/Home" className="text-slate-300 hover:text-white py-2 text-lg">Home</a>
              <a href="/__mockup/preview/zyagulf/Staffing" className="text-zyagulf-amber py-2 text-lg font-medium">Staffing Solutions</a>
              <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-slate-300 hover:text-white py-2 text-lg">Project Services</a>
              <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-slate-300 hover:text-white py-2 text-lg">Managed Services</a>
              <a href="#" className="text-slate-300 hover:text-white py-2 text-lg">About</a>
              <button className="bg-zyagulf-amber text-white px-5 py-3 rounded-sm font-medium w-full mt-4">
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-zyagulf-dark pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/zyagulf-staffing-hero.png" 
            alt="Technology Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zyagulf-dark via-zyagulf-dark/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-zyagulf-dark via-zyagulf-dark/60 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Hero Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zyagulf-amber/10 border border-zyagulf-amber/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-zyagulf-amber animate-pulse"></span>
                <span className="text-zyagulf-amber text-sm font-semibold tracking-wide uppercase">Human Capital Capability</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Domain Expertise Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-zyagulf-amber to-yellow-300">Technology Excellence.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                Connecting top-tier technology talent with enterprise clients across the GCC. We build the teams that build the future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-zyagulf-amber hover:bg-yellow-500 text-zyagulf-dark font-semibold px-8 py-4 rounded-sm transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2">
                  Request Talent <ArrowRight size={18} />
                </button>
                <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-sm transition-all font-medium flex items-center justify-center">
                  Explore Capabilities
                </button>
              </div>
            </div>

            {/* Hero Graphic - Orbital Ring */}
            <div className="relative flex justify-center items-center h-80 lg:h-96 group perspective-1000">
              <div className="relative w-72 h-72 lg:w-96 lg:h-96 transition-transform duration-700 hover:scale-105">
                {/* Central ZyaGULF Node */}
                <div className="absolute inset-0 m-auto w-24 h-24 lg:w-32 lg:h-32 bg-slate-900 rounded-full border border-slate-700 flex items-center justify-center z-10 shadow-[0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-md">
                  <div className="flex items-center gap-1">
                    <span className="text-white font-bold text-lg lg:text-xl">Zya</span>
                    <span className="text-white font-light text-lg lg:text-xl">GULF</span>
                  </div>
                </div>

                {/* Orbit Rings container */}
                <div className="absolute inset-0 m-auto w-full h-full animate-spin-slow">
                  <div className="w-full h-full rounded-full border border-slate-700/50"></div>
                  <div className="absolute inset-4 rounded-full border border-slate-700/30"></div>
                  
                  {/* Staffing Node (Active, Amber) */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-[#0a0f1e] border-2 border-zyagulf-amber flex flex-col items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                    <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-zyagulf-amber animate-pulse mb-1"></div>
                    <span className="text-[10px] lg:text-xs text-zyagulf-amber font-semibold uppercase tracking-wider hidden lg:block absolute -top-6 whitespace-nowrap">Staffing</span>
                  </div>

                  {/* Project Services Node (Neon Green, Inactive) */}
                  <div className="absolute bottom-1/4 left-0 -translate-x-1/2 translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#0a0f1e] border border-slate-700 flex items-center justify-center">
                    <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-green-500/20"></div>
                  </div>

                  {/* Managed Services Node (Orange, Inactive) */}
                  <div className="absolute bottom-1/4 right-0 translate-x-1/2 translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#0a0f1e] border border-slate-700 flex items-center justify-center">
                    <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-orange-500/20"></div>
                  </div>
                </div>
                
                {/* Connecting lines aesthetic */}
                <div className="absolute inset-0 m-auto w-full h-0.5 bg-gradient-to-r from-transparent via-slate-700/30 to-transparent top-1/2 -translate-y-1/2 rotate-45 z-0"></div>
                <div className="absolute inset-0 m-auto w-full h-0.5 bg-gradient-to-r from-transparent via-slate-700/30 to-transparent top-1/2 -translate-y-1/2 -rotate-45 z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-slate-800">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-zyagulf-amber mb-1">15+</span>
              <span className="text-sm text-slate-400 uppercase tracking-wider font-medium">Years Exp</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-zyagulf-amber mb-1">500+</span>
              <span className="text-sm text-slate-400 uppercase tracking-wider font-medium">Consultants</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-zyagulf-amber mb-1">200+</span>
              <span className="text-sm text-slate-400 uppercase tracking-wider font-medium">Projects</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-zyagulf-amber mb-1">50+</span>
              <span className="text-sm text-slate-400 uppercase tracking-wider font-medium">Enterprise Clients</span>
            </div>
            <div className="flex flex-col items-center col-span-2 md:col-span-1">
              <span className="text-3xl font-bold text-zyagulf-amber mb-1">GCC</span>
              <span className="text-sm text-slate-400 uppercase tracking-wider font-medium">Regional Presence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left Column: Services */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
                <div className="w-20 h-1 bg-zyagulf-amber mb-6 rounded-full"></div>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We provide comprehensive human capital solutions tailored to the unique demands of the GCC technology landscape.
                </p>
              </div>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-4 p-5 rounded-lg border border-slate-100 bg-slate-50 hover:border-zyagulf-amber/30 hover:bg-amber-50/30 transition-all duration-300 group"
                  >
                    <div className="mt-0.5">
                      <CheckCircle className="text-zyagulf-amber w-6 h-6 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-lg">{service}</h3>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 p-8 bg-slate-900 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-zyagulf-amber/10 rounded-bl-full -z-0"></div>
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">Need a custom solution?</h3>
                <p className="text-slate-400 mb-6 relative z-10">Our talent architects can design a workforce strategy specific to your enterprise goals.</p>
                <button className="text-zyagulf-amber font-semibold flex items-center gap-2 hover:gap-3 transition-all relative z-10">
                  Speak with an expert <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* Right Column: Industries */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
                <div className="w-20 h-1 bg-slate-300 mb-6 rounded-full"></div>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Deep domain expertise across critical sectors, ensuring we place talent that understands your business context.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {industries.map((industry, index) => {
                  const Icon = industry.icon;
                  return (
                    <div 
                      key={index}
                      className="aspect-square p-6 rounded-xl border border-slate-200 bg-white flex flex-col items-center justify-center text-center gap-4 hover:border-zyagulf-amber hover:shadow-lg transition-all duration-300 group cursor-default"
                    >
                      <div className="w-14 h-14 rounded-full bg-slate-50 group-hover:bg-amber-50 flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-7 h-7 text-slate-400 group-hover:text-zyagulf-amber transition-colors duration-300" strokeWidth={1.5} />
                      </div>
                      <span className="font-medium text-slate-700 text-sm">{industry.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zyagulf-dark pt-20 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-zyagulf-amber to-orange-600 rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-xl">Z</span>
                </div>
                <span className="text-white font-bold text-2xl tracking-tight">Zya<span className="font-light">GULF</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                One Partner. Three Capabilities. Unlimited Possibilities. Premium technology solutions and staffing across the GCC region.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-zyagulf-amber hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-zyagulf-amber hover:text-white transition-all">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            {/* Capabilities */}
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Capabilities</h4>
              <ul className="space-y-4">
                <li><a href="/__mockup/preview/zyagulf/Staffing" className="text-zyagulf-amber text-sm font-medium flex items-center gap-2"><ChevronRight size={14}/> Staffing Solutions</a></li>
                <li><a href="/__mockup/preview/zyagulf/ProjectServices" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2"><ChevronRight size={14}/> Project Services</a></li>
                <li><a href="/__mockup/preview/zyagulf/Infrastructure" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2"><ChevronRight size={14}/> Managed Services</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2"><ChevronRight size={14}/> Executive Search</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Leadership</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Insights & News</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Careers</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <MapPin size={18} className="text-zyagulf-amber shrink-0 mt-0.5" />
                  <span>Dubai Media City, Building 10, Office 301, Dubai, UAE</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400 text-sm">
                  <Phone size={18} className="text-zyagulf-amber shrink-0" />
                  <span>+971 4 123 4567</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400 text-sm">
                  <Mail size={18} className="text-zyagulf-amber shrink-0" />
                  <span>connect@zyagulf.com</span>
                </li>
              </ul>
            </div>
            
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} ZyaGULF. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
