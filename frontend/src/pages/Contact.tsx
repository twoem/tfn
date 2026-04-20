import React from 'react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Send, Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    customerName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = React.useState(false);

  const mutation = useMutation({
    mutationFn: (newTicket: typeof formData) => {
      return axios.post('/api/tickets', newTicket);
    },
    onSuccess: () => {
      setSubmitted(true);
      setFormData({ customerName: '', email: '', phone: '', message: '' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="section-tight pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Sidebar Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-primary font-black uppercase tracking-[0.4em] text-xs"
              >
                Connect With Us
              </motion.h2>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-[0.9]"
              >
                Let's Get <br />
                <span className="text-gray-400">Connected.</span>
              </motion.h1>
              <p className="text-xl text-gray-500 font-medium max-w-md leading-relaxed">
                Ready to experience the future of internet? Our team is standing by to assist you with installation or support.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
               {[
                 { icon: Phone, label: 'Voice Support', val: '+27 123 456 789', color: 'bg-blue-50 text-blue-600' },
                 { icon: Mail, label: 'Email Inquiry', val: 'info@twoem.co.za', color: 'bg-purple-50 text-purple-600' },
                 { icon: MapPin, label: 'HQ Location', val: '123 Fibre Lane, JHB', color: 'bg-orange-50 text-orange-600' },
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-6 group cursor-default">
                    <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 shadow-sm`}>
                       <item.icon size={24} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{item.label}</p>
                       <p className="text-lg font-bold text-gray-900">{item.val}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="pt-6">
               <a
                href="https://wa.me/27123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-green-500 text-white px-8 py-5 rounded-[2rem] font-black text-lg hover:bg-green-600 hover:shadow-2xl hover:shadow-green-500/30 transition-all group"
              >
                <MessageCircle size={28} /> Instant WhatsApp Support <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-50 p-8 md:p-12 rounded-[3rem] border border-gray-100 shadow-2xl shadow-gray-200/50"
            >
              {submitted ? (
                <div className="text-center py-20 space-y-6">
                  <div className="inline-block p-6 bg-green-100 text-green-600 rounded-full animate-bounce">
                    <Send size={48} />
                  </div>
                  <h2 className="text-3xl font-black text-gray-900">Message Transmitted!</h2>
                  <p className="text-gray-500 font-medium text-lg">We've received your signal and will respond within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-black uppercase tracking-widest text-xs hover:underline pt-4"
                  >
                    Reset Connection
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                      <input
                        type="text"
                        required
                        className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none text-gray-900 font-medium shadow-sm"
                        placeholder="John Doe"
                        value={formData.customerName}
                        onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                      <input
                        type="email"
                        required
                        className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none text-gray-900 font-medium shadow-sm"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none text-gray-900 font-medium shadow-sm"
                      placeholder="+27 00 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">How can we assist?</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none text-gray-900 font-medium shadow-sm resize-none"
                      placeholder="Tell us about your requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className={`w-full py-5 rounded-2xl font-black text-white text-lg transition-all flex items-center justify-center gap-3 shadow-xl ${mutation.isPending ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primary-dark shadow-primary/30 active:scale-[0.98]'}`}
                  >
                    {mutation.isPending ? 'Transmitting...' : 'Establish Connection'} <Send size={20} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
