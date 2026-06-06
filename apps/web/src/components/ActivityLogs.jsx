import { useState, useEffect } from 'react';
import { Activity, ShieldAlert, CheckCircle2, Info, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAuditLogs } from '../api/analyticsApi';

export default function ActivityLogs() {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const response = await getAuditLogs();
                setLogs(response.data.logs || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    const getIcon = (type) => {
        if (type.includes('APPROVED')) return <CheckCircle2 className="text-green-500" size={20} />;
        if (type.includes('WARNING') || type.includes('REJECT')) return <ShieldAlert className="text-orange-500" size={20} />;
        return <Info className="text-blue-500" size={20} />;
    };

    const getBgColor = (type) => {
        if (type.includes('APPROVED')) return 'bg-green-50 border-green-100';
        if (type.includes('WARNING') || type.includes('REJECT')) return 'bg-orange-50 border-orange-100';
        return 'bg-blue-50 border-blue-100';
    };

    const filteredLogs = logs.filter(log => {
        const typeStr = log.actionType ? (log.actionType.includes('APPROV') ? 'success' : 'info') : '';
        const matchesSearch = log.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              log.user?.name?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterType === 'All' || 
            (filterType === 'Success' && typeStr === 'success') ||
            (filterType === 'Info' && typeStr === 'info') ||
            (filterType === 'Warning' && typeStr === 'warning');
        return matchesSearch && matchesFilter;
    });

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
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                        <Activity className="text-blue-600" /> Audit Trail & Logs
                    </h2>
                    <p className="text-gray-500 font-medium mt-1">Comprehensive timeline of all procurement system activities.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search logs..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-64 shadow-sm"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <select 
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm appearance-none font-medium text-gray-700"
                        >
                            <option value="All">All Events</option>
                            <option value="Success">Success</option>
                            <option value="Info">Information</option>
                            <option value="Warning">Warnings</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative">
                {/* Vertical Timeline Line */}
                <div className="absolute left-10 top-10 bottom-10 w-0.5 bg-gray-100 hidden md:block"></div>

                <div className="space-y-6 relative z-10">
                    <AnimatePresence>
                        {filteredLogs.map((log, i) => (
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                key={log.id} 
                                className="flex flex-col md:flex-row gap-6 group"
                            >
                                <div className="hidden md:flex flex-col items-center">
                                    <div className={`w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10 transition-transform group-hover:scale-110 ${getBgColor(log.actionType)}`}>
                                        {getIcon(log.actionType)}
                                    </div>
                                </div>
                                
                                <div className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl p-5 hover:bg-white hover:shadow-md transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-gray-900 text-lg">{log.description}</h4>
                                        <span className="text-xs font-bold text-gray-500 bg-gray-200/50 px-3 py-1 rounded-full uppercase tracking-wider">
                                            {new Date(log.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm mt-3 pt-3 border-t border-gray-200/50">
                                        <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                                            {log.user?.name ? log.user.name.substring(0, 2).toUpperCase() : 'S'}
                                        </div>
                                        <span className="font-medium text-gray-600">
                                            Triggered by <span className="font-bold text-gray-900">{log.user?.name || 'System'}</span> ({log.user?.role || 'SYSTEM'})
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    
                    {filteredLogs.length === 0 && (
                        <div className="text-center py-16">
                            <Activity className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                            <h3 className="text-xl font-bold text-gray-700">No Logs Found</h3>
                            <p className="text-gray-500">No activities match your current filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
