import { ArrowRight, ShieldCheck, Lock, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/AuthProvider';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#110a2f]">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover object-center sm:object-right"
            src={`/bg-image.png?v=${Date.now()}`}
            alt="Website Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#110a2f] via-[#110a2f]/90 sm:via-[#110a2f]/80 to-transparent sm:to-transparent"></div>
          <div className="absolute inset-0 bg-[#110a2f]/40 sm:bg-[#110a2f]/30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-32 lg:pt-40 pb-12">
          <div className="max-w-2xl">
            <h1 className="text-3xl tracking-tight font-display font-medium text-white sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              Hackers never sleep - Neither Do We
            </h1>
            
            <div className="border-l-4 border-[#a855f7] pl-6 mb-10">
              <p className="text-base text-white/80 sm:text-lg">
                Stay one step ahead of cyber threats with our enterprise-grade vulnerability scanning, real-time monitoring, and advanced penetration testing tools. Protect your infrastructure 24/7.
              </p>
            </div>

            {!user && (
              <div className="mt-8">
                <Link to="/register" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded text-white bg-[#a855f7] hover:bg-[#9333ea] hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-wide">
                  REGISTER NOW
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why Choose Threat Sniffer?</h2>
            <p className="mt-4 text-slate-600">Enterprise-grade security tools for everyone.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Vulnerability Scanning</h3>
              <p className="text-slate-600">Automated scanning to detect the latest vulnerabilities in your web applications and network infrastructure.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Lock className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Cryptography Tools</h3>
              <p className="text-slate-600">Advanced encryption, decryption, and hashing utilities to secure your sensitive data in transit and at rest.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Terminal className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Penetration Testing</h3>
              <p className="text-slate-600">Comprehensive toolset for ethical hackers, including reverse shell generators and exploit frameworks.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
