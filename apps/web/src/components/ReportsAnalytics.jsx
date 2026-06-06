import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { motion } from 'framer-motion';

export default function ReportsAnalytics() {
    const vendorPerformanceData = [
        { name: 'Dell Tech', score: 95 },
        { name: 'Steelcase', score: 88 },
        { name: 'TechCorp', score: 72 },
        { name: 'Herman Miller', score: 98 },
        { name: 'Apex', score: 65 },
    ];

    const spendingCategories = [
        { name: 'Hardware', value: 170000, color: '#3b82f6' },
        { name: 'Software', value: 45000, color: '#8b5cf6' },
        { name: 'Furniture', value: 27000, color: '#10b981' },
        { name: 'Services', value: 15000, color: '#f59e0b' },
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Reports & Analytics</h2>
                    <p className="text-gray-500 font-medium mt-1">Provide procurement insights, vendor performance, and spending trends.</p>
                </div>
                <button className="bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 shadow-sm transition-colors">
                    Export Report (PDF)
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Vendor Performance */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Vendor Performance Score</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={vendorPerformanceData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                                <RechartsTooltip cursor={{fill: '#f3f4f6'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                                <Bar dataKey="score" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Spending by Category */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Spending by Category</h3>
                    <div className="h-80 w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={spendingCategories}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {spendingCategories.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                                    ))}
                                </Pie>
                                <RechartsTooltip 
                                    formatter={(value) => `$${value.toLocaleString()}`}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} 
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
