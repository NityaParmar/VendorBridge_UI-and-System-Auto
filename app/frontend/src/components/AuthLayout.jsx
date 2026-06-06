import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, UserCircle, KeyRound, Mail, ArrowRight, Building2 } from 'lucide-react';
import { auth, googleProvider, githubProvider } from '../firebase';
import { 
    signInWithPopup, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    updateProfile 
} from 'firebase/auth';

export default function AuthLayout({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState('admin'); // 'admin' or 'vendor'
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleFirebaseLogin = async (userCredential) => {
        const user = userCredential.user;
        onLogin({
            uid: user.uid,
            email: user.email,
            name: user.displayName || name || 'Vendor User',
            role: role
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                await handleFirebaseLogin(userCredential);
            } else {
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                await updateProfile(userCredential.user, { displayName: name });
                await handleFirebaseLogin(userCredential);
            }
        } catch (err) {
            console.error(err);
            // Make error messages more user friendly
            if (err.code === 'auth/email-already-in-use') setError('This email is already registered.');
            else if (err.code === 'auth/invalid-credential') setError('Invalid email or password.');
            else if (err.code === 'auth/weak-password') setError('Password should be at least 6 characters.');
            else setError(err.message.replace('Firebase: ', ''));
        } finally {
            setLoading(false);
        }
    };

    const handleOAuthLogin = async (providerType) => {
        setError('');
        setLoading(true);
        const provider = providerType === 'google' ? googleProvider : githubProvider;
        
        try {
            const userCredential = await signInWithPopup(auth, provider);
            await handleFirebaseLogin(userCredential);
        } catch (err) {
            console.error(err);
            // Handle popup closed by user gracefully
            if (err.code !== 'auth/popup-closed-by-user') {
                setError(err.message.replace('Firebase: ', ''));
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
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
                            
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm font-medium">
                                    {error}
                                </div>
                            )}

                            {!isLogin && (
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-300">Full Name</label>
                                    <div className="relative">
                                        <UserCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                        <input 
                                            type="text" 
                                            required 
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="John Doe" 
                                            className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-gray-500" 
                                        />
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
                                disabled={loading}
                                className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all mt-6 shadow-lg hover:shadow-xl disabled:opacity-50
                                    ${role === 'admin' ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30 text-white' : 'bg-purple-600 hover:bg-purple-500 shadow-purple-600/30 text-white'}`}
                            >
                                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={18} />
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
                            type="button"
                            disabled={loading}
                            onClick={() => handleOAuthLogin('google')}
                            className="flex items-center justify-center gap-2 py-3 bg-gray-900 hover:bg-black border border-gray-700 hover:border-gray-600 text-white rounded-xl font-semibold transition-all shadow-sm disabled:opacity-50"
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
                            type="button"
                            disabled={loading}
                            onClick={() => handleOAuthLogin('github')}
                            className="flex items-center justify-center gap-2 py-3 bg-gray-900 hover:bg-black border border-gray-700 hover:border-gray-600 text-white rounded-xl font-semibold transition-all shadow-sm disabled:opacity-50"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                            </svg>
                            GitHub
                        </button>
                    </div>

                    <div className="mt-8 text-center border-t border-gray-700/50 pt-6">
                        <p className="text-gray-400 text-sm">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <button 
                                onClick={() => { setIsLogin(!isLogin); setError(''); }}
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
