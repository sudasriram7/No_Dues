
import React, { useState, useEffect, useRef } from 'react';
import { Lock, User as UserIcon, ChevronRight, Eye, EyeOff, Info } from 'lucide-react';
import { User } from '../types';
import { api } from '../services/api';

interface LoginProps {
  // users prop is no longer needed
  onLogin: (user: User) => void;
}

const parseJwt = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const googleBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Google Auth integration (Simulated for this implementation, typically requires backend verification)
    const handleCredentialResponse = async (response: any) => {
      // In a real app, send token to backend for verification
      // For now, we'll assume Google Auth is a separate path that needs backend support or Mock
      setError('Google Login requires backend integration. Use Manual Login.');
    };

    if ((window as any).google) {
      (window as any).google.accounts.id.initialize({
        client_id: "463024721270-tvurqk60deredbgj17ou2j5e22sd5ok0.apps.googleusercontent.com",
        callback: handleCredentialResponse,
        auto_select: false,
      });

      if (googleBtnRef.current) {
        (window as any).google.accounts.id.renderButton(googleBtnRef.current, {
          theme: "outline",
          size: "large",
          width: "100%",
          shape: "pill",
        });
      }
    }
  }, [onLogin]);

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      console.log('Attempting login for:', username);
      const user = await api.login({ username, password });
      console.log('Login successful:', user);
      onLogin(user);
    } catch (err: any) {
      console.error('Login error details:', err);
      setError(err.message || 'Login failed. Please check backend connection.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-beige-100">
      <div className="w-full max-w-md bg-beige-50 rounded-3xl shadow-xl p-8 md:p-10 border border-beige-200 animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-white rounded-2xl w-24 h-24 mb-6 shadow-sm border border-beige-100 p-2 overflow-hidden mx-auto">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/e/e5/Official_logo_of_VNRVJIET.png"
              alt="VNRVJIET Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">DuesClear</h2>
          <p className="text-brown-600 text-sm font-medium mt-1 uppercase tracking-wider">VNRVJIET Management Portal</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <div ref={googleBtnRef} className="w-full flex justify-center"></div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-beige-200"></div>
              <span className="text-[10px] font-black text-brown-400 uppercase tracking-[0.2em]">OR LOGIN MANUALLY</span>
              <div className="flex-1 h-px bg-beige-200"></div>
            </div>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-5">
            {error && (
              <div className="bg-red-50 text-red-700 p-3 rounded-xl flex items-center gap-2 text-sm border border-red-100 animate-pulse">
                <Info size={18} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-brown-600 uppercase tracking-wider ml-1">Username / Roll Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <UserIcon size={18} className="text-brown-400 group-focus-within:text-brown-600 transition-colors" />
                </div>
                <input
                  type="text"
                  className="w-full pl-11 pr-4 py-3.5 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none text-stone-900 font-medium placeholder:text-brown-300"
                  placeholder="e.g. 21071A0501"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-brown-600 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock size={18} className="text-brown-400 group-focus-within:text-brown-600 transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full pl-11 pr-12 py-3.5 bg-beige-100 border border-beige-200 rounded-2xl focus:ring-4 focus:ring-brown-50 focus:border-brown-500 transition-all outline-none text-stone-900 font-medium placeholder:text-brown-300"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} className="text-brown-400 hover:text-brown-600" /> : <Eye size={18} className="text-brown-400 hover:text-brown-600" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brown-600 hover:bg-brown-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-brown-100 flex items-center justify-center gap-2 group active:scale-[0.98]"
            >
              Sign In
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        <div className="mt-8 pt-8 border-t border-beige-200">
          <p className="text-center text-xs font-bold text-brown-400 uppercase tracking-widest mb-4">Demo Logins (Manual)</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => { setUsername('faculty'); setPassword('password123'); }}
              className="p-3 bg-beige-100 hover:bg-beige-200 border border-beige-200 rounded-xl transition-all text-left"
            >
              <span className="block text-[10px] font-black text-brown-600 tracking-tighter uppercase mb-0.5">Faculty</span>
              <span className="block font-bold text-stone-800 text-xs">Wilson S.</span>
            </button>
            <button
              onClick={() => { setUsername('student1'); setPassword('password123'); }}
              className="p-3 bg-beige-100 hover:bg-beige-200 border border-beige-200 rounded-xl transition-all text-left"
            >
              <span className="block text-[10px] font-black text-stone-500 tracking-tighter uppercase mb-0.5">Student</span>
              <span className="block font-bold text-stone-800 text-xs">John Doe</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
