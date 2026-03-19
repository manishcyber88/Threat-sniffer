import { useState } from 'react';
import { useAuth } from '../../components/AuthProvider';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Mail, Smartphone, ShieldAlert } from 'lucide-react';

export default function Notifications() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState({
    emailAlerts: true,
    smsAlerts: false,
    securityAlerts: true,
    marketing: false,
  });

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

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      navigate('/account');
    }, 800);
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
              <Bell className="w-6 h-6 text-purple-400" />
              Notification Preferences
            </h1>
            <p className="text-white/60 mt-2">Choose what updates you want to receive and how.</p>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {[
              { id: 'emailAlerts', icon: Mail, title: 'Email Alerts', desc: 'Receive daily summaries and important updates via email.' },
              { id: 'smsAlerts', icon: Smartphone, title: 'SMS Alerts', desc: 'Get instant text messages for critical alerts.' },
              { id: 'securityAlerts', icon: ShieldAlert, title: 'Security Alerts', desc: 'Immediate notifications about new vulnerabilities or breaches.' },
              { id: 'marketing', icon: Bell, title: 'Marketing & News', desc: 'Updates about new features and promotional offers.' },
            ].map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 shrink-0">
                    <item.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">{item.title}</h3>
                    <p className="text-sm text-white/50">{item.desc}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => toggleSetting(item.id as keyof typeof settings)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#110a2f] ${settings[item.id as keyof typeof settings] ? 'bg-purple-600' : 'bg-white/20'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings[item.id as keyof typeof settings] ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            ))}

            <div className="pt-6 border-t border-white/10 flex justify-end">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : null}
                {isSaving ? 'Saving...' : 'Save Preferences'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}