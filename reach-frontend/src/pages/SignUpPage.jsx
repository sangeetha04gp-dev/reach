import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';
import { ReachTabs } from '../components/ui/Tabs';
import { ReachInput } from '../components/ui/Input';
import { ReachButton } from '../components/ui/Button';
import GoogleImage from '../assets/images/common/google.svg';

/* ---------------- Requirement Item ---------------- */
const RequirementItem = ({ label, met }) => (
  <div className="flex items-center gap-2">
    <div
      className={`w-1.5 h-1.5 rounded-full ${met
        ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]'
        : 'bg-slate-300'
        }`}
    />
    <span
      className={`text-[9px] font-black uppercase tracking-wider ${met ? 'text-emerald-600' : 'text-slate-400'
        }`}
    >
      {label}
    </span>
  </div>
);

/* ---------------- Sign Up Page ---------------- */
const SignUpPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, register, setAuth } = useAuth(); // <--- Removed setAuth

  const [role, setRole] = useState('CREATOR');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  /* ---------------- Sync role from URL ---------------- */
  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'BRAND' || roleParam === 'CREATOR') {
      setRole(roleParam);
    }
  }, [searchParams]);

  // Handle Google OAuth params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const userRole = params.get('role');

    if (token && userRole) {
      const intendedRole = localStorage.getItem('intended_role');
      localStorage.removeItem('intended_role');

      // ✅ FIX: Strict Role Validation
      if (intendedRole && intendedRole !== userRole) {
        setError(`This Google account is already registered as a ${userRole.toLowerCase()}. Please sign in instead.`);
        navigate('/signup', { replace: true });
        return;
      }

      setAuth(token, userRole);
      const targetPath = userRole === 'BRAND' ? '/brand-dashboard' : '/creator-dashboard';
      navigate(targetPath, { replace: true });
    }
  }, [location.search, navigate, setAuth]);

  // Handle already logged in state
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const hasToken = params.get('token');

    if (user && !hasToken) {
      navigate(user.role === 'BRAND' ? '/brand-dashboard' : '/creator-dashboard', { replace: true });
    }
  }, [user, navigate, location.search]);

  // Handle External Error Parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const errorParam = params.get('error');

    if (errorParam === 'role_mismatch') {
      setError("This account is already registered with a different role.");
      navigate('/signup', { replace: true });
    }
  }, [location.search, navigate]);

  const handleGoogleSignUp = () => {
    // Preserve intended role to validate upon return for UX/Error messaging
    localStorage.setItem('intended_role', role);

    // Aligns with backend plan: passing ?role instead of hijacking ?state
    const baseUrl = "http://localhost:8080/oauth2/authorization/google";
    window.location.href = `${baseUrl}?role=${role}`;
  };

  /* ---------------- Validation ---------------- */
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const hasUpperCase = /[A-Z]/.test(formData.password);
  const hasNumber = /[0-9]/.test(formData.password);
  const hasLength = formData.password.length >= 8;
  const passwordsMatch =
    formData.password &&
    formData.password === formData.confirmPassword;

  const isFormValid =
    emailRegex.test(formData.email) &&
    hasLength &&
    hasUpperCase &&
    hasNumber &&
    passwordsMatch;

  /* ---------------- Submit Handler ---------------- */
  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!isFormValid || loading) return;

    setLoading(true);
    setError('');

    try {
      const payload = {
        email: formData.email,
        password: formData.password,
        role,
      };

      const res = await register(payload);


      if (res.status === 200 || res.status === 201) {
        navigate('/verify-notice', {
          state: { email: formData.email },
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Connection failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <PageAtmosphere showShapes>
      <div className="min-h-screen flex items-start justify-center px-4 pt-[15vh] pb-20">
        <div className="w-full max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-2">
            <span className="text-[#FF3399] font-black tracking-[0.4em] text-[9px] uppercase block">
              Join the Ecosystem
            </span>
            <h1 className="text-3xl md:text-4xl font-serif italic text-black">
              {role === 'CREATOR' ? 'Creator' : 'Brand'}{' '}
              <span
                className={
                  role === 'CREATOR'
                    ? 'text-[#FF3399]'
                    : 'text-[#33E0FF]'
                }
              >
                Account
              </span>
            </h1>
          </div>

          {/* Tabs */}
          <div className="scale-90 origin-center mb-1">
            <ReachTabs
              activeTab={role}
              onChange={setRole}
              tabs={[
                { id: 'CREATOR', label: 'Creator' },
                { id: 'BRAND', label: 'Brand' },
              ]}
            />
          </div>

          {/* Card */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[2rem] p-5 shadow-xl border border-white">
            {/* Guidelines */}
            <div className="mb-4 p-2.5 bg-slate-50/50 rounded-2xl border border-slate-100/50">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">
                Security Guidelines
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1.5 gap-x-2">
                <RequirementItem
                  label="Valid Email"
                  met={emailRegex.test(formData.email)}
                />
                <RequirementItem label="8+ Characters" met={hasLength} />
                <RequirementItem label="One Uppercase" met={hasUpperCase} />
                <RequirementItem label="One Number" met={hasNumber} />
                <RequirementItem label="Password Match" met={passwordsMatch} />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-3 p-2.5 bg-red-50 border-l-4 border-red-500 text-red-700 text-[10px] font-bold uppercase rounded-r-lg">
                {error}
              </div>
            )}

            {/* Form */}
            <form className="space-y-3" onSubmit={handleSignUp} noValidate>
              <ReachInput
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <ReachInput
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <ReachInput
                  label="Confirm"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                />
              </div>

              {/* ✅ Button logic fixed */}
              <ReachButton
                type="submit"
                roleType={role}
                disabled={loading}
                isInvalid={!isFormValid}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </ReachButton>
            </form>

            {/* Divider */}
            <div className="relative my-4 flex justify-center items-center">
              <div className="absolute w-full border-t border-slate-100" />
              <span className="relative bg-white px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                Or
              </span>
            </div>

            {/* Google */}
            <ReachButton
              variant="outline"
              className="w-full py-3 text-xs flex items-center justify-center gap-2"
              onClick={handleGoogleSignUp}
            >
              <img src={GoogleImage} className="w-3.5 h-3.5" alt="Google" />
              Sign up with Google
            </ReachButton>

            {/* Footer */}
            <div className="pt-4 border-t border-slate-50 text-center">
              <p className="text-slate-400 text-sm">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-[#33E0FF] font-bold hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageAtmosphere>
  );
};

export default SignUpPage;
