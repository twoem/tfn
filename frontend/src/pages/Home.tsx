import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Headphones, CheckCircle2, BarChart3, Globe2, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative fibre-gradient text-white pt-20 pb-24 md:pt-32 md:pb-40">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-[120px]"></div>
          <div className="absolute top-[40%] -right-[5%] w-[30%] h-[30%] bg-blue-400/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="section-tight relative z-10 flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-3/5 space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-bold tracking-wider uppercase text-blue-100">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
              Next-Gen Fibre Network
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
              Speed That <span className="text-blue-300">Redefines</span> Possible.
            </h1>
            <p className="text-xl text-blue-50/80 max-w-xl leading-relaxed font-medium">
              Ultra-reliable, symmetrical fibre internet starting from R399. No caps, no throttles, just pure performance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/plans" className="bg-white text-primary px-8 py-4 rounded-xl font-black hover:bg-blue-50 transition-all flex items-center gap-2 shadow-2xl shadow-blue-900/20 group">
                Check Availability <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-black hover:bg-white/20 transition-all">
                Contact Sales
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-4 text-sm text-blue-100/60 font-semibold">
              <div className="flex items-center gap-2"><CheckCircle2 size={16} /> No Contracts</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={16} /> Free Installation</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={16} /> 24/7 Support</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:w-2/5 relative"
          >
            <div className="relative z-20 bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl shadow-3xl">
               <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Latency', val: '2ms', icon: Activity },
                    { label: 'Uptime', val: '99.9%', icon: Shield },
                    { label: 'Speed', val: '1Gbps', icon: Zap },
                    { label: 'Global', val: 'Direct', icon: Globe2 },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <stat.icon className="text-blue-300 mb-2" size={20} />
                      <p className="text-[10px] uppercase font-bold text-blue-100/60">{stat.label}</p>
                      <p className="text-xl font-black">{stat.val}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="section-tight">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">Why Twoem Fibre</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight">Built for the Modern World</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-modern bg-white p-8">
              <div className="w-14 h-14 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Zap size={30} />
              </div>
              <h4 className="text-xl font-bold mb-3">Symmetrical Speed</h4>
              <p className="text-gray-500 leading-relaxed">Equal upload and download speeds, perfect for video calls, streaming, and large file transfers.</p>
            </div>
            <div className="card-modern bg-white p-8">
              <div className="w-14 h-14 bg-green-50 text-secondary rounded-2xl flex items-center justify-center mb-6">
                <Shield size={30} />
              </div>
              <h4 className="text-xl font-bold mb-3">Unbreakable Stability</h4>
              <p className="text-gray-500 leading-relaxed">Our fibre is unaffected by weather or interference. Reliable connectivity when you need it most.</p>
            </div>
            <div className="card-modern bg-white p-8">
              <div className="w-14 h-14 bg-orange-50 text-accent rounded-2xl flex items-center justify-center mb-6">
                <BarChart3 size={30} />
              </div>
              <h4 className="text-xl font-bold mb-3">Unlimited Data</h4>
              <p className="text-gray-500 leading-relaxed">No data caps, no fair usage policies, and no hidden throttles. Truly uncapped and unshaped.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Stats Banner */}
      <section className="bg-gray-900 text-white py-16">
        <div className="section-tight grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-black text-primary mb-1">5k+</p>
            <p className="text-xs uppercase font-bold text-gray-500 tracking-widest">Happy Homes</p>
          </div>
          <div>
            <p className="text-4xl font-black text-primary mb-1">99%</p>
            <p className="text-xs uppercase font-bold text-gray-500 tracking-widest">Service Uptime</p>
          </div>
          <div>
            <p className="text-4xl font-black text-primary mb-1">10ms</p>
            <p className="text-xs uppercase font-bold text-gray-500 tracking-widest">Avg. Latency</p>
          </div>
          <div>
            <p className="text-4xl font-black text-primary mb-1">24/7</p>
            <p className="text-xs uppercase font-bold text-gray-500 tracking-widest">Expert Support</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
