import React, { useEffect, useState } from 'react';
import './_group.css';
import { Button } from '../../ui/button';
import { ArrowRight, ChevronRight, CheckCircle2, Search, Layout, Code2, Rocket, LineChart, Shield, Cloud, Cpu, Database, Blocks, Menu, X } from 'lucide-react';

export function ProjectServices() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="font-jakarta min-h-screen bg-[#0a0f1e] text-white">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-[#0a0f1e]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="/__mockup/preview/zyagulf/Home" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#39FF14] to-emerald-600 flex items-center justify-center">
              <span className="font-bold text-[#0a0f1e] text-xl leading-none">Z</span>
            </div>
            <span className="font-bold text-xl tracking-tight">ZyaGULF</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/__mockup/preview/zyagulf/Staffing" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Staffing Solutions</a>
            <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-sm font-medium text-[#39FF14] hover:text-[#39FF14]/80 transition-colors border-b border-[#39FF14] pb-0.5">Project Services</a>
            <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Managed Services</a>
            <a href="/__mockup/preview/zyagulf/Home" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Home</a>
          </div>
          <div className="flex items-center gap-4">
            <Button className="hidden md:flex bg-[#39FF14] text-[#0a0f1e] hover:bg-[#39FF14]/90 font-semibold rounded-full px-6">
              Contact Us
            </Button>
            <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0f1e] border-t border-white/10 px-6 py-6 flex flex-col gap-5">
            <a href="/__mockup/preview/zyagulf/Home" className="text-white/80 text-lg font-medium">Home</a>
            <a href="/__mockup/preview/zyagulf/Staffing" className="text-white/80 text-lg font-medium">Staffing Solutions</a>
            <a href="/__mockup/preview/zyagulf/ProjectServices" className="text-[#39FF14] text-lg font-semibold">Project Services</a>
            <a href="/__mockup/preview/zyagulf/Infrastructure" className="text-white/80 text-lg font-medium">Managed Services</a>
            <Button className="bg-[#39FF14] text-[#0a0f1e] hover:bg-[#39FF14]/90 font-semibold rounded-full w-full mt-2">Contact Us</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/zyagulf-project-hero.png" 
            alt="Project Services Hero" 
            className="w-full h-full object-cover opacity-30 mix-blend-screen"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/20 text-[#39FF14]">
              <span className="w-2 h-2 rounded-full bg-[#39FF14] glow-neon"></span>
              <span className="text-sm font-semibold tracking-wide uppercase">Project Services</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              From Strategy to <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">Successful Delivery.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
              End-to-end digital execution capabilities. We turn complex business challenges into elegant technological solutions, driving growth across the GCC region.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button className="bg-[#39FF14] text-[#0a0f1e] hover:bg-[#39FF14]/90 rounded-full px-8 py-6 text-lg font-semibold flex items-center gap-2">
                Explore Capabilities <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-white/20 hover:bg-white/5 rounded-full px-8 py-6 text-lg font-semibold bg-transparent text-white">
                View Case Studies
              </Button>
            </div>
          </div>

          <div className="relative h-[500px] flex items-center justify-center hidden lg:flex">
            {/* Orbital Graphic */}
            <div className="relative w-[400px] h-[400px] rounded-full border border-white/10 flex items-center justify-center">
              <div className="absolute w-[300px] h-[300px] rounded-full border border-white/10 flex items-center justify-center">
                <div className="absolute w-[200px] h-[200px] rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0a0f1e] to-gray-900 border border-[#39FF14]/30 flex items-center justify-center shadow-[0_0_50px_rgba(57,255,20,0.2)]">
                    <div className="w-16 h-16 rounded-full bg-[#39FF14]/10 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-[#39FF14] glow-neon"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Orbiting Nodes */}
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-white/50 rounded-full animate-orbit" style={{ animationDuration: '8s' }}></div>
              <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-[#39FF14] rounded-full animate-orbit glow-neon" style={{ animationDuration: '12s', transformOrigin: '0 150px' }}></div>
              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-emerald-400 rounded-full animate-orbit" style={{ animationDuration: '15s', transformOrigin: '0 200px' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area (Light) */}
      <section className="bg-slate-50 text-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Capabilities (Left) */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight text-[#0a0f1e]">Our Capabilities</h2>
                <p className="text-lg text-slate-500">Comprehensive project delivery expertise tailored for enterprise-scale transformation.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Cpu, label: "Digital Transformation" },
                  { icon: Layout, label: "Enterprise Applications" },
                  { icon: Database, label: "Artificial Intelligence" },
                  { icon: Cloud, label: "Cloud Transformation" },
                  { icon: Shield, label: "Cyber Security" },
                  { icon: CheckCircle2, label: "PMO & Governance" },
                  { icon: Rocket, label: "Managed Project Delivery" },
                  { icon: Code2, label: "Application Development" }
                ].map((item, i) => (
                  <div key={i} className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#39FF14]/50 hover:shadow-lg hover:shadow-[#39FF14]/5 transition-all duration-300 flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-slate-50 group-hover:bg-[#39FF14]/10 transition-colors">
                      <item.icon className="w-5 h-5 text-slate-400 group-hover:text-[#39FF14] transition-colors" />
                    </div>
                    <span className="font-semibold text-slate-700 mt-1">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Flow (Right) */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight text-[#0a0f1e]">The Execution Engine</h2>
                <p className="text-lg text-slate-500">A rigorous, proven methodology ensuring predictable outcomes and measurable ROI.</p>
              </div>

              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#39FF14] via-emerald-400 to-slate-200 lg:hidden"></div>
                
                <div className="space-y-6">
                  {[
                    { step: "01", title: "Discover", desc: "Current state analysis, requirements gathering, and strategic alignment.", icon: Search },
                    { step: "02", title: "Design", desc: "Solution architecture, UX/UI, and detailed technical specifications.", icon: Blocks },
                    { step: "03", title: "Build", desc: "Agile development, integration, and continuous delivery.", icon: Code2 },
                    { step: "04", title: "Deploy", desc: "Rigorous testing, user acceptance, and controlled rollout.", icon: Rocket },
                    { step: "05", title: "Optimize", desc: "Post-go-live support, performance tuning, and continuous improvement.", icon: LineChart }
                  ].map((phase, i) => (
                    <div key={i} className="relative flex items-center gap-6 p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#39FF14] hover:shadow-xl hover:shadow-[#39FF14]/10 transition-all duration-300 group z-10">
                      <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#0a0f1e] flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <phase.icon className="w-6 h-6 text-[#39FF14]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm font-bold text-slate-400">PHASE {phase.step}</span>
                          <h3 className="text-xl font-bold text-[#0a0f1e]">{phase.title}</h3>
                        </div>
                        <p className="text-slate-500 leading-relaxed">{phase.desc}</p>
                      </div>
                      <div className="hidden sm:flex flex-shrink-0 w-10 h-10 rounded-full border border-slate-100 items-center justify-center group-hover:bg-[#39FF14]/10 group-hover:border-[#39FF14]/30 transition-colors">
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#39FF14] transition-colors" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050810] text-white/70 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-[#39FF14] to-emerald-600 flex items-center justify-center">
                  <span className="font-bold text-[#0a0f1e] text-xl leading-none">Z</span>
                </div>
                <span className="font-bold text-xl tracking-tight text-white">ZyaGULF</span>
              </div>
              <p className="text-sm leading-relaxed">
                One Partner. Three Capabilities. Unlimited Possibilities. <br/>
                Delivering technology excellence across the GCC.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6">Capabilities</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="/__mockup/preview/zyagulf/Staffing" className="hover:text-[#39FF14] transition-colors">Staffing Solutions</a></li>
                <li><a href="/__mockup/preview/zyagulf/ProjectServices" className="hover:text-[#39FF14] transition-colors">Project Services</a></li>
                <li><a href="/__mockup/preview/zyagulf/Infrastructure" className="hover:text-[#39FF14] transition-colors">Managed Services</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Insights</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Metrics</h4>
              <ul className="space-y-3 text-sm font-mono">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Experience</span> <span className="text-[#39FF14]">15+ Yrs</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Consultants</span> <span className="text-[#39FF14]">500+</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Projects</span> <span className="text-[#39FF14]">200+</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Clients</span> <span className="text-[#39FF14]">50+</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <p>© {new Date().getFullYear()} ZyaGULF. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
