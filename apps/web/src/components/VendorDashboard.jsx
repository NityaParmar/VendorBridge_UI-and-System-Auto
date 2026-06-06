import React from 'react';
import { mockMetrics } from '../mockData';
import { motion } from 'framer-motion';

export default function VendorDashboard() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Vendor Portal</h2>
      <div className="grid grid-cols-4 gap-6 mb-8">
        {Object.entries(mockMetrics.vendor).map(([key, val], i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
            key={key} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 border-t-4 border-t-indigo-500 hover:shadow-md transition-shadow"
          >
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{key.replace(/([A-Z])/g, ' $1')}</p>
            <p className="text-3xl font-black text-slate-900 mt-2">{val}</p>
          </motion.div>
        ))}
      </div>
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-64">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        </div>
        <h3 className="font-bold text-xl text-slate-900 mb-2">Pending Quotations</h3>
        <p className="text-sm font-medium text-gray-500 text-center max-w-sm">You have active bids under review by the enterprise procurement team. We will notify you when a decision is made.</p>
      </div>
    </motion.div>
  );
}
