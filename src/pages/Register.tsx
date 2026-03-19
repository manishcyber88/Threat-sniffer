import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { ShieldAlert, ArrowRight, ShieldCheck } from 'lucide-react';
import { signInWithGoogle } from '../firebase';
import { useAuth } from '../components/AuthProvider';

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/" />;
  }

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      await signInWithGoogle();
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to sign up with Google');
    }
  };

  const handleEmailSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy handler for email sign up
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-[#0a051e]">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 relative z-10">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div>
            <h2 className="text-3xl font-display font-bold text-white">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-white/60">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-purple-400 hover:text-purple-300 transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          {error && (
            <div className="mt-6 bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="mt-8">
            <button
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center px-4 py-3 border border-white/10 rounded-lg shadow-sm text-sm font-medium text-white bg-white/5 hover:bg-white/10 transition-all hover:border-purple-500/50"
            >
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Sign up with Google
            </button>

            <div className="mt-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#0a051e] text-white/40">Or continue with email</span>
              </div>
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleEmailSignUp}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-1">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-white/10 bg-[#110a2f] placeholder-white/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent sm:text-sm transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email-address" className="block text-sm font-medium text-white/70 mb-1">Email address</label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-white/10 bg-[#110a2f] placeholder-white/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent sm:text-sm transition-colors"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-white/70 mb-1">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-white/10 bg-[#110a2f] placeholder-white/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent sm:text-sm transition-colors"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-white/20 rounded bg-[#110a2f]"
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-white/60">
                  I agree to the{' '}
                  <Link to="/terms" className="text-purple-400 hover:text-purple-300">Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="text-purple-400 hover:text-purple-300">Privacy Policy</Link>
                </label>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a051e] focus:ring-purple-500 transition-all hover:shadow-lg hover:shadow-purple-500/25"
                >
                  Create Account
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      {/* Right Side - Image */}
      <div className="hidden lg:block relative w-0 flex-1">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1555949963-aa79dcee57d5?auto=format&fit=crop&w=2850&q=80"
          alt="Cybersecurity Code"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a051e] via-purple-900/40 to-transparent mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-[#0a051e]/40"></div>
        
        <div className="absolute bottom-12 left-12 right-12 p-8 bg-[#110a2f]/80 backdrop-blur-md rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-display font-bold text-white">Military-Grade Protection</h3>
          </div>
          <p className="text-white/70 leading-relaxed">
            "We switched to Threat Sniffer last year and haven't looked back. 
            The intuitive dashboard and deep vulnerability scanning are unmatched in the industry."
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500"></div>
            <div>
              <div className="text-sm font-bold text-white">David Chen</div>
              <div className="text-xs text-white/50">Lead Security Engineer, FinTech Solutions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
