import React from 'react';
import { mockMetrics, timelineEvents } from '../mockData';
import { motion } from 'framer-motion';
import { DollarSign, Users, FileText, FileCheck } from 'lucide-react';

export default function AdminDashboard() {
  const icons = [DollarSign, Users, FileText, FileCheck];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">System Overview</h2>
      
      <div className="grid grid-cols-4 gap-6 mb-8">
        {Object.entries(mockMetrics.admin).map(([key, val], i) => {
          const Icon = icons[i];
          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              key={key} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{key.replace(/([A-Z])/g, ' $1')}</p>
                <p className="text-3xl font-black text-slate-900 mt-2">{val}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Icon size={24} />
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex items-center justify-center bg-slate-50 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-50" style={{ backgroundImage: 'linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 bg-white shadow-xl rounded-2xl mx-auto flex items-center justify-center mb-4">
              <DollarSign className="text-indigo-500" size={32} />
            </div>
            <p className="text-slate-900 font-black text-xl">[ Spend Analytics Chart ]</p>
            <p className="text-slate-500 font-medium text-sm mt-2">D3.js / Recharts placeholder</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-6 text-slate-900 flex items-center justify-between border-b border-gray-100 pb-4">
            Recent Activity
            <span className="text-xs font-bold bg-indigo-100 text-indigo-600 px-2 py-1 rounded-md">Live</span>
          </h3>
          <div className="space-y-6">
            {timelineEvents.map((evt, i) => (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + (i * 0.1) }} key={evt.id} className="relative pl-4 border-l-2 border-indigo-100">
                <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-1 border-2 border-white"></div>
                <p className="font-bold text-sm text-slate-900">{evt.action}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">{evt.description}</p>
                <p className="text-xs text-indigo-500 font-bold mt-2">{evt.time}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
