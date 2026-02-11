import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';
import { ReachButton } from '../components/ui/Button';

const VerifyNotice = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "user@example.com";
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleResend = async () => {
    if (!email || email === "user@example.com") {
      setStatus("Email missing. Please sign up again.");
      return;
    }
    setLoading(true);
    setStatus('');
    try {
      await axios.post('http://localhost:8080/api/users/resend-verification', { email });
      setStatus('New link sent!');
    } catch (err) {
      setStatus('Failed to resend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageAtmosphere showShapes={true}>
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md text-center bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-2xl"
        >
          {/* ICON SECTION */}
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 bg-[#FF3399]/10 rounded-2xl flex items-center justify-center border border-[#FF3399]/20">
              <span className="text-3xl">📧</span>
            </div>
          </div>

          {/* HEADER */}
          <h1 className="text-3xl font-serif italic mb-2">
            Check your <span className="text-[#FF3399]">Inbox</span>
          </h1>

          <p className="text-slate-600 text-sm mb-1 leading-relaxed">
            We've sent a magic link to:
          </p>
          <p className="text-black font-bold text-sm mb-8 uppercase tracking-widest break-all">
            {email}
          </p>

          {status && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] font-black uppercase text-[#33E0FF] mb-4 tracking-widest"
            >
              {status}
            </motion.p>
          )}

          <div className="space-y-6">
            {/* PRIMARY ACTION */}
            <ReachButton
              onClick={() => window.open('https://mailtrap.io', '_blank')}
              className="bg-gradient-to-r from-[#FF3399] to-[#33E0FF] text-white shadow-xl shadow-pink-500/20"
            >
              Open Mailtrap
            </ReachButton>

            <div className="flex flex-col gap-6">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em]">
                Didn't get it?{" "}
                <button
                  onClick={handleResend}
                  disabled={loading}
                  className="text-[#FF3399] cursor-pointer hover:text-[#33E0FF] transition-colors disabled:opacity-50 font-black uppercase ml-1 underline underline-offset-4"
                >
                  {loading ? 'Sending...' : 'Resend Email'}
                </button>
              </p>

              <div className="pt-6 border-t border-slate-100">
                <button
                  onClick={() => navigate('/signup')}
                  className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between group transition-all"
                >
                  <div className="text-left">
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">
                      Wrong email address?
                    </p>
                    <p className="text-xs text-slate-600 font-bold group-hover:text-[#FF3399] transition-colors">
                      Start registration over
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#FF3399] shadow-sm group-hover:translate-x-1 transition-transform">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              </div>

              {/* LOG IN NAVIGATION */}
              <div >
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  Verification Done?{" "}
                  <Link
                    to="/login"
                    className="text-[#33E0FF] hover:underline ml-1"
                  >
                    Go to Login
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageAtmosphere>
  );
};

export default VerifyNotice;