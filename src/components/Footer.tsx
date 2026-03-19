import { Link } from 'react-router-dom';
import { ShieldAlert, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <ShieldAlert className="h-6 w-6 text-emerald-600 group-hover:text-emerald-500 transition-colors" />
              <span className="font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">Threat Sniffer</span>
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed">
              Securing the digital frontier with advanced tools and expert insights. 
              Your first line of defense against modern cyber threats.
            </p>
          </div>

          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">About Us</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Services</Link></li>
              <li><Link to="/pricing" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Pricing</Link></li>
              <li><Link to="/contact" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Tools</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Password Cracker</a></li>
              <li><a href="#" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Password Generator</a></li>
              <li><a href="#" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Reverse Shell Generator</a></li>
              <li><a href="#" className="text-slate-600 hover:text-emerald-600 hover:translate-x-1 inline-block transition-all text-sm">Cipher Text Generator</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-emerald-600 hover:-translate-y-1 transition-all">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-600 hover:-translate-y-1 transition-all">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-600 hover:-translate-y-1 transition-all">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-600 hover:-translate-y-1 transition-all">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Threat Sniffer. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="text-slate-500 hover:text-emerald-600 text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-slate-500 hover:text-emerald-600 text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
