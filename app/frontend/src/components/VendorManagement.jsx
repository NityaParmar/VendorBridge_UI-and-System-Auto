import { useState, useMemo } from 'react';
import { Search, ShieldCheck, Mail, Phone, MapPin, Building2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VendorManagement({ vendors, onAddVendor }) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredVendors = useMemo(() => {
        return vendors.filter(v => 
            v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.gst.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [vendors, searchQuery]);

    const getInitials = (name) => name.substring(0, 2).toUpperCase();
    const getAvatarColor = (name) => {
        const colors = ['from-blue-500 to-indigo-600', 'from-purple-500 to-pink-600', 'from-emerald-400 to-teal-500', 'from-orange-400 to-red-500'];
        return colors[name.charCodeAt(0) % colors.length];
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Vendor Management</h2>
                    <p className="text-gray-500 font-medium mt-1">Maintain organized vendor records and statuses.</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search vendors..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64 shadow-sm"
                        />
                    </div>
                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center space-x-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-blue-200"
                    >
                        <Plus size={20} />
                        <span>Add Vendor</span>
                    </motion.button>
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
                            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4">
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border
                                    ${vendor.status === 'Verified' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                                    {vendor.status === 'Verified' && <ShieldCheck size={14} />}
                                    {vendor.status}
                                </span>
                            </div>

                            <div className="flex items-start gap-4 mb-6">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getAvatarColor(vendor.name)} flex items-center justify-center text-white font-black text-xl shadow-lg`}>
                                    {getInitials(vendor.name)}
                                </div>
                                <div className="mt-1">
                                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">{vendor.name}</h3>
                                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{vendor.category}</span>
                                </div>
                            </div>

                            <div className="space-y-3 text-sm text-gray-600">
                                <div className="flex items-center gap-3">
                                    <Building2 size={16} className="text-gray-400" />
                                    <span className="font-medium">GST: <span className="text-gray-900">{vendor.gst}</span></span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail size={16} className="text-gray-400" />
                                    <span className="truncate">{vendor.contact.email}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone size={16} className="text-gray-400" />
                                    <span>{vendor.contact.phone}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin size={16} className="text-gray-400" />
                                    <span className="truncate">{vendor.contact.location}</span>
                                </div>
                            </div>
                            
                            <div className="mt-6 pt-6 border-t border-gray-100 flex gap-3">
                                <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-xl font-semibold transition-colors text-sm border border-gray-200">View Details</button>
                                <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-xl font-semibold transition-colors text-sm border border-blue-200">Message</button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            {filteredVendors.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800">No Vendors Found</h3>
                    <p className="text-gray-500">Try adjusting your search filters.</p>
                </div>
            )}
        </motion.div>
    );
}
