import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';
import { ReachTabs } from '../components/ui/Tabs';
import { ReachInput } from '../components/ui/Input';
import { ReachButton } from '../components/ui/Button';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { AnimatePresence, motion } from 'framer-motion';
import GoogleImage from '../assets/images/common/google.svg';

const LoginPage = () => {
  const { user, login, setAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [role, setRole] = useState('CREATOR'); // 'CREATOR' or 'USER'
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const [error, setError] = useState('');
  const [resendStatus, setResendStatus] = useState('');
  const [isUnverified, setIsUnverified] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  // 1. Google Login / URL Sync Effect
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const userRole = params.get('role');

    if (token && userRole) {
      const intendedRole = localStorage.getItem('intended_role');
      localStorage.removeItem('intended_role');

      // ✅ FIX: Strict Role Validation
      if (intendedRole && intendedRole !== userRole) {
        setError(`This Google account is registered as a ${userRole.toLowerCase()}. Please use the ${userRole === 'CREATOR' ? 'Creator' : 'Brand'} portal.`);
        navigate('/login', { replace: true });
        return;
      }

      console.log("Google Login Detected! Processing...");
      const profileCompleted = params.get('profileCompleted') === 'true';
      setAuth(token, userRole, profileCompleted);
    }
  }, [location.search, navigate, setAuth]);

  // 2. Redirect if user is already logged in (but not in the middle of a Google sync)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const hasToken = params.get('token');

    if (user && !hasToken) {
      if (!user.profileCompleted) {
        navigate(user.role === 'BRAND' ? '/onboarding/brand' : '/onboarding/creator', { replace: true });
      } else {
        navigate(user.role === 'BRAND' ? '/brand-dashboard' : '/creator-dashboard', { replace: true });
      }
    }
  }, [user, navigate, location.search]);

  // 3. Handle External Error Parameters (from Backend)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const errorParam = params.get('error');

    if (errorParam === 'role_mismatch') {
      setError("This account is registered with a different role. Please use the correct portal.");
      // Clean the URL
      navigate('/login', { replace: true });
    }
  }, [location.search, navigate]);

  const handleResendVerification = async () => {
    setResending(true);
    try {
      await axios.post('http://localhost:8080/api/users/resend-verification', {
        email: formData.email
      });
      setResendStatus('A new link has been sent!');
      setIsUnverified(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend link.");
    } finally {
      setResending(false);
    }
  };

  const handleGoogleLogin = () => {
    // Preserve intended role to validate upon return for UX/Error messaging
    localStorage.setItem('intended_role', role);

    // Aligns with backend plan: passing ?role instead of hijacking ?state
    const baseUrl = "http://localhost:8080/oauth2/authorization/google";
    window.location.href = `${baseUrl}?role=${role}`;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResendStatus('');
    setIsUnverified(false);

    try {
      // THE FIX: Including 'role' in the payload so backend can verify account type
      await login(formData.email.trim(), formData.password, role);
      // Navigation is now handled by the useEffect above
    } catch (err) {
      const status = err.response?.status;

      // DISPLAY ERROR: Specifically catch 401/403 for role mismatches
      if (status === 401) {
        setError("No such credentials exist for this portal.");
      } else if (status === 403) {
        setError(err.response?.data?.message || "Account unverified.");
        setIsUnverified(true);
      } else {
        setError(err.response?.data?.message || "Invalid credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageAtmosphere showShapes={true}>
      <div className="min-h-screen flex items-start justify-center px-10 pt-[15vh] pb-20">
        <div className="w-full max-w-md mx-auto">

          {/* Header with Role Toggle */}
          <div className="text-center mb-4">
            <span className="text-[#FF3399] font-black tracking-[0.4em] text-[8px] uppercase mb-1 block">
              Inside Reach
            </span>
            <h1 className="text-2xl md:text-3xl font-serif italic text-black">
              {role === 'CREATOR' ? 'Creator' : 'Brand'}{' '}
              <span className={role === 'CREATOR' ? 'text-[#33E0FF]' : 'text-[#FF3399]'}>Portal</span>
            </h1>
          </div>

          {/* Tabs - Ensures state 'role' is updated */}
          <div className="mb-4 scale-90 origin-center">
            <ReachTabs
              activeTab={role}
              onChange={(val) => {
                setRole(val);
                setError('');
              }}
              tabs={[
                { id: 'CREATOR', label: 'Creator' },
                { id: 'BRAND', label: 'Brand' }
              ]}
            />
          </div>

          {/* Content Card */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[2rem] p-6 shadow-xl border border-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={role}
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -5 }}
                transition={{ duration: 0.2 }}
              >
                {/* Dynamic Error Messaging */}
                {(error || resendStatus) && (
                  <div className={`mb-4 p-3 rounded-xl border-l-4 text-[10px] font-bold uppercase transition-all ${resendStatus ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-red-50 border-red-500 text-red-700'
                    }`}>
                    <p>{resendStatus || error}</p>
                    {isUnverified && (
                      <button
                        type="button"
                        onClick={handleResendVerification}
                        disabled={resending}
                        className="mt-2 text-[#33E0FF] block hover:underline cursor-pointer"
                      >
                        {resending ? 'Sending...' : 'Click here to resend link'}
                      </button>
                    )}
                  </div>
                )}

                <form className="space-y-4" onSubmit={handleLogin}>
                  <ReachInput
                    label="Email"
                    type="email"
                    required
                    placeholder="hello@reach.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />

                  <ReachInput
                    label="Password"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    rightLabel={
                      <span
                        onClick={() => setIsForgotOpen(true)}
                        className="text-[10px] text-slate-400 font-bold uppercase hover:text-[#33E0FF] cursor-pointer"
                      >
                        Forgot?
                      </span>
                    }
                  />

                  <div className="pt-2">
                    {/* Using your existing ReachButton with updated roleType */}
                    <ReachButton
                      type="submit"
                      roleType={role}
                      disabled={loading}
                      className="py-4"
                    >
                      {loading ? 'Authenticating...' : 'Sign In'}
                    </ReachButton>
                  </div>
                </form>
              </motion.div>
            </AnimatePresence>

            <div className="relative my-6 flex justify-center items-center">
              <div className="absolute w-full border-t border-slate-100"></div>
              <span className="relative bg-white px-3 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">Or</span>
            </div>

            <ReachButton variant="outline" className="w-full py-2.5 text-[10px] bg-white border border-slate-200" onClick={handleGoogleLogin}>
              <img src={GoogleImage} className="w-3.5 h-3.5" alt="G" /> Sign in with Google
            </ReachButton>

            <div className="mt-6 pt-4 border-t border-slate-50 text-center">
              <p className="text-slate-500 text-[11px] font-bold uppercase">
                No account? <Link to="/signup" className="text-[#FF3399] ml-1 hover:underline">Create one</Link>
              </p>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isForgotOpen && (
            <ForgotPasswordModal
              isOpen={isForgotOpen}
              onClose={() => setIsForgotOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </PageAtmosphere>
  );
};

export default LoginPage;