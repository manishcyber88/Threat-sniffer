import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShieldAlert, LogOut, User } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { logOut } from '../firebase';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await logOut();
    navigate('/');
    setIsOpen(false);
  };

  const isHome = location.pathname === '/';
  const isAbout = location.pathname === '/about';
  const isServices = location.pathname === '/services';
  const isPricing = location.pathname === '/pricing';
  const isContact = location.pathname === '/contact';
  
  const isDarkPage = isHome || isAbout || isServices || isPricing || isContact;

  const navBg = isDarkPage ? 'bg-transparent' : 'bg-white border-b border-slate-200 shadow-sm';
  const textColor = isDarkPage ? 'text-white' : 'text-slate-900';
  const textMuted = isDarkPage ? 'text-white/70' : 'text-slate-600';
  const textHover = isDarkPage ? 'hover:text-white' : 'hover:text-purple-600';
  const activeText = isDarkPage ? 'text-white font-semibold' : 'text-purple-600 font-semibold';
  const mobileBg = isDarkPage ? 'bg-[#110a2f]' : 'bg-white';

  return (
    <nav className={`absolute top-0 w-full z-50 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 sm:h-24">
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105">
              {!imgError ? (
                <img 
                  src={`/logo.png?v=${Date.now()}`}
                  alt="Threat Sniffer Logo" 
                  className="h-14 sm:h-20 w-auto object-contain"
                  onError={() => setImgError(true)}
                />
              ) : (
                <>
                  <ShieldAlert className="h-8 w-8 text-purple-500 group-hover:text-purple-400 transition-colors" />
                  <span className={`font-bold text-xl tracking-tight group-hover:text-purple-500 transition-colors ${textColor}`}>
                    Threat Sniffer
                  </span>
                </>
              )}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:justify-center flex-1 px-8 space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-sm font-medium transition-all duration-300 py-1 ${textHover} ${
                  isActive(link.path) ? activeText : textMuted
                } after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-purple-500 after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="hidden md:flex items-center flex-shrink-0">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/account" className={`flex items-center space-x-2 transition-colors group ${textMuted} ${textHover}`}>
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className={`w-8 h-8 rounded-full border group-hover:border-purple-500 transition-colors ${isHome ? 'border-white/20' : 'border-slate-200'}`} referrerPolicy="no-referrer" />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border group-hover:border-purple-500 transition-colors ${isDarkPage ? 'bg-white/10 border-white/20' : 'bg-slate-100 border-slate-200'}`}>
                      <User className={`w-4 h-4 ${textColor}`} />
                    </div>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${textMuted} hover:text-red-500`}
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/register"
                className="text-sm font-bold bg-[#a855f7] hover:bg-[#9333ea] text-white px-6 py-2.5 rounded transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 uppercase tracking-wide"
              >
                REGISTER NOW
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${textColor} hover:text-purple-500 focus:outline-none transition-colors`}
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden border-b shadow-xl absolute w-full ${mobileBg} ${isDarkPage ? 'border-white/10' : 'border-slate-200'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-purple-500/10 text-purple-600'
                    : `${textMuted} ${isDarkPage ? 'hover:bg-white/5 hover:text-white' : 'hover:bg-slate-50 hover:text-slate-900'}`
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className={`pt-4 pb-2 border-t ${isDarkPage ? 'border-white/10' : 'border-slate-200'}`}>
              {user ? (
                <>
                  <Link to="/account" onClick={() => setIsOpen(false)} className={`flex items-center px-3 py-2 space-x-3 rounded-md transition-colors ${isDarkPage ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}>
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Profile" className={`w-10 h-10 rounded-full border ${isDarkPage ? 'border-white/20' : 'border-slate-200'}`} referrerPolicy="no-referrer" />
                    ) : (
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${isDarkPage ? 'bg-white/10 border-white/20' : 'bg-slate-100 border-slate-200'}`}>
                        <User className="w-5 h-5 text-purple-500" />
                      </div>
                    )}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className={`mt-2 w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-red-500 transition-colors ${isDarkPage ? 'hover:bg-red-500/10' : 'hover:bg-red-50'}`}
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${textMuted} ${isDarkPage ? 'hover:bg-white/5 hover:text-white' : 'hover:bg-slate-50 hover:text-slate-900'}`}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 mt-2 rounded-md text-base font-bold bg-[#a855f7] text-white hover:bg-[#9333ea] transition-colors text-center uppercase tracking-wide"
                  >
                    REGISTER NOW
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
