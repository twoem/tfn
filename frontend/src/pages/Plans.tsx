import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Check, Zap, Info, ShieldCheck, Globe, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

interface Plan {
  _id: string;
  name: string;
  speed: string;
  price: number;
  features: string[];
}

const Plans = () => {
  const { data: plans, isLoading, error } = useQuery<Plan[]>({
    queryKey: ['plans'],
    queryFn: async () => {
      const response = await axios.get('/api/plans');
      return response.data;
    },
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="section-tight pt-16 pb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight"
          >
            Simple, Transparent <span className="text-primary">Pricing.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 mt-4 max-w-2xl mx-auto font-medium"
          >
            Choose the speed that fits your lifestyle. All plans include free installation and a premium Wi-Fi router.
          </motion.p>
        </div>
      </div>

      <div className="section-tight py-16">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Loading Best Deals</p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 font-bold text-xl">Unable to fetch plans.</p>
            <button className="mt-4 text-primary font-bold hover:underline" onClick={() => window.location.reload()}>Try Again</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans?.map((plan, index) => (
              <motion.div
                key={plan._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`bg-white rounded-3xl p-8 border transition-all duration-500 flex flex-col relative overflow-hidden ${index === 2 ? 'ring-4 ring-primary shadow-2xl scale-105 z-10' : 'border-gray-100 shadow-sm hover:shadow-xl'}`}
              >
                {index === 2 && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest">Popular</div>
                )}

                <div className="mb-8">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-gray-900">R{plan.price}</span>
                    <span className="text-gray-400 text-sm font-bold">/mo</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl mb-8 border border-gray-100">
                  <div className="bg-primary/10 text-primary p-2 rounded-xl">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">Top Speed</p>
                    <p className="text-xl font-black text-gray-900 leading-none">{plan.speed}</p>
                  </div>
                </div>

                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 font-medium">
                      <div className="bg-green-100 text-green-600 rounded-full p-0.5 mt-0.5">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-2xl font-black text-sm transition-all shadow-lg active:scale-[0.98] ${index === 2 ? 'bg-primary text-white hover:bg-primary-dark shadow-primary/30' : 'bg-gray-900 text-white hover:bg-black shadow-gray-900/20'}`}>
                  Select Plan
                </button>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-20 bg-gray-900 rounded-[2rem] p-10 md:p-16 relative overflow-hidden text-white flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h4 className="text-3xl font-black mb-4 leading-tight">Need a custom enterprise solution?</h4>
            <p className="text-gray-400 font-medium leading-relaxed">For business complexes, gated estates, or high-bandwidth enterprises, we design bespoke network architectures that never slow down.</p>
          </div>
          <div className="relative z-10 shrink-0">
             <button className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-primary/30 transition-all active:scale-95">
                Contact Enterprise
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;
