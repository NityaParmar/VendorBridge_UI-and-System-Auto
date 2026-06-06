import { LayoutDashboard, Users, FileText, Send, GitCompare, FileCheck, FileSpreadsheet, Bell, BarChart3, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar({ setActiveTab, activeTab, userRole, onLogout }) {
    const navGroups = [
        {
            title: "Main",
            adminOnly: false,
            items: [
                { name: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
            ]
        },
        {
            title: "Procurement",
            adminOnly: false,
            items: [
                { name: 'Vendors', icon: Users, id: 'vendors', adminOnly: true },
                { name: 'RFQs', icon: FileText, id: 'rfqs', adminOnly: false },
                { name: 'Submit Quote', icon: Send, id: 'submit_quote', adminOnly: false },
                { name: 'Compare Quotes', icon: GitCompare, id: 'compare_quotes', adminOnly: true },
            ]
        },
        {
            title: "Workflow",
            adminOnly: false,
            items: [
                { name: 'Approvals', icon: FileCheck, id: 'approvals', adminOnly: true },
                { name: 'POs & Invoices', icon: FileSpreadsheet, id: 'po_invoice', adminOnly: false },
            ]
        },
        {
            title: "System",
            adminOnly: true,
            items: [
                { name: 'Activity Logs', icon: Bell, id: 'activity_logs' },
                { name: 'Analytics', icon: BarChart3, id: 'analytics' },
            ]
        }
    ];

    return (
        <div className="w-64 h-screen bg-gray-900 text-white flex flex-col fixed left-0 top-0 bottom-0 z-20 shadow-2xl border-r border-gray-800">
            <div className="p-6">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <span className="font-bold text-white text-lg">V</span>
                    </div>
                    <h1 className="text-2xl font-black tracking-tight text-white">VendorBridge</h1>
                </div>
                <p className="text-xs text-blue-400 mt-1.5 font-medium tracking-wide uppercase">Enterprise ERP</p>
                <div className="mt-3 px-3 py-1 bg-gray-800 rounded-full inline-block">
                    <span className={`text-xs font-bold uppercase tracking-wider ${userRole === 'admin' ? 'text-blue-400' : 'text-purple-400'}`}>
                        Role: {userRole}
                    </span>
                </div>
            </div>
            
            <nav className="flex-1 px-4 space-y-6 mt-2 overflow-y-auto custom-scrollbar pb-6">
                {navGroups.filter(g => !g.adminOnly || userRole === 'admin').map((group, idx) => (
                    <div key={idx}>
                        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{group.title}</p>
                        <div className="space-y-1">
                            {group.items.filter(item => !item.adminOnly || userRole === 'admin').map((item) => {
                                const Icon = item.icon;
                                const isActive = activeTab === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all duration-200 group relative
                                            ${isActive ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}
                                    >
                                        {isActive && (
                                            <motion.div 
                                                layoutId="activeTabIndicator"
                                                className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r-full"
                                            />
                                        )}
                                        <Icon size={18} className={isActive ? 'text-blue-500' : 'text-gray-500 group-hover:text-gray-300 transition-colors'} />
                                        <span className="font-semibold text-sm">{item.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>
            
            <div className="p-4 border-t border-gray-800/50 bg-gray-900/50 backdrop-blur-md">
                <div className="flex items-center space-x-3 mb-4 p-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg">
                        {userRole === 'admin' ? 'NP' : 'VU'}
                    </div>
                    <div className="text-left flex-1">
                        <p className="text-sm font-bold text-white truncate w-32">{userRole === 'admin' ? 'Nitya Parmar' : 'Vendor User'}</p>
                        <p className="text-xs text-blue-400 font-medium capitalize">{userRole}</p>
                    </div>
                </div>
                <button 
                    onClick={onLogout}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-xl transition-colors font-bold text-sm"
                >
                    <LogOut size={16} /> Sign Out
                </button>
            </div>
        </div>
    );
}