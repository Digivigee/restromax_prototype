'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Utensils, 
  ShoppingBag, 
  Package, 
  Receipt,
  Users,
  ShieldCheck,
  Zap,
  Star,
  Check,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  } as const;

  const features = [
    { title: 'Interactive KDS Board', desc: 'Drag-and-drop orders on a real-time Kanban queue with preparation timer warnings.', icon: ShoppingBag, color: 'text-orange-500 bg-orange-500/10' },
    { title: '2D Visual Floor Planner', desc: 'Custom-drawn layout maps to track occupancy, seated walk-ins, dirty tables, and bills.', icon: Utensils, color: 'text-blue-500 bg-blue-500/10' },
    { title: 'Live Thermal Configurator', desc: 'Draft custom goodbye notes or tax VAT parameters and watch your receipt update in real-time.', icon: Receipt, color: 'text-emerald-500 bg-emerald-500/10' },
    { title: 'Ingredient & Stock Replenisher', desc: 'Automated warnings on low and out-of-stock items, plus single-click bulk refilling.', icon: Package, color: 'text-purple-500 bg-purple-500/10' },
    { title: 'Attendance & Payroll Tracker', desc: 'Clock in shifts, calculate overtime hourly bonuses, and wire salaries directly.', icon: Users, color: 'text-pink-500 bg-pink-500/10' },
    { title: 'SaaS Audits & PDF Exports', desc: 'Generate printable invoices and comprehensive shift reports on peak occupancy times.', icon: Zap, color: 'text-amber-500 bg-amber-500/10' },
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-150 relative overflow-hidden font-sans select-none">
      
      {/* Background Graphic Accents */}
      <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-orange-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-amber-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="h-20 w-full max-w-7xl mx-auto px-6 flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white font-bold shadow-md shadow-orange-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
            MaxRestro
          </span>
        </div>

        <a 
          href="/dashboard"
          className="inline-flex items-center space-x-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-all shadow-md shadow-orange-500/10 hover:scale-102"
        >
          <span>Enter Terminal</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-20 text-center space-y-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 px-3 py-1 text-xs font-bold text-orange-400"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Next-Generation Restaurant OS Prototype</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto text-white"
        >
          Manage your restaurant from one beautiful{" "}
          <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
            SaaS Platform
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed"
        >
          The visually complete frontend-only terminal designed for kitchen commanders, restaurant owners, and staff managers. Explore drag-and-drop KDS lines, floor configurations, and thermal configurators.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-xl bg-orange-500 hover:bg-orange-600 px-6 py-3.5 text-base font-bold text-white transition-all shadow-lg shadow-orange-500/20 hover:scale-103"
          >
            <span>Launch Live Demo</span>
            <ArrowRight className="h-5 w-5" />
          </a>
          <a 
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900 px-6 py-3.5 text-base font-bold text-zinc-300 transition-colors"
          >
            <span>Explore Features</span>
          </a>
        </motion.div>

        {/* Mock Graphic Teaser Dashboard */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-10 max-w-4xl mx-auto relative group"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-orange-500/20 to-transparent blur-xl opacity-50 pointer-events-none group-hover:opacity-75 transition-opacity" />
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-2.5 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <img 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1000&auto=format&fit=crop&q=80" 
              alt="MaxRestro Dashboard View"
              className="w-full rounded-xl object-cover h-64 sm:h-96 opacity-90 border border-zinc-800/80"
            />
            {/* Play button Overlay trigger */}
            <a 
              href="/dashboard"
              className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/30 transition-colors cursor-pointer"
            >
              <div className="h-14 w-14 rounded-full bg-white text-zinc-950 flex items-center justify-center font-bold shadow-2xl hover:scale-108 transition-transform">
                <ArrowRight className="h-6 w-6 ml-0.5" />
              </div>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Product statistics banner */}
      <section className="border-y border-zinc-900 bg-zinc-950/20 py-10 relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white">99.8%</h4>
            <p className="text-xs text-zinc-500 mt-1 uppercase font-semibold">Kitchen Order Accuracy</p>
          </div>
          <div>
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white">12 mins</h4>
            <p className="text-xs text-zinc-500 mt-1 uppercase font-semibold">Average Prep Time reduction</p>
          </div>
          <div>
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white">100%</h4>
            <p className="text-xs text-zinc-500 mt-1 uppercase font-semibold">Frontend-Only Prototype</p>
          </div>
          <div>
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white">No DB</h4>
            <p className="text-xs text-zinc-500 mt-1 uppercase font-semibold">Requires Zero Database Setup</p>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24 relative z-10 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-2xl sm:text-4xl font-bold text-white">Everything needed to run a premium eatery</h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
            MaxRestro delivers complete operational command. Explore beautiful components built for rapid pair iteration.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-6 space-y-4 hover:border-orange-500/30 transition-all hover:bg-zinc-950 hover:scale-102 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${feat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-base text-white">{feat.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section className="border-t border-zinc-900 py-24 relative z-10 bg-zinc-950/10">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-2xl sm:text-4xl font-bold text-white">Simple, transparent subscription</h2>
            <p className="text-xs text-zinc-400">
              Pick the tier that fits your establishment. Save 20% on annual billing!
            </p>

            {/* Toggle switch */}
            <div className="flex items-center justify-center gap-3 pt-4">
              <span className={`text-xs font-semibold ${!isAnnual ? 'text-white' : 'text-zinc-500'}`}>Monthly</span>
              <button 
                type="button"
                onClick={() => setIsAnnual(!isAnnual)}
                className="w-10 h-6 bg-zinc-800 rounded-full p-1 relative flex items-center cursor-pointer"
              >
                <div className={`h-4 w-4 rounded-full bg-orange-500 absolute transition-all ${isAnnual ? 'right-1' : 'left-1'}`} />
              </button>
              <span className={`text-xs font-semibold flex items-center gap-1.5 ${isAnnual ? 'text-white' : 'text-zinc-500'}`}>
                <span>Annually</span>
                <span className="rounded bg-orange-500/10 text-orange-400 font-bold px-1 py-0.2 text-[9px] uppercase">Save 20%</span>
              </span>
            </div>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Starter Tier */}
            <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Cafe Starter</span>
                <h3 className="text-xl font-bold text-white">Bistro Lite</h3>
                <p className="text-xs text-zinc-400">Perfect for single locations, coffee shops, and pop-up bars.</p>
                <div className="py-2">
                  <span className="text-4xl font-extrabold text-white">${isAnnual ? '39' : '49'}</span>
                  <span className="text-xs text-zinc-500"> / month</span>
                </div>
                <div className="border-t border-zinc-900 pt-4 space-y-2 text-xs">
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> 1 Location Support</div>
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> KDS Kanban order board</div>
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> 2D Table visualizer</div>
                  <div className="flex items-center text-zinc-500"><X className="h-4 w-4 mr-2 shrink-0" /> Receipt Live Configurator</div>
                  <div className="flex items-center text-zinc-500"><X className="h-4 w-4 mr-2 shrink-0" /> Shift Payroll Manager</div>
                </div>
              </div>
              <a 
                href="/dashboard"
                className="w-full py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-center font-bold text-xs text-white border border-zinc-800 block"
              >
                Enter Demo Terminal
              </a>
            </div>

            {/* Pro Tier */}
            <div className="rounded-xl border border-orange-500/20 bg-zinc-950 p-6 flex flex-col justify-between space-y-6 relative shadow-lg shadow-orange-500/5">
              <div className="absolute top-4 right-4 rounded-full bg-orange-500/10 text-orange-400 font-bold px-2 py-0.5 text-[9px] uppercase tracking-wide">
                Most Popular
              </div>

              <div className="space-y-4">
                <span className="text-[10px] text-orange-500 font-bold uppercase tracking-wider block">Enterprise Bistro</span>
                <h3 className="text-xl font-bold text-white">Grande Restro Pro</h3>
                <p className="text-xs text-zinc-400">Complete command center with receipt template designers and payroll hooks.</p>
                <div className="py-2">
                  <span className="text-4xl font-extrabold text-white">${isAnnual ? '99' : '129'}</span>
                  <span className="text-xs text-zinc-500"> / month</span>
                </div>
                <div className="border-t border-zinc-900 pt-4 space-y-2 text-xs">
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> Unlimited Locations</div>
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> High Performance KDS</div>
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> Unlimited Table floor plans</div>
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> Receipt Live Configurator</div>
                  <div className="flex items-center"><Check className="h-4 w-4 mr-2 text-orange-500 shrink-0" /> Shift Payroll Manager</div>
                </div>
              </div>
              <a 
                href="/dashboard"
                className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-center font-bold text-xs text-white block shadow-md"
              >
                Enter Demo Terminal
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-10 relative z-10 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500 text-white font-bold text-xs shadow-md">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <span className="font-bold text-white">MaxRestro</span>
            <span>© 2026. All rights reserved.</span>
          </div>
          <div className="flex space-x-6">
            <a href="/dashboard" className="hover:underline hover:text-white">Live Demo</a>
            <a href="#features" className="hover:underline hover:text-white">Core features</a>
            <a href="https://nextjs.org" className="hover:underline hover:text-white" target="_blank">Next.js Framework</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
