import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, UserCircle, KeyRound, Mail, ArrowRight, Building2, Github } from 'lucide-react';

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

    const handleOAuthLogin = (provider) => {
        const mockEmail = provider === 'google' ? 'user@gmail.com' : 'user@github.com';
        onLogin({ email: mockEmail, role, name: role === 'admin' ? 'Nitya Parmar' : 'Vendor User' });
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

                    {/* OAuth Divider */}
                    <div className="mt-8 relative flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-700"></div>
                        </div>
                        <div className="relative bg-gray-800 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Or continue with
                        </div>
                    </div>

                    {/* OAuth Buttons */}
                    <div className="mt-6 grid grid-cols-2 gap-4">
                        <button 
                            onClick={() => handleOAuthLogin('google')}
                            className="flex items-center justify-center gap-2 py-3 bg-gray-900 hover:bg-black border border-gray-700 hover:border-gray-600 text-white rounded-xl font-semibold transition-all shadow-sm"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Google
                        </button>
                        <button 
                            onClick={() => handleOAuthLogin('github')}
                            className="flex items-center justify-center gap-2 py-3 bg-gray-900 hover:bg-black border border-gray-700 hover:border-gray-600 text-white rounded-xl font-semibold transition-all shadow-sm"
                        >
                            <Github className="w-5 h-5" />
                            GitHub
                        </button>
                    </div>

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
