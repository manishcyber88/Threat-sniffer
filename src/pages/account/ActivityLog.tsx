import { useAuth } from '../../components/AuthProvider';
import { Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Activity, LogIn, ShieldAlert, Settings } from 'lucide-react';

export default function ActivityLog() {
  const { user, loading } = useAuth();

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

  const activities = [
    { id: 1, type: 'login', icon: LogIn, title: 'Successful Login', desc: 'Logged in from Chrome on Windows 11', time: '2 hours ago', color: 'text-green-400', bg: 'bg-green-500/10' },
    { id: 2, type: 'security', icon: ShieldAlert, title: 'Vulnerability Scan Completed', desc: 'Found 3 low-risk vulnerabilities on main server', time: 'Yesterday', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { id: 3, type: 'settings', icon: Settings, title: 'Password Changed', desc: 'Account password was updated successfully', time: '3 days ago', color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { id: 4, type: 'login', icon: LogIn, title: 'Failed Login Attempt', desc: 'Invalid password attempt from unknown IP', time: '1 week ago', color: 'text-red-400', bg: 'bg-red-500/10' },
  ];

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
              <Activity className="w-6 h-6 text-purple-400" />
              Activity Log
            </h1>
            <p className="text-white/60 mt-2">Review your recent account activity and security events.</p>
          </div>

          <div className="p-6 sm:p-8">
            <div className="relative border-l border-white/10 ml-4 space-y-8">
              {activities.map((activity) => (
                <div key={activity.id} className="relative pl-8">
                  <div className={`absolute -left-5 top-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#110a2f] ${activity.bg}`}>
                    <activity.icon className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h3 className="text-white font-medium">{activity.title}</h3>
                      <span className="text-xs text-white/40">{activity.time}</span>
                    </div>
                    <p className="text-sm text-white/60">{activity.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <button className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
                Load More Activity
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
