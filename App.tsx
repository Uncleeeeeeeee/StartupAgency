/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  Cpu, 
  Globe, 
  Infinity, 
  BarChart3, 
  Layers, 
  MessageSquare,
  Menu,
  X,
  ChevronRight,
  Star
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`glass rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${isScrolled ? 'bg-black/40' : 'bg-transparent border-transparent'}`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">NovaLaunch</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block text-sm font-medium px-6 py-2 rounded-full bg-white text-black hover:bg-white/90 transition-colors">
              Get started
            </button>
            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 glass rounded-2xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-lg font-medium text-white/70 hover:text-white">
                  {item}
                </a>
              ))}
              <button className="w-full py-3 rounded-xl bg-brand-purple text-white font-medium">
                Get started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-purple/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-blue/10 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold tracking-widest uppercase text-brand-purple mb-6">
            Website Agency for Startups
          </span>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
            We Build High-Performance <br />
            <span className="font-serif italic font-normal text-white/90">Websites</span> for Startups
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10 leading-relaxed">
            Transform your brand with stunning, high-definition websites that convert. 
            We combine bold design with cutting-edge tech to launch your startup faster.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-purple/90 transition-all glow-purple flex items-center justify-center gap-2 group">
              Start your project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full glass text-white font-semibold hover:bg-white/10 transition-all">
              View our work
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent z-10" />
          <div className="glass rounded-[2rem] p-4 md:p-8 overflow-hidden">
            <div className="aspect-[16/9] rounded-2xl bg-[#121214] border border-white/5 relative overflow-hidden">
              {/* Mock UI Elements */}
              <div className="absolute top-8 left-8 w-64 h-40 glass rounded-xl p-4 animate-float">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-full bg-brand-purple/20 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-brand-purple" />
                  </div>
                  <span className="text-[10px] text-white/40 uppercase tracking-wider">Conversion</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                      className="h-full bg-brand-purple" 
                    />
                  </div>
                  <div className="h-2 w-2/3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '65%' }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', delay: 0.5 }}
                      className="h-full bg-brand-blue" 
                    />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-8 right-8 w-72 glass rounded-xl p-6 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">SEO Optimized</div>
                    <div className="text-[10px] text-white/40">Rank #1 Ready</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="h-8 w-full bg-white/5 rounded-md" />
                  ))}
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-brand-purple/20 blur-3xl rounded-full" />
                  <div className="relative w-24 h-24 rounded-full glass flex items-center justify-center border-brand-purple/30">
                    <Zap className="w-10 h-10 text-brand-purple fill-brand-purple" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const logos = [
    { name: 'LUMINA', icon: <Layers className="w-5 h-5" /> },
    { name: 'IPSUM', icon: <Globe className="w-5 h-5" /> },
    { name: 'LOCO', icon: <Cpu className="w-5 h-5" /> },
    { name: 'VORTEX', icon: <Zap className="w-5 h-5" /> },
    { name: 'NEXUS', icon: <Infinity className="w-5 h-5" /> },
  ];

  return (
    <section className="py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-medium text-white/40 mb-12 tracking-widest uppercase">
          Trusted by 2,500+ startups worldwide
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-2 group cursor-pointer">
              {logo.icon}
              <span className="font-bold tracking-tighter text-xl group-hover:text-white transition-colors">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BentoGrid = () => {
  return (
    <section className="py-32 bg-[#0C0C0E]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Websites Built for <br />
            <span className="text-white/40">Scale and Conversion</span>
          </h2>
          <p className="max-w-xl text-white/60">
            We don't just build websites; we build digital engines that drive growth 
            and captivate your audience from the first click.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="md:col-span-2 glass rounded-[2.5rem] p-10 relative overflow-hidden group">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/20 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-brand-purple" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Conversion-First <br /> Design Strategy</h3>
              <p className="text-white/50 max-w-sm mb-8">
                Every pixel is placed with intent. We use data-driven design to ensure your visitors take the actions that matter most.
              </p>
              <div className="flex items-center gap-4">
                <div className="h-1.5 w-32 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-brand-purple" />
                </div>
                <span className="text-xs font-mono text-white/40">CTR +45%</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Card 2 */}
          <div className="glass rounded-[2.5rem] p-10 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-brand-blue/20 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-brand-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Modern Tech Stack</h3>
              <p className="text-white/50">
                Built with React, Next.js, and Tailwind for unmatched speed and reliability.
              </p>
            </div>
            <div className="mt-8 flex -space-x-3">
              {[1,2,3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark bg-white/10 flex items-center justify-center text-[10px] font-bold">
                  U{i}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-brand-dark bg-brand-purple flex items-center justify-center text-[10px] font-bold">
                +12
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass rounded-[2.5rem] p-10 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Lightning Performance</h3>
            <p className="text-white/50 mb-8">
              Sub-second load times that keep your users engaged and boost your SEO rankings.
            </p>
            <div className="relative h-24 flex items-end gap-1">
              {[95, 98, 92, 100, 96, 99, 97].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  className="flex-1 bg-emerald-500/20 rounded-t-sm"
                />
              ))}
            </div>
          </div>

          {/* Card 4 */}
          <div className="md:col-span-2 glass rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-10 overflow-hidden">
            <div className="flex-1">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Global Scalability</h3>
              <p className="text-white/50">
                Websites that grow with you. From MVP to enterprise, our architecture handles it all.
              </p>
            </div>
            <div className="flex-1 relative">
              <div className="w-full aspect-square rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <div className="w-16 h-16 rounded-full bg-brand-purple flex items-center justify-center glow-purple animate-pulse">
                  <Layers className="w-8 h-8 text-white" />
                </div>
                {/* Decorative circles */}
                <div className="absolute inset-0 border border-white/5 rounded-full scale-75" />
                <div className="absolute inset-0 border border-white/5 rounded-full scale-50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "UI/UX Design",
      desc: "Stunning, intuitive interfaces that provide world-class user experiences for your customers.",
      icon: <Layers className="w-6 h-6" />,
      color: "text-blue-400"
    },
    {
      title: "Web Development",
      desc: "Clean, performant code built with the latest technologies for a future-proof digital presence.",
      icon: <Zap className="w-6 h-6" />,
      color: "text-purple-400"
    },
    {
      title: "SEO & Performance",
      desc: "Optimized for speed and search engines to ensure your startup gets the visibility it deserves.",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "text-emerald-400"
    },
    {
      title: "Brand Identity",
      desc: "Cohesive visual systems that tell your story and build trust with your target audience.",
      icon: <Globe className="w-6 h-6" />,
      color: "text-orange-400"
    }
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Our Expertise
          </h2>
          <p className="max-w-2xl mx-auto text-white/60">
            We specialize in building the digital foundations that help startups 
            stand out in a crowded marketplace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl glass hover:bg-white/10 transition-all cursor-default"
            >
              <div className={`mb-6 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-purple/20 via-transparent to-brand-blue/20" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8">
            Ready to Build Your <span className="font-serif italic font-normal">Presence</span>?
          </h2>
          <p className="max-w-xl mx-auto text-lg text-white/60 mb-12">
            Join the elite startups building their digital future with NovaLaunch. 
            Let's create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-black font-bold hover:bg-white/90 transition-all flex items-center justify-center gap-2">
              Start Your Project
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-full glass text-white font-bold hover:bg-white/10 transition-all">
              View Our Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">NovaLaunch</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              Crafting high-performance digital experiences for the next generation of startups.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Development</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SEO Optimization</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Branding</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">Our Work</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Process</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5 text-xs text-white/30">
          <p>© 2026 NovaLaunch Agency. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-purple/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <BentoGrid />
        <Services />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
