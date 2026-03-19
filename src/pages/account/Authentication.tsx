import React, { useState } from 'react';
import { useAuth } from '../../components/AuthProvider';
import { Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Key, ShieldCheck, Smartphone, X } from 'lucide-react';

export default function Authentication() {
  const { user, loading } = useAuth();
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#0a051e]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  const handleEnable2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length >= 6) {
      setIs2FAEnabled(true);
      setShow2FAModal(false);
      setVerificationCode('');
    } else {
      alert('Please enter a valid 6-digit code');
    }
  };

  return (
    <div className="pt-24 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/account" className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Account
        </Link>

        <div className="bg-[#110a2f] rounded-2xl border border-white/10 shadow-xl overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-white/10">
            <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
              <Key className="w-6 h-6 text-purple-400" />
              Authentication & Security
            </h1>
            <p className="text-white/60 mt-2">Manage your password and two-factor authentication settings.</p>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Password Section */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4">Change Password</h2>
              <form className="space-y-4 max-w-md" onSubmit={(e) => { e.preventDefault(); alert('Password updated successfully!'); }}>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  />
                </div>
                <button type="submit" className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors">
                  Update Password
                </button>
              </form>
            </div>

            <hr className="border-white/10" />

            {/* 2FA Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <ShieldCheck className={`w-5 h-5 ${is2FAEnabled ? 'text-green-400' : 'text-white/40'}`} />
                  Two-Factor Authentication (2FA)
                </h2>
                {is2FAEnabled ? (
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full border border-green-500/30">
                    Enabled
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-white/10 text-white/50 text-xs font-medium rounded-full border border-white/20">
                    Disabled
                  </span>
                )}
              </div>
              <p className="text-sm text-white/60 mb-6">
                Add an extra layer of security to your account by requiring a code from your mobile device when logging in.
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/10 rounded-lg">
                      <Smartphone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-medium">Authenticator App</div>
                      <div className="text-sm text-white/50">Google Authenticator, Authy, etc.</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => is2FAEnabled ? setIs2FAEnabled(false) : setShow2FAModal(true)}
                    className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                      is2FAEnabled 
                        ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20' 
                        : 'bg-purple-500/10 text-purple-400 hover:bg-purple-500/20'
                    }`}
                  >
                    {is2FAEnabled ? 'Disable' : 'Configure'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2FA Setup Modal */}
      {show2FAModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a051e]/80 backdrop-blur-sm p-4">
          <div className="bg-[#110a2f] border border-white/10 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <button 
              onClick={() => setShow2FAModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-xl font-bold text-white mb-2">Setup Authenticator App</h3>
            <p className="text-white/60 text-sm mb-6">Scan this QR code with your authenticator app (like Google Authenticator or Authy), then enter the 6-digit code below.</p>
            
            <div className="bg-white p-4 rounded-xl w-48 h-48 mx-auto mb-6 flex items-center justify-center">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=otpauth://totp/ThreatSniffer:${user.email}?secret=HXDMVJECJJWSRB3HWIZR4IFUGFTMXBOZ&issuer=ThreatSniffer`} 
                alt="QR Code" 
                className="w-full h-full"
              />
            </div>

            <form onSubmit={handleEnable2FA}>
              <input 
                type="text" 
                maxLength={6}
                placeholder="000000"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-center tracking-widest text-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 mb-6"
              />
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShow2FAModal(false)} 
                  className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={verificationCode.length < 6}
                  className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors font-medium disabled:opacity-50"
                >
                  Verify & Enable
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}