import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { ReachInput } from '../components/ui/Input';
import { ReachButton } from '../components/ui/Button';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';

// Component for the Security Checklist
const RequirementItem = ({ label, met, active }) => (
  <div className="flex items-center gap-2 transition-all duration-300">
    <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${met
        ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]' // Glow Emerald
        : active ? 'bg-[#FF3399]/40' : 'bg-slate-300'            // Soft Pink when typing
      }`} />
    <span className={`text-[9px] font-black uppercase tracking-[0.1em] transition-colors duration-500 ${met
        ? 'text-emerald-600'                // Verified Green
        : active ? 'text-slate-700' : 'text-slate-400' // Darker Slate when active
      }`}>
      {label}
    </span>
  </div>
);

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  // VALIDATION STATE
  const v = {
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    length: password.length >= 8,
    match: password.length > 0 && password === confirmPassword
  };

  const isFormValid = v.upper && v.lower && v.number && v.length && v.match;

  const handleReset = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setLoading(true);

    try {
      await axios.post('http://localhost:8080/api/auth/reset-password', {
        token,
        newPassword: password
      });
      setStatus({ type: 'success', msg: 'Shield Updated. Redirecting...' });
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setStatus({ type: 'error', msg: 'Verification link expired.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageAtmosphere showShapes={true}>
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-3xl rounded-[2.5rem] p-7 md:p-10 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] border border-white max-w-[400px] w-full"
        >
          {/* HEADER */}
          <div className="text-center mb-6">
            <span className="text-[#FF3399] font-black tracking-[0.4em] text-[8px] uppercase mb-1 block">Vault Security</span>
            <h1 className="text-3xl font-serif italic text-slate-900 leading-none">
              Reset <span className="bg-gradient-to-r from-[#FF3399] to-[#33E0FF] bg-clip-text text-transparent">Key</span>
            </h1>
          </div>

          <form onSubmit={handleReset} className="space-y-4">
            <ReachInput
              label="New Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* SECURITY GUIDELINES: Removed the "too gray" look */}
            <div className={`p-5 rounded-[1.5rem] transition-all duration-500 border ${password.length > 0
                ? 'bg-white border-slate-100 shadow-sm'
                : 'bg-slate-50/50 border-transparent'
              }`}>
              <div className="grid grid-cols-2 gap-y-3">
                <RequirementItem label="8+ Characters" met={v.length} active={password.length > 0} />
                <RequirementItem label="Uppercase" met={v.upper} active={password.length > 0} />
                <RequirementItem label="Lowercase" met={v.lower} active={password.length > 0} />
                <RequirementItem label="One Number" met={v.number} active={password.length > 0} />
              </div>
            </div>

            <ReachInput
              label="Verify Password"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <div className="px-1">
              <RequirementItem label="Passwords Match" met={v.match} active={confirmPassword.length > 0} />
            </div>

            <div className="pt-2">
              <ReachButton
                type="submit"
                roleType="USER"
                disabled={loading || !isFormValid}
                className={`w-full py-4 text-[11px] font-black uppercase tracking-widest shadow-2xl transition-all duration-700 ${isFormValid
                    ? 'bg-gradient-to-r from-[#FF3399] to-[#33E0FF] text-white shadow-cyan-500/20'
                    : 'bg-slate-100 text-slate-400 opacity-40'
                  }`}
              >
                {loading ? 'Securing...' : 'Update Password'}
              </ReachButton>
            </div>
          </form>

          <AnimatePresence>
            {status.msg && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 text-center text-[9px] font-black uppercase tracking-[0.2em] ${status.type === 'success' ? 'text-emerald-500' : 'text-[#FF3399]'
                  }`}
              >
                {status.msg}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageAtmosphere>
  );
};