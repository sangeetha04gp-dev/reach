import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Added AnimatePresence
import axios from 'axios';
import { ReachInput } from '../components/ui/Input';
import { ReachButton } from '../components/ui/Button';

export const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [cooldown, setCooldown] = useState(0);

  // --- VALIDATION LOGIC ---
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = emailRegex.test(email.trim());
  // Show error only if there's text but it's not a valid email
  const showEmailError = email.length > 0 && !isEmailValid;

  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  if (!isOpen) return null;

  const handleResetRequest = async (e) => {
    e.preventDefault();
    if (!isEmailValid || cooldown > 0) return;

    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      await axios.post('http://localhost:8080/api/auth/forgot-password', { email: email.trim() });
      setStatus({ 
        type: 'success', 
        msg: "Recovery link sent! Please check your inbox." 
      });
      setCooldown(60); 
    } catch (err) {
      setStatus({ 
        type: 'error', 
        msg: err.response?.data?.message || "Something went wrong. Try again." 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white/95 backdrop-blur-2xl rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-white max-w-sm w-full relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-black transition-colors">✕</button>

        <div className="text-center mb-8">
          <span className="text-[#FF3399] font-black tracking-[0.4em] text-[9px] uppercase mb-2 block">Security Recovery</span>
          <h2 className="text-3xl font-serif italic text-black">
            Reset <span className="text-[#33E0FF]">Password</span>
          </h2>
        </div>

        {status.msg && (
          <div className={`mb-6 p-3 rounded-xl border-l-4 text-[10px] font-bold uppercase tracking-tight ${
            status.type === 'success' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-red-50 border-red-500 text-red-700'
          }`}>
            {status.msg}
          </div>
        )}

        <form onSubmit={handleResetRequest} className="space-y-4">
          <div className="relative">
            <ReachInput 
              label="Email Address" 
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="email"
            />
            
            {/* INLINE VALIDATION MESSAGE */}
            <AnimatePresence>
              {showEmailError && (
                <motion.span 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -bottom-5 left-1 text-[9px] font-black uppercase tracking-tighter text-red-500"
                >
                  Please enter a valid email address
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          
          <div className="pt-2">
            <ReachButton 
              type="submit" 
              roleType="USER"
              disabled={loading || cooldown > 0 || !isEmailValid} 
              className="w-full py-3"
            >
              {loading ? 'Processing...' : cooldown > 0 ? `Resend in ${cooldown}s` : 'Send Recovery Link'}
            </ReachButton>
          </div>
        </form>

        <button onClick={onClose} className="w-full mt-6 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-black transition-colors">
          ← Back to Login
        </button>
      </motion.div>
    </div>
  );
};