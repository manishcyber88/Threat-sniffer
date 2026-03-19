import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthProvider';
import { Navigate, Link } from 'react-router-dom';
import { User, Mail, Calendar, Shield, Activity, Key, CreditCard, Bell, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Account() {
  const { user, loading } = useAuth();
  const [localData, setLocalData] = useState({ name: '', username: '', phone: '' });

  useEffect(() => {
    if (user) {
      setLocalData({
        name: localStorage.getItem('mock_name') || user.displayName || '',
        username: localStorage.getItem('mock_username') || user.email?.split('@')[0] || '',
        phone: localStorage.getItem('mock_phone') || ''
      });
    }
  }, [user]);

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

  return (
    <div className="pt-24 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 border border-white/10 shadow-2xl">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2850&q=80" 
              alt="Cyber Background" 
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110a2f] via-[#110a2f]/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 p-6 sm:p-8 md:p-12 flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="Profile" 
                  className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-[#110a2f] object-cover shadow-xl" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#110a2f] border-4 border-purple-500/30 flex items-center justify-center shadow-xl">
                  <User className="w-12 h-12 sm:w-16 sm:h-16 text-purple-400" />
                </div>
              )}
              <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 border-4 border-[#110a2f] rounded-full"></div>
            </div>
            
            <div className="text-center sm:text-left flex-1 mt-2 sm:mt-0">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-medium mb-2 sm:mb-3">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Pro Member
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-1 sm:mb-2">
                {localData.name || 'Security Researcher'}
              </h1>
              <p className="text-sm sm:text-base text-white/60 flex items-center justify-center sm:justify-start gap-2">
                <Mail className="w-4 h-4" />
                {user.email}
              </p>
            </div>
            
            <div className="flex gap-3 mt-4 sm:mt-0 w-full sm:w-auto">
              <Link to="/account/edit" className="w-full sm:w-auto text-center px-4 py-2 sm:px-6 sm:py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white text-sm sm:text-base font-medium transition-colors">
                Edit Profile
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Quick Info */}
          <div className="space-y-8">
            <div className="bg-[#110a2f] rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl">
              <h2 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center gap-2">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                Account Details
              </h2>
              
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-medium text-white/50 mb-1">Name</p>
                  <p className="text-sm font-medium text-white/90 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    {localData.name || 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-white/50 mb-1">Username</p>
                  <p className="text-sm font-medium text-white/90 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    @{localData.username || 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-white/50 mb-1">Phone Number</p>
                  <p className="text-sm font-medium text-white/90 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    {localData.phone || 'Not set'}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-white/50 mb-1">Member Since</p>
                  <div className="flex items-center gap-3 text-white/90">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                      <Calendar className="w-4 h-4 text-purple-400" />
                    </div>
                    <span>
                      {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'Recently'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/40 to-[#110a2f] rounded-2xl border border-purple-500/20 p-5 sm:p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Shield className="w-20 h-20 sm:w-24 sm:h-24" />
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-white mb-2 relative z-10">Current Plan</h2>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white mb-4 relative z-10">Enterprise</div>
              <ul className="space-y-2 mb-6 relative z-10">
                {['Unlimited Scans', '24/7 Monitoring', 'Priority Support'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/account/billing" className="w-full inline-block text-center py-2 sm:py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm sm:text-base font-medium transition-colors relative z-10">
                Manage Subscription
              </Link>
            </div>
          </div>

          {/* Right Column - Detailed Sections */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Security Status */}
            <div className="bg-[#110a2f] rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl">
              <h2 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center gap-2">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                Security Overview
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-white/50 text-xs sm:text-sm mb-1">Threats Blocked</div>
                  <div className="text-xl sm:text-2xl font-display font-bold text-white">1,248</div>
                  <div className="text-green-400 text-xs mt-1 flex items-center gap-1">
                    ↑ 12% this week
                  </div>
                </div>
                <div className="p-3 sm:p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-white/50 text-xs sm:text-sm mb-1">Active Scans</div>
                  <div className="text-xl sm:text-2xl font-display font-bold text-white">3</div>
                  <div className="text-purple-400 text-xs mt-1 flex items-center gap-1">
                    Running smoothly
                  </div>
                </div>
                <div className="p-3 sm:p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-white/50 text-xs sm:text-sm mb-1">System Health</div>
                  <div className="text-xl sm:text-2xl font-display font-bold text-white">99.9%</div>
                  <div className="text-green-400 text-xs mt-1 flex items-center gap-1">
                    Optimal
                  </div>
                </div>
              </div>
            </div>

            {/* Settings Menu */}
            <div className="bg-[#110a2f] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <div className="divide-y divide-white/5">
                {[
                  { icon: Key, title: 'Authentication', desc: 'Manage passwords and 2FA settings', path: '/account/authentication' },
                  { icon: Bell, title: 'Notifications', desc: 'Configure email and SMS alerts', path: '/account/notifications' },
                  { icon: CreditCard, title: 'Billing', desc: 'Update payment methods and invoices', path: '/account/billing' },
                  { icon: Activity, title: 'Activity Log', desc: 'View recent logins and system events', path: '/account/activity' },
                ].map((item, i) => (
                  <Link key={i} to={item.path} className="w-full flex items-center justify-between p-4 sm:p-6 hover:bg-white/5 transition-colors group text-left">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="p-2.5 sm:p-3 bg-white/5 rounded-xl border border-white/5 group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-colors">
                        <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
                      </div>
                      <div>
                        <div className="text-sm sm:text-base text-white font-medium mb-0.5 sm:mb-1">{item.title}</div>
                        <div className="text-xs sm:text-sm text-white/50">{item.desc}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/30 group-hover:text-purple-400 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}