import { Server, Shield, Code, Database } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Web Application Security',
      description: 'Comprehensive scanning and manual testing of your web applications to identify OWASP Top 10 vulnerabilities and business logic flaws.',
      icon: <Code className="h-8 w-8 text-purple-400" />
    },
    {
      title: 'Network Penetration Testing',
      description: 'Simulated cyber attacks against your network infrastructure to identify exploitable vulnerabilities before malicious actors do.',
      icon: <Server className="h-8 w-8 text-purple-400" />
    },
    {
      title: 'Security Auditing',
      description: 'In-depth review of your security policies, architecture, and configurations to ensure compliance with industry standards.',
      icon: <Shield className="h-8 w-8 text-purple-400" />
    },
    {
      title: 'Database Hardening',
      description: 'Securing your database servers against SQL injection, unauthorized access, and data exfiltration attempts.',
      icon: <Database className="h-8 w-8 text-purple-400" />
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Our Services</h1>
          <p className="mt-4 text-xl text-white/70">
            Professional cybersecurity services tailored to protect your business from evolving threats.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-[#110a2f] p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 transition-all duration-300 group">
              <div className="bg-purple-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-white/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
