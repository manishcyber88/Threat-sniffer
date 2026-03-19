import { motion } from 'framer-motion';
import { Shield, Target, Users, Zap, Quote } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-display font-bold text-white sm:text-5xl mb-6"
          >
            About <span className="text-purple-500">Threat Sniffer</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 leading-relaxed"
          >
            Our team is continuously developing better tools and services to help people defend against cyber threats in a modern world where data is money.
          </motion.p>
        </div>

        {/* Founder Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 to-blue-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
            <div className="relative rounded-3xl border border-white/10 overflow-hidden shadow-2xl bg-[#110a2f]">
              <img 
                src="/founder.jpg" 
                alt="Manish Kumar - Founder & CEO" 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a051e] via-[#0a051e]/80 to-transparent p-8">
                <h3 className="text-3xl font-display font-bold text-white">Manish Kumar</h3>
                <p className="text-purple-400 font-medium text-lg uppercase tracking-wider text-sm mt-1">Founder and ceo</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="relative">
              <span className="text-purple-500 font-bold tracking-wider uppercase text-sm mb-2 block">About Me</span>
              <h2 className="text-4xl font-bold text-white mb-6 relative z-10">Hey, I'm Manish Kumar 👋</h2>
              <p className="text-lg text-white/70 leading-relaxed relative z-10">
                "In today's hyper-connected era, data is the new currency. Cyber threats are evolving faster than ever, and traditional defenses are no longer enough. At Threat Sniffer, our mission is to democratize enterprise-grade security."
              </p>
            </div>

            <div className="bg-[#110a2f] p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors"></div>
              <Quote className="absolute top-4 right-4 w-8 h-8 text-purple-500/20" />
              <p className="text-white/80 italic relative z-10">
                "We believe that robust security shouldn't be a luxury reserved only for Fortune 500 companies. Every individual and organization deserves the tools to protect their digital assets. We are building the future of accessible cybersecurity."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { icon: Shield, label: 'Vulnerabilities Patched', value: '500+' },
            { icon: Users, label: 'Active Users', value: '10k+' },
            { icon: Zap, label: 'Uptime', value: '99.9%' },
            { icon: Target, label: 'Monitoring', value: '24/7' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#110a2f] p-6 rounded-2xl border border-white/10 text-center group hover:border-purple-500/50 transition-colors"
            >
              <div className="mx-auto w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
