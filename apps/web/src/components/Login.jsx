import React from 'react';
import { motion } from 'framer-motion';

export default function Login({ setUserRole }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #e5e7eb 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 z-10"
      >
        <div className="bg-slate-900 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl -ml-8 -mb-8"></div>
          <h2 className="text-4xl font-black text-white tracking-tight relative z-10">VendorBridge</h2>
          <p className="text-gray-400 font-medium mt-2 text-sm relative z-10">Enterprise Procurement ERP</p>
        </div>
        
        <div className="p-8">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest text-center mb-6">God-Level Demo Bypass</p>
          <div className="space-y-4">
            <button
              onClick={() => setUserRole('admin')}
              className="w-full bg-slate-900 hover:bg-black text-white font-black py-4 rounded-xl transition-all shadow-xl hover:-translate-y-1 border border-slate-700 flex items-center justify-center gap-2"
            >
              Login as System Admin
            </button>
            <button
              onClick={() => setUserRole('vendor')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-xl transition-all shadow-xl hover:-translate-y-1 border border-indigo-500 flex items-center justify-center gap-2"
            >
              Login as Vendor
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
