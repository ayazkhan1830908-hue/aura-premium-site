'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, Cpu, Zap, Shield, BarChart3, Terminal, Globe, 
  ArrowRight, Check, Menu, X, Play, Sparkles, 
  Users, MessageSquare, HelpCircle, Star, DollarSign, Clock, Layers
} from 'lucide-react';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Animation Constants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-teal-500/30 selection:text-teal-200 overflow-x-hidden font-sans antialiased">
      
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#030712]/70 backdrop-blur-md border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="p-2 bg-gradient-to-tr from-teal-500 to-blue-600 rounded-lg shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Aura.ai</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#showcase" className="hover:text-white transition-colors">Showcase</a>
            <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 rounded-lg shadow-lg shadow-teal-500/10 transition-all duration-200 transform hover:-translate-y-0.5">
              Get Started
            </button>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-slate-400 hover:text-white">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden border-b border-slate-800 bg-[#030712] px-4 pt-2 pb-6 space-y-4">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-400 text-lg">Features</a>
            <a href="#showcase" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-400 text-lg">Showcase</a>
            <a href="#benefits" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-400 text-lg">Benefits</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-400 text-lg">Pricing</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-400 text-lg">Testimonials</a>
            <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-400 text-lg">FAQ</a>
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <button className="py-2 text-slate-300 font-medium">Sign In</button>
              <button className="py-2.5 text-center text-white bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg font-medium">Get Started</button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-teal-500/10 via-blue-500/5 to-transparent blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs sm:text-sm font-medium text-teal-400 shadow-xl">
            <Sparkles className="w-4 h-4 text-teal-400 animate-pulse" /> Next-Gen AI Integration Engine
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeIn} className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.1] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Automate Your SaaS Workflow with Artificial Intelligence
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeIn} className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal">
            Deploy hyper-intelligent AI agents that optimize infrastructure, manage operations, and generate scale analytics in real time.
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-xl shadow-teal-500/20 transition-all flex items-center justify-center gap-2 group">
              Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
              <Play className="w-4 h-4 text-slate-400 fill-slate-400" /> Watch Demo
            </button>
          </motion.div>

          {/* Product Dashboard Mockup */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="pt-12 max-w-5xl mx-auto">
            <div className="relative rounded-2xl border border-slate-800 bg-slate-950/60 p-2 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center gap-2 px-3 pb-3 pt-1 border-b border-slate-900">
                <div className="w-3 h-3 rounded-full bg-rose-500/40" /><div className="w-3 h-3 rounded-full bg-amber-500/40" /><div className="w-3 h-3 rounded-full bg-emerald-500/40" />
              </div>
              <div className="bg-[#050b18] rounded-xl overflow-hidden aspect-[16/10] flex border border-slate-900">
                <div className="w-1/5 border-r border-slate-900 p-4 hidden sm:block space-y-4 text-left bg-[#030712]/50">
                  <div className="h-6 bg-slate-900 rounded-md w-3/4" />
                  <div className="space-y-2 pt-4">
                    <div className="h-4 bg-slate-900 rounded w-full" />
                    <div className="h-4 bg-slate-900 rounded w-5/6" />
                    <div className="h-4 bg-slate-900 rounded w-4/5" />
                  </div>
                </div>
                <div className="flex-1 p-6 space-y-6 text-left">
                  <div className="flex justify-between items-center"><div className="h-7 bg-slate-900 rounded w-1/3" /><div className="h-7 bg-slate-900 rounded w-20" /></div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-24 bg-slate-900/60 border border-slate-800 rounded-xl p-4" />
                    <div className="h-24 bg-slate-900/60 border border-slate-800 rounded-xl p-4" />
                    <div className="h-24 bg-slate-900/60 border border-slate-800 rounded-xl p-4" />
                  </div>
                  <div className="h-40 bg-slate-900/20 rounded-xl border border-slate-800/60 flex items-end p-4">
                    <div className="w-full flex items-end gap-2 h-full pt-4">
                      <div className="bg-teal-500/20 border border-teal-500/40 w-full h-1/3 rounded-t" />
                      <div className="bg-blue-500/20 border border-blue-500/40 w-full h-2/3 rounded-t" />
                      <div className="bg-teal-500/30 border border-teal-500/50 w-full h-1/2 rounded-t" />
                      <div className="bg-blue-500/30 border border-blue-500/50 w-full h-5/6 rounded-t" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TRUSTED BY SECTION */}
      <section className="py-12 border-y border-slate-900 bg-slate-950/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-8">Trusted by hyper-growth technology companies</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale contrast-200 text-lg font-bold">
            <div className="flex items-center gap-1.5"><Terminal className="w-5 h-5" /> Vercel</div>
            <div className="flex items-center gap-1.5"><Cpu className="w-5 h-5" /> Linear</div>
            <div className="flex items-center gap-1.5"><Zap className="w-5 h-5" /> Stripe</div>
            <div className="flex items-center gap-1.5"><Shield className="w-5 h-5" /> Supabase</div>
          </div>
        </div>
      </section>

      {/* 4. FEATURES SECTION */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">Engineered to Accelerate Growth</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base sm:text-lg">Everything you need to ship automated AI features at record scale.</p>
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Bot className="text-teal-400" />, title: 'Autonomous Agents', desc: 'Deploy intelligent software bots trained to perform multi-step structural cloud executions.' },
            { icon: <Zap className="text-amber-400" />, title: 'Real-time Streaming', desc: 'Process structured logs and infrastructure changes immediately with sub-millisecond lag.' },
            { icon: <Shield className="text-blue-400" />, title: 'Enterprise Guardrails', desc: 'Advanced identity control frameworks built entirely on elite corporate security protocols.' },
            { icon: <BarChart3 className="text-indigo-400" />, title: 'Predictive Metrics', desc: 'Forecast future pipeline requirements using custom deep neural network patterns.' },
            { icon: <Terminal className="text-rose-400" />, title: 'Developer SDKs', desc: 'Native developer components optimized perfectly for Next.js, Go, Python, and Rust.' },
            { icon: <Globe className="text-emerald-400" />, title: 'Global Multi-region', desc: 'Edge-optimized computing matrix ensures absolute availability in every global region.' },
          ].map((feat, idx) => (
            <motion.div key={idx} variants={fadeIn} whileHover={{ y: -5 }} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all group">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 w-fit mb-5 group-hover:scale-110 transition-transform">{feat.icon}</div>
              <h3 className="text-lg font-semibold text-slate-100 mb-2">{feat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. PRODUCT SHOWCASE */}
      <section id="showcase" className="py-24 bg-slate-950/40 border-y border-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-teal-400 uppercase">Unified AI Command</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Full Operational Control Over Automated Workflows</h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Connect your codebase and cloud dashboards securely. Aura AI monitors data streaming paths, maps computational efficiency, and fixes backend bottlenecks automatically.
            </p>
            <div className="p-4 bg-[#0b1329]/40 border border-slate-800 rounded-xl space-y-2 font-mono text-xs text-slate-300">
              <div className="text-slate-500">// AURA_LIVE_JOURNAL</div>
              <p className="text-blue-400">⚡ Connecting global server matrix in region...</p>
              <p className="text-emerald-400 font-bold">✓ Action complete: Traffic rerun to alternative proxy node.</p>
            </div>
          </div>
          <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl shadow-2xl relative">
            <div className="h-64 flex flex-col justify-between">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <span className="text-sm font-semibold">Analytics Realtime Stream</span>
                <span className="px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/20 text-teal-400 text-[10px]">Active</span>
              </div>
              <div className="flex items-end gap-3 h-32 pt-4">
                <div className="w-full bg-slate-800 rounded h-1/2" /><div className="w-full bg-gradient-to-t from-teal-500 to-blue-500 rounded h-4/5" /><div className="w-full bg-slate-800 rounded h-2/3" /><div className="w-full bg-gradient-to-t from-teal-500 to-blue-500 rounded h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BENEFITS SECTION */}
      <section id="benefits" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Why Scaling Startups Choose Aura.ai</h2>
          <p className="text-slate-400 max-w-md mx-auto text-sm sm:text-base">Built to solve enterprise complexity and boost engineering capacity.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Clock className="w-5 h-5 text-teal-400" />, title: '85% Time Saving', desc: 'Automate repetitive deployments and environment setup instantly.' },
            { icon: <DollarSign className="w-5 h-5 text-amber-400" />, title: '40% Cost Reduction', desc: 'Smart auto-scaling turns off waste server clusters automatically.' },
            { icon: <Layers className="w-5 h-5 text-blue-400" />, title: 'Full Automation', desc: 'Micro-agents detect system anomalies and self-heal backend bugs.' },
            { icon: <Users className="w-5 h-5 text-indigo-400" />, title: 'Productivity Boost', desc: 'Keep your devs focused on core building instead of server maintenance.' },
          ].map((benefit, idx) => (
            <div key={idx} className="p-5 bg-slate-900/30 border border-slate-850 rounded-xl space-y-3">
              <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 w-fit">{benefit.icon}</div>
              <h4 className="font-semibold text-slate-200">{benefit.title}</h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section id="pricing" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">Transparent Pricing for Any Scale</h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base">Start building completely free. Upgrade easily as your data stream expands.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Starter', price: '$0', desc: 'Perfect for local experiments and hobby code.', features: ['3 Custom AI Agents', '10,000 Stream Requests/mo', 'Basic Dashboard Access', 'Community Discord Support'], premium: false },
            { name: 'Pro', price: '$49', desc: 'Engineered for growing production SaaS startups.', features: ['Unlimited Active Agents', '500,000 Stream Requests/mo', 'Advanced Metrics Analytics', 'Priority Slack Support (2h)', 'Custom Developer SDK access'], premium: true },
            { name: 'Enterprise', price: 'Custom', desc: 'Custom architectures designed for large platforms.', features: ['Dedicated Machine Clusters', 'Unlimited Volume Logs', 'Custom Agent Tuning Suite', '24/7 Phone Support Matrix', 'Dedicated Account Architects'], premium: false },
          ].map((tier, idx) => (
            <div key={idx} className={`p-8 rounded-2xl border bg-slate-950/60 relative flex flex-col justify-between shadow-2xl transition-all hover:-translate-y-1 ${tier.premium ? 'border-teal-500/60 shadow-teal-500/5 md:scale-105 z-10' : 'border-slate-850'}`}>
              {tier.premium && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-teal-500 to-blue-600 text-[11px] font-bold tracking-widest text-white uppercase rounded-full shadow-lg">Most Popular</span>}
              <div className="space-y-6">
                <div><h3 className="text-xl font-bold text-slate-100">{tier.name}</h3><p className="text-slate-400 text-xs mt-1.5 leading-relaxed min-h-[32px]">{tier.desc}</p></div>
                <div className="flex items-baseline gap-1 pt-2 border-b border-slate-900 pb-6"><span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">{tier.price}</span>{tier.price !== 'Custom' && <span className="text-slate-500 text-xs font-medium">/mo</span>}</div>
                <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex gap-3 items-center"><Check className="w-4 h-4 text-teal-400 shrink-0" /> <span>{feat}</span></li>
                  ))}
                </ul>
              </div>
              <button className={`w-full py-3.5 px-4 font-semibold rounded-xl text-xs sm:text-sm mt-8 transition-all ${tier.premium ? 'bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:from-teal-400 hover:to-blue-500' : 'bg-slate-900 text-slate-200 hover:bg-slate-800 border border-slate-800'}`}>
                {tier.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-slate-950/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center"><h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">Validated by Engineering Leaders</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah Jenkins', role: 'VP of Product, CloudFlow', review: 'Aura AI optimized our entire telemetry layout in under 48 hours. The Next.js integration was smooth as butter.' },
              { name: 'Alex Rivera', role: 'Principal Architect, LinearScale', review: 'The autonomous error repair protocols saved our engineering team from three major system crashes this quarter.' },
              { name: 'Marcus Chen', role: 'Co-founder, DevPulse', review: 'Stripe-level simplicity combined with ultra-clean design components. Truly premium frontend architecture.' },
            ].map((test, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-850 shadow-xl space-y-4">
                <div className="flex gap-0.5 text-amber-400">{Array(5).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}</div>
                <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">"{test.review}"</p>
                <div className="pt-2 border-t border-slate-900/65">
                  <p className="font-semibold text-slate-200 text-xs sm:text-sm">{test.name}</p>
                  <p className="text-slate-500 text-[11px] font-medium">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq" className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-center text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: 'How difficult is it to integrate the Next.js SDK?', a: 'You can integrate Aura AI into any Next.js app with just a simple npm command and a few client wrapper lines. It works flawlessly with both App Router and Pages Router.' },
            { q: 'Is my system dashboard telemetry data safe?', a: 'Absolutely. Aura AI encrypts all server log data streams at rest and in transit using industrial-grade AES-256 security frameworks.' },
            { q: 'Can I cancel or change my premium plan later?', a: 'Yes, you can easily upgrade, downgrade, or cancel your active tier subscription inside your personal billing dashboard panel at any time.' },
          ].map((faq, idx) => (
            <div key={idx} className="rounded-xl bg-slate-900/40 border border-slate-850 overflow-hidden cursor-pointer" onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}>
              <div className="p-5 flex justify-between items-center font-medium text-slate-100 text-sm sm:text-base">
                <span>{faq.q}</span>
                <HelpCircle className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === idx ? 'rotate-180 text-teal-400' : ''}`} />
              </div>
              {activeFaq === idx && <div className="px-5 pb-5 text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-slate-900/50 pt-3">{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* 10. FINAL CTA SECTION */}
      <section className="py-24 relative overflow-hidden border-t border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">Ready to Automate Your Operations?</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">Join thousands of high-velocity developer squads shipping faster dashboards today.</p>
          <button className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-2xl transition-all flex items-center justify-center gap-2 mt-4 mx-auto group">
            Deploy Free Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="border-t border-slate-900 bg-[#02050c] py-12 text-xs sm:text-sm text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-slate-900 border border-slate-800 rounded"><Bot className="w-4 h-4 text-teal-400" /></div>
            <span className="font-bold text-slate-400 tracking-tight">Aura.ai</span>
          </div>
          <p className="font-medium">© {new Date().getFullYear()} Aura AI Platforms Inc. All global rights reserved.</p>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}