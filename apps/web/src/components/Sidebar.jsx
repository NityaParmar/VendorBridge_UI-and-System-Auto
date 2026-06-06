import React from 'react';
import { LayoutDashboard, Users, FileText, FileCheck, FileSpreadsheet, LogOut, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar({ userRole, setRoute, route, onLogout }) {
  const adminLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, route: 'dashboard' },
    { name: 'Vendors', icon: Users, route: 'vendors' },
    { name: 'RFQs', icon: FileText, route: 'rfqs' },
    { name: 'Approvals', icon: FileCheck, route: 'approvals' },
    { name: 'POs & Invoices', icon: FileSpreadsheet, route: 'po_invoice' },
    { name: 'Compare Quotes', icon: FileCheck, route: 'compare_quotes' },
    { name: 'Analytics', icon: LayoutDashboard, route: 'analytics' },
    { name: 'Activity Logs', icon: FileText, route: 'activity_logs' }
  ];

  const vendorLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, route: 'dashboard' },
    { name: 'Open RFQs', icon: FileText, route: 'rfqs' },
    { name: 'Submit Quote', icon: Send, route: 'submit_quote' },
    { name: 'My Submissions', icon: FileText, route: 'my_bids' },
    { name: 'POs & Invoices', icon: FileSpreadsheet, route: 'po_invoice' }
  ];

  const links = userRole === 'admin' ? adminLinks : vendorLinks;

  return (
    <div className="w-64 h-screen bg-slate-900 text-gray-300 flex flex-col fixed left-0 top-0 border-r border-slate-800 shadow-2xl z-20">
      <div className="p-6 mb-2">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">V</div>
            VendorBridge
        </h1>
        <div className="mt-4 inline-block px-3 py-1 bg-slate-800 rounded-md text-xs font-bold uppercase tracking-wider text-indigo-400 border border-slate-700">
          Role: {userRole}
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = route === link.route;
          return (
            <button
              key={link.name}
              onClick={() => setRoute(link.route)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all relative ${isActive ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <Icon size={20} className={isActive ? 'text-white' : 'text-gray-500'} />
              <span>{link.name}</span>
            </button>
          )
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout} 
          className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/10 text-red-400 font-bold rounded-xl hover:bg-red-500/20 transition-colors"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </div>
  );
}