import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, UserCircle, KeyRound, Mail, ArrowRight, Building2 } from 'lucide-react';

export default function AuthLayout({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState('admin'); // 'admin' or 'vendor'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock authentication - any credentials work
        onLogin({ email, role, name: role === 'admin' ? 'Nitya Parmar' : 'Vendor User' });
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                {/* Logo Area */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30 mb-4">
                        <span className="text-3xl font-black text-white">V</span>
                    </div>
                    <h1 className="text-3xl font-black tracking-tight text-white">VendorBridge</h1>
                    <p className="text-gray-400 mt-2 font-medium">Enterprise Procurement Platform</p>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-700 p-8">
                    
                    {/* Role Selector */}
                    <div className="flex p-1 bg-gray-900/50 rounded-xl mb-8">
                        <button 
                            type="button"
                            onClick={() => setRole('admin')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all
                                ${role === 'admin' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-200'}`}
                        >
                            <ShieldCheck size={16} /> Admin
                        </button>
                        <button 
                            type="button"
                            onClick={() => setRole('vendor')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all
                                ${role === 'vendor' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-200'}`}
                        >
                            <Building2 size={16} /> Vendor
                        </button>
                    </div>

                    {/* Form Area */}
                    <AnimatePresence mode="wait">
                        <motion.form 
                            key={isLogin ? 'login' : 'signup'}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            onSubmit={handleSubmit} 
                            className="space-y-5"
                        >
                            <h2 className="text-2xl font-bold text-white mb-2">
                                {isLogin ? 'Welcome back' : 'Create an account'}
                            </h2>
                            <p className="text-gray-400 text-sm mb-6">
                                {isLogin 
                                    ? `Please enter your details to sign in as an ${role === 'admin' ? 'Administrator' : 'External Vendor'}.` 
                                    : 'Fill in the form below to get started.'}
                            </p>

                            {!isLogin && (
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-300">Full Name</label>
                                    <div className="relative">
                                        <UserCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                        <input type="text" required placeholder="John Doe" className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-gray-500" />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-300">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                    <input 
                                        type="email" 
                                        required 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@company.com" 
                                        className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-gray-500" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-300">Password</label>
                                <div className="relative">
                                    <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                    <input 
                                        type="password" 
                                        required 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••" 
                                        className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-gray-500" 
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all mt-6 shadow-lg hover:shadow-xl
                                    ${role === 'admin' ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30 text-white' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-600/30 text-white'}`}
                            >
                                {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
                            </button>
                        </motion.form>
                    </AnimatePresence>

                    <div className="mt-8 text-center border-t border-gray-700/50 pt-6">
                        <p className="text-gray-400 text-sm">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <button 
                                onClick={() => setIsLogin(!isLogin)}
                                className={`ml-2 font-bold hover:underline ${role === 'admin' ? 'text-blue-400' : 'text-purple-400'}`}
                            >
                                {isLogin ? 'Sign up' : 'Sign in'}
                            </button>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
