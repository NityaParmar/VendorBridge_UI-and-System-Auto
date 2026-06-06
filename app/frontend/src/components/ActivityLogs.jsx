import { Bell, Clock, FileCheck, FileText, Send, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ActivityLogs({ logs }) {
    
    const getIcon = (type) => {
        switch(type) {
            case 'success': return <FileCheck size={18} className="text-green-600" />;
            case 'warning': return <Clock size={18} className="text-orange-600" />;
            case 'info': return <FileText size={18} className="text-blue-600" />;
            default: return <Bell size={18} className="text-gray-600" />;
        }
    };

    const getBgColor = (type) => {
        switch(type) {
            case 'success': return 'bg-green-100 border-green-200';
            case 'warning': return 'bg-orange-100 border-orange-200';
            case 'info': return 'bg-blue-100 border-blue-200';
            default: return 'bg-gray-100 border-gray-200';
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 w-full max-w-4xl mx-auto"
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Activity Logs & Notifications</h2>
                <p className="text-gray-500 font-medium mt-1">Audit timeline of all procurement updates.</p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
                <div className="relative border-l-2 border-gray-100 ml-4 space-y-8">
                    {logs.map((log, i) => (
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={log.id} 
                            className="relative pl-8"
                        >
                            <span className={`absolute -left-5 top-1 w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${getBgColor(log.type)}`}>
                                {getIcon(log.type)}
                            </span>
                            <div className="bg-gray-50/50 hover:bg-gray-50 p-4 rounded-2xl border border-gray-100 transition-colors">
                                <h4 className="text-gray-900 font-bold text-lg">{log.message}</h4>
                                <p className="text-xs text-gray-500 font-bold tracking-wider uppercase mt-2">{log.time}</p>
                            </div>
                        </motion.div>
                    ))}
                    {logs.length === 0 && (
                        <p className="text-center text-gray-500 py-8 font-medium">No activity recorded yet.</p>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
