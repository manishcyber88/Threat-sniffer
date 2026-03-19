import React, { useState, useEffect } from 'react';
import { useAuth } from '../../components/AuthProvider';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Hash, Save } from 'lucide-react';
import { updateProfile } from 'firebase/auth';

const TOP_50_COUNTRIES = [
  { name: 'United States', code: '+1' },
  { name: 'China', code: '+86' },
  { name: 'Germany', code: '+49' },
  { name: 'Japan', code: '+81' },
  { name: 'India', code: '+91' },
  { name: 'United Kingdom', code: '+44' },
  { name: 'France', code: '+33' },
  { name: 'Italy', code: '+39' },
  { name: 'Brazil', code: '+55' },
  { name: 'Canada', code: '+1' },
  { name: 'Russia', code: '+7' },
  { name: 'Mexico', code: '+52' },
  { name: 'Australia', code: '+61' },
  { name: 'South Korea', code: '+82' },
  { name: 'Spain', code: '+34' },
  { name: 'Indonesia', code: '+62' },
  { name: 'Netherlands', code: '+31' },
  { name: 'Turkey', code: '+90' },
  { name: 'Saudi Arabia', code: '+966' },
  { name: 'Switzerland', code: '+41' },
  { name: 'Poland', code: '+48' },
  { name: 'Taiwan', code: '+886' },
  { name: 'Belgium', code: '+32' },
  { name: 'Argentina', code: '+54' },
  { name: 'Sweden', code: '+46' },
  { name: 'Ireland', code: '+353' },
  { name: 'Austria', code: '+43' },
  { name: 'Thailand', code: '+66' },
  { name: 'Israel', code: '+972' },
  { name: 'United Arab Emirates', code: '+971' },
  { name: 'Norway', code: '+47' },
  { name: 'Singapore', code: '+65' },
  { name: 'Philippines', code: '+63' },
  { name: 'Vietnam', code: '+84' },
  { name: 'Malaysia', code: '+60' },
  { name: 'Bangladesh', code: '+880' },
  { name: 'Denmark', code: '+45' },
  { name: 'South Africa', code: '+27' },
  { name: 'Hong Kong', code: '+852' },
  { name: 'Egypt', code: '+20' },
  { name: 'Colombia', code: '+57' },
  { name: 'Romania', code: '+40' },
  { name: 'Chile', code: '+56' },
  { name: 'Czech Republic', code: '+420' },
  { name: 'Finland', code: '+358' },
  { name: 'Iraq', code: '+964' },
  { name: 'Portugal', code: '+351' },
  { name: 'New Zealand', code: '+64' },
  { name: 'Peru', code: '+51' },
  { name: 'Greece', code: '+30' }
];

export default function EditProfile() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCode, setPhoneCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    if (user) {
      setName(localStorage.getItem('mock_name') || user.displayName || '');
      setUsername(localStorage.getItem('mock_username') || user.email?.split('@')[0] || '');
      setEmail(user.email || '');
      
      const savedPhone = localStorage.getItem('mock_phone') || '';
      if (savedPhone.includes(' ')) {
        const [code, ...rest] = savedPhone.split(' ');
        setPhoneCode(code);
        setPhoneNumber(rest.join(' '));
      } else {
        setPhoneNumber(savedPhone);
      }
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      localStorage.setItem('mock_name', name);
      localStorage.setItem('mock_username', username);
      localStorage.setItem('mock_phone', `${phoneCode} ${phoneNumber}`);
      
      if (user && name !== user.displayName) {
        await updateProfile(user, { displayName: name });
      }
      
      setTimeout(() => {
        setIsSaving(false);
        navigate('/account');
      }, 800);
    } catch (error) {
      console.error(error);
      setIsSaving(false);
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
          <div className="p-5 sm:p-8 border-b border-white/10">
            <h1 className="text-xl sm:text-2xl font-display font-bold text-white">Edit Profile</h1>
            <p className="text-sm sm:text-base text-white/60 mt-1">Update your personal information and contact details.</p>
          </div>

          <form onSubmit={handleSave} className="p-5 sm:p-8 space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                  <User className="w-4 h-4" /> Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                  <Hash className="w-4 h-4" /> Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  placeholder="johndoe123"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white/50 cursor-not-allowed focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
                <p className="text-xs text-white/40">Email cannot be changed.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                  <Phone className="w-4 h-4" /> Phone Number
                </label>
                <div className="flex gap-2">
                  <select
                    value={phoneCode}
                    onChange={(e) => setPhoneCode(e.target.value)}
                    className="w-1/3 px-2 sm:px-3 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors appearance-none"
                  >
                    {TOP_50_COUNTRIES.map((country, idx) => (
                      <option key={idx} value={country.code} className="bg-[#110a2f] text-white">
                        {country.name} ({country.code})
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-2/3 px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                    placeholder="555-0123"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save className="w-5 h-5" />
                )}
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}