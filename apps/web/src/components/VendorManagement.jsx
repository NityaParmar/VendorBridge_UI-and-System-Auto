import { useState, useMemo, useEffect } from 'react';
import { Search, ShieldCheck, Mail, Phone, MapPin, Building2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getVendors } from '../api/vendorApi';

export default function VendorManagement() {
    const [searchQuery, setSearchQuery] = useState('');
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVendors = async () => {
            try {
                const response = await getVendors();
                setVendors(response.data.vendors || []);
            } catch (err) {
                console.error("Failed to fetch vendors", err);
            } finally {
                setLoading(false);
            }
        };
        fetchVendors();
    }, []);

    const filteredVendors = useMemo(() => {
        return vendors.filter(v => 
            v.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
            v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.gstNumber.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [vendors, searchQuery]);

    const getInitials = (name) => name ? name.substring(0, 2).toUpperCase() : 'V';
    const getAvatarColor = (name) => {
        if (!name) return 'from-gray-400 to-gray-500';
        const colors = ['from-blue-500 to-indigo-600', 'from-purple-500 to-pink-600', 'from-emerald-400 to-teal-500', 'from-orange-400 to-red-500'];
        return colors[name.charCodeAt(0) % colors.length];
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
            className="p-6 w-full max-w-6xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Vendor Management</h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">Maintain organized vendor records and statuses.</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search vendors..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64 shadow-sm text-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {filteredVendors.map((vendor, i) => (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: i * 0.05 }}
                            key={vendor.id}
                            className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-3">
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border
                                    ${vendor.status === 'ACTIVE' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                                    {vendor.status === 'ACTIVE' && <ShieldCheck size={14} />}
                                    {vendor.status}
                                </span>
                            </div>

                            <div className="flex items-start gap-4 mb-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarColor(vendor.companyName)} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                                    {getInitials(vendor.companyName)}
                                </div>
                                <div className="mt-0.5">
                                    <h3 className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">{vendor.companyName}</h3>
                                    <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wide">{vendor.category}</span>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-center gap-3">
                                    <Building2 size={16} className="text-gray-400" />
                                    <span className="font-medium">GST: <span className="text-gray-900">{vendor.gstNumber}</span></span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail size={16} className="text-gray-400" />
                                    <span className="truncate">{vendor.user?.email || 'N/A'}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone size={16} className="text-gray-400" />
                                    <span>{vendor.contactPhone}</span>
                                </div>
                            </div>
                            
                            <div className="mt-5 pt-4 border-t border-gray-100 flex gap-2">
                                <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-1.5 rounded-lg font-semibold transition-colors text-xs border border-gray-200">Approve</button>
                                <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 py-1.5 rounded-lg font-semibold transition-colors text-xs border border-red-200">Blacklist</button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            {filteredVendors.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800">No Vendors Found</h3>
                    <p className="text-gray-500">Try adjusting your search filters, or no vendors are registered.</p>
                </div>
            )}
        </motion.div>
    );
}
