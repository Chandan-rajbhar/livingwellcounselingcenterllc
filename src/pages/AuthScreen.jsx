import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import LotusLogo from '../components/LotusLogo';

function CornerLeaves({ className = '' }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" aria-hidden="true">
      <path d="M6,44 C12,26 24,14 38,8 C32,22 22,36 6,44Z" fill="#739d5b" />
      <path d="M10,44 C24,34 38,28 54,28 C40,38 24,44 10,44Z" fill="#9bc07c" />
      <path d="M4,42 C4,26 10,14 20,4 C20,18 14,32 4,42Z" fill="#5e8749" />
    </svg>
  );
}

export default function AuthScreen({ onSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (info) setInfo('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailOk) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup') {
      if (!form.fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (!agreed) {
        setError('Please agree to the Terms & Conditions and Privacy Policy.');
        return;
      }
    }

    onSuccess({
      name: form.fullName.trim() || 'Guest Client',
      email: form.email.trim(),
      remember: rememberMe
    });
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setInfo('');
  };

  return (
    <div className="min-h-full w-full flex flex-col justify-between bg-white relative overflow-hidden">
      {/* Top Zen Stones & White Lotus Banner */}
      <div className="relative h-[225px] pt-4 px-5 text-center overflow-hidden shrink-0">
        <img
          src="/images/zen-backdrop.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/45 to-transparent" />

        {mode === 'signup' && (
          <button
            type="button"
            onClick={() => switchMode('login')}
            className="absolute top-3 left-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-[#0b5856] hover:bg-white/75 transition"
            aria-label="Back to Login"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="relative z-10 flex flex-col items-center">
          <LotusLogo variant="outline" className="w-14 h-9 mb-1" />
          <h1 className="font-head text-[25px] font-semibold leading-none text-[#0b5856]">
            Living Well
          </h1>
          <p className="text-[12px] font-medium text-[#0b5856] mt-0.5">
            Counseling Center
          </p>
          <p className="font-head italic text-[12px] text-[#0b5856] mt-1">
            Heal the Past. Strengthen the Present.
          </p>
        </div>

        {/* Double teal + white curved wave divider */}
        <svg
          viewBox="0 0 400 34"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-8"
          aria-hidden="true"
        >
          <path
            d="M0,16 C115,34 265,0 400,18 L400,34 L0,34 Z"
            fill="#0b5856"
          />
          <path
            d="M0,22 C125,38 275,6 400,24 L400,34 L0,34 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Form Content */}
      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 px-5 pt-1 pb-3 flex flex-col justify-center bg-white relative z-10"
      >
        <div className="text-center mb-3.5">
          <h2 className="font-head text-[23px] font-semibold text-[#0b5856]">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-[12.5px] text-[#526360] mt-0.5">
            {mode === 'login'
              ? 'Sign in to continue your journey'
              : 'Join Living Well Counseling Center'}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          {mode === 'signup' && (
            <div className="relative">
              <User className="w-4 h-4 text-[#0b5856] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#0b5856]/20 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/80 focus:outline-none focus:border-[#0b5856] focus:ring-2 focus:ring-[#0b5856]/15"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="w-4 h-4 text-[#0b5856] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#0b5856]/20 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/80 focus:outline-none focus:border-[#0b5856] focus:ring-2 focus:ring-[#0b5856]/15"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#0b5856] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showPass ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full pl-10 pr-10 py-2.5 rounded-full border border-[#0b5856]/20 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/80 focus:outline-none focus:border-[#0b5856] focus:ring-2 focus:ring-[#0b5856]/15"
            />
            <button
              type="button"
              onClick={() => setShowPass((p) => !p)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#526360] hover:text-[#0b5856]"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {mode === 'signup' && (
            <div className="relative">
              <Lock className="w-4 h-4 text-[#0b5856] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showConfirmPass ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="w-full pl-10 pr-10 py-2.5 rounded-full border border-[#0b5856]/20 bg-white text-[13.5px] text-[#1e2d2b] placeholder:text-[#526360]/80 focus:outline-none focus:border-[#0b5856] focus:ring-2 focus:ring-[#0b5856]/15"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPass((p) => !p)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#526360] hover:text-[#0b5856]"
                aria-label={showConfirmPass ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          )}

          {mode === 'login' ? (
            <div className="flex items-center justify-between text-[12px] px-1 pt-0.5">
              <label className="flex items-center gap-1.5 text-[#1e2d2b] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#0b5856]/30 accent-[#0b5856]"
                />
                <span>Remember Me</span>
              </label>
              <button
                type="button"
                onClick={() =>
                  setInfo('Enter your email above or call (732) 440-9330 for account help.')
                }
                className="text-[#0b5856] font-medium hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          ) : (
            <label className="flex items-start gap-2 text-[11.5px] text-[#526360] px-1 pt-0.5 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 rounded border-[#0b5856]/30 accent-[#0b5856]"
              />
              <span>
                I agree to the{' '}
                <span className="text-[#0b5856] underline font-medium">Terms & Conditions</span> and{' '}
                <Link to="/privacy-policy" className="text-[#0b5856] underline font-medium">
                  Privacy Policy
                </Link>
              </span>
            </label>
          )}

          {error && (
            <p className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-center">
              {error}
            </p>
          )}
          {info && (
            <p className="text-[12px] text-[#0b5856] bg-[#eef3f0] border border-[#0b5856]/20 rounded-xl px-3 py-2 text-center">
              {info}
            </p>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#0b5856] text-white text-[14px] font-medium hover:bg-[#084543] active:scale-[0.99] transition shadow-sm mt-1"
          >
            <span>{mode === 'login' ? 'Login' : 'Create Account'}</span>
            {mode === 'login' && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Switch Mode */}
        <p className="text-center text-[12.5px] text-[#526360] mt-4">
          {mode === 'login' ? (
            <>
              Don’t have an account?{' '}
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className="font-semibold text-[#0b5856] hover:underline"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="font-semibold text-[#0b5856] hover:underline"
              >
                Login
              </button>
            </>
          )}
        </p>

        {/* Quick Fill Demo Credentials (Customer role) */}
        {mode === 'login' && (
          <div className="mt-4 pt-3.5 border-t border-[#0b5856]/10 text-center space-y-2">
            <p className="text-[11px] font-medium text-[#526360]">
              Quick Fill Demo Credentials
            </p>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setForm((prev) => ({
                    ...prev,
                    email: 'livingwell@gmail.com',
                    password: 'Livingwell@123'
                  }));
                  onSuccess({
                    name: 'Customer',
                    email: 'livingwell@gmail.com',
                    remember: true
                  });
                }}
                className="px-5 py-1.5 rounded-full bg-[#0b5856] text-white text-[12px] font-semibold hover:bg-[#084543] active:scale-95 transition shadow-xs cursor-pointer"
              >
                Customer
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Bottom Corner Leaves + Layered Teal Waves */}
      <div className="relative w-full shrink-0 pt-2">
        <CornerLeaves className="w-14 h-11 absolute bottom-2 left-1 z-10 pointer-events-none" />
        <CornerLeaves className="w-14 h-11 absolute bottom-2 right-1 z-10 -scale-x-100 pointer-events-none" />
        <svg
          viewBox="0 0 400 32"
          preserveAspectRatio="none"
          className="block w-full h-8 relative z-0"
          aria-hidden="true"
        >
          <path
            d="M0,18 C130,2 270,28 400,10 L400,32 L0,32 Z"
            fill="#89bab5"
            fillOpacity="0.6"
          />
          <path
            d="M0,22 C150,8 280,30 400,16 L400,32 L0,32 Z"
            fill="#0b5856"
          />
        </svg>
      </div>
    </div>
  );
}
