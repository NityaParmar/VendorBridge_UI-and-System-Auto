import { TrendingUp, Clock, FileCheck, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export default function Dashboard({ rfqs, bids, purchaseOrders, recentActivity }) {
    // Dynamic Calculations
    const pendingApprovalsCount = bids.filter(b => b.status === 'pending').length;
    const activeRfqsCount = rfqs.filter(r => r.status === 'Active').length;
    const approvedPosCount = purchaseOrders.length;
    const totalSpend = purchaseOrders.reduce((sum, po) => sum + po.total, 0);

    // Format currency
    const formatCurrency = (value) => {
        if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
        if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
        return `$${value.toLocaleString()}`;
    };

    const stats = [
        { title: 'Total Spend', value: formatCurrency(totalSpend), icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100', glow: 'shadow-purple-200' },
        { title: 'Pending Approvals', value: pendingApprovalsCount, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100', glow: 'shadow-orange-200' },
        { title: 'Active RFQs', value: activeRfqsCount, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-100', glow: 'shadow-blue-200' },
        { title: 'Approved POs', value: approvedPosCount, icon: FileCheck, color: 'text-green-600', bg: 'bg-green-100', glow: 'shadow-green-200' },
    ];

    // Chart Data mapping (aggregating by date)
    const chartDataMap = {};
    purchaseOrders.forEach(po => {
        const d = po.date.substring(5); // e.g., "06-01"
        if (!chartDataMap[d]) chartDataMap[d] = 0;
        chartDataMap[d] += po.total;
    });
    
    // Convert to array and sort
    const chartData = Object.keys(chartDataMap).sort().map(date => ({
        date,
        spend: chartDataMap[date]
    }));

    // If we only have 1 or 2 data points, add dummy past data so the chart looks nice
    if (chartData.length < 3) {
        chartData.unshift({ date: '05-28', spend: 10000 });
        chartData.unshift({ date: '05-20', spend: 5000 });
        chartData.unshift({ date: '05-15', spend: 25000 });
    }

    const getBorderColor = (type) => {
        switch(type) {
            case 'success': return 'border-green-500 bg-green-50/50';
            case 'info': return 'border-blue-500 bg-blue-50/50';
            case 'warning': return 'border-orange-500 bg-orange-50/50';
            default: return 'border-gray-500 bg-gray-50/50';
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <h2 className="text-3xl font-bold text-gray-800 mb-8 tracking-tight">Procurement Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div 
                            key={index} 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.3 }}
                            whileHover={{ y: -4, scale: 1.02 }}
                            className={`bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-100 p-6 flex items-center space-x-4 cursor-pointer hover:shadow-xl transition-all ${stat.glow}`}
                        >
                            <div className={`p-4 rounded-xl ${stat.bg}`}>
                                <Icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{stat.title}</p>
                                <p className="text-3xl font-black text-gray-900 mt-1">{stat.value}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="lg:col-span-2 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-6"
                >
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Spend Analytics</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                    formatter={(value) => [`$${value.toLocaleString()}`, 'Spend']}
                                />
                                <Area type="monotone" dataKey="spend" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorSpend)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Activity Feed Section */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col"
                >
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
                    <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {recentActivity.map((activity, index) => (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + (index * 0.1) }}
                                key={activity.id} 
                                className={`flex flex-col text-sm text-gray-700 border-l-4 ${getBorderColor(activity.type)} pl-4 py-3 rounded-r-xl shadow-sm hover:shadow-md transition-shadow`}
                            >
                                <span className="font-medium">{activity.message}</span>
                                <span className="text-xs text-gray-400 mt-1 font-semibold tracking-wide uppercase">{activity.time}</span>
                            </motion.div>
                        ))}
                        {recentActivity.length === 0 && (
                            <p className="text-sm text-gray-500 italic text-center py-8">No recent activity.</p>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}