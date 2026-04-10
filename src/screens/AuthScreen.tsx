import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthScreenProps {
  onLogin: () => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; name?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string; name?: string } = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (!isLogin && !name) newErrors.name = 'Name is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onLogin();
    }
  };

  return (
    <div className="flex flex-col h-full px-8 pt-12 pb-8">
      <div className="flex flex-col items-center mb-12">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-lg shadow-primary/20 mb-6"
        >
          <HeartPulse className="text-white w-10 h-10" />
        </motion.div>
        <h1 className="text-3xl text-secondary mb-2">
          {isLogin ? 'Welcome Back' : 'Join the Cause'}
        </h1>
        <p className="text-secondary/60 text-center">
          {isLogin 
            ? 'Login to connect with donors' 
            : 'Sign up to start saving lives'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 flex-grow">
        <AnimatePresence mode="wait">
          {!isLogin && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-1"
            >
              <label className="text-sm font-medium text-secondary/80 ml-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full bg-background border ${errors.name ? 'border-primary' : 'border-transparent'} rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40" />
              </div>
              {errors.name && <p className="text-xs text-primary ml-1">{errors.name}</p>}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-1">
          <label className="text-sm font-medium text-secondary/80 ml-1">Email Address</label>
          <div className="relative">
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-background border ${errors.email ? 'border-primary' : 'border-transparent'} rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
            />
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40" />
          </div>
          {errors.email && <p className="text-xs text-primary ml-1">{errors.email}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-secondary/80 ml-1">Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-background border ${errors.password ? 'border-primary' : 'border-transparent'} rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40" />
          </div>
          {errors.password && <p className="text-xs text-primary ml-1">{errors.password}</p>}
        </div>

        {isLogin && (
          <div className="flex justify-end">
            <button type="button" className="text-sm font-medium text-primary hover:underline">
              Forgot Password?
            </button>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-primary text-white rounded-2xl py-4 font-bold shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-95 mt-4"
        >
          {isLogin ? 'Login' : 'Sign Up'}
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-secondary/60">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
