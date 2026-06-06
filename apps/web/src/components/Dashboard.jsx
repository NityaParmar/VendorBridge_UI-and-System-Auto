import { useState, useEffect } from 'react';
import { TrendingUp, Clock, FileCheck, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { getDashboardAnalytics } from '../api/analyticsApi';

export default function Dashboard() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await getDashboardAnalytics();
                setAnalytics(response.data);
            } catch (err) {
                console.error("Failed to load dashboard analytics", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    // Dynamic Calculations
    const pendingApprovalsCount = analytics ? analytics.counters.pendingReviews : 0;
    const activeRfqsCount = analytics ? analytics.counters.activeRfqs : 0;
    const approvedPosCount = analytics ? analytics.counters.activePurchaseOrders : 0;
    const totalSpend = analytics ? Number(analytics.financials.grossSpentVolume) : 0;
    const recentActivity = analytics ? analytics.activityTimeline : [];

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

    // Chart Data (Mocking for now until timeline backend aggregates are added)
    const chartData = [
        { date: '05-15', spend: 25000 },
        { date: '05-20', spend: 5000 },
        { date: '05-28', spend: 10000 },
        { date: '06-01', spend: totalSpend > 0 ? totalSpend : 15000 }
    ];

    const getBorderColor = (type) => {
        switch(type) {
            case 'success': return 'border-green-500 bg-green-50/50';
            case 'info': return 'border-blue-500 bg-blue-50/50';
            case 'warning': return 'border-orange-500 bg-orange-50/50';
            default: return 'border-gray-500 bg-gray-50/50';
        }
    };

    if (loading) {
        return <div className="p-8 w-full max-w-7xl mx-auto flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>;
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-6 w-full max-w-6xl mx-auto"
        >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 tracking-tight">Procurement Overview</h2>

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
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.title}</p>
                                <p className="text-2xl font-black text-gray-900 mt-1">{stat.value}</p>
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
                    className="lg:col-span-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-gray-100 p-5"
                >
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Spend Analytics</h3>
                    <div className="h-64 w-full">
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
                    className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-gray-100 p-5 flex flex-col"
                >
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
                    <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {recentActivity.map((activity, index) => {
                            const timeStr = new Date(activity.timestamp).toLocaleDateString();
                            const typeStr = activity.action.includes('APPROV') ? 'success' : 'info';
                            
                            return (
                                <motion.div 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + (index * 0.1) }}
                                    key={activity.id} 
                                    className={`flex flex-col text-sm text-gray-700 border-l-4 ${getBorderColor(typeStr)} pl-4 py-3 rounded-r-xl shadow-sm hover:shadow-md transition-shadow`}
                                >
                                    <span className="font-medium">{activity.details}</span>
                                    <span className="text-xs text-gray-400 mt-1 font-semibold tracking-wide uppercase">{timeStr}</span>
                                </motion.div>
                            );
                        })}
                        {recentActivity.length === 0 && (
                            <p className="text-sm text-gray-500 italic text-center py-8">No recent activity.</p>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}