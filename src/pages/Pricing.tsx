import { Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Basic',
      price: '99',
      description: 'Essential security tools for individuals and small projects.',
      features: [
        'Basic Vulnerability Scanning',
        'Password Generator Tool',
        'Standard Email Support',
        'Up to 5 Projects',
        'Community Access'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '149',
      description: 'Advanced features for growing businesses and security professionals.',
      features: [
        'Everything in Basic',
        'Advanced Penetration Testing Tools',
        'Reverse Shell Generator',
        'Priority Email Support',
        'Up to 20 Projects',
        'API Access (10k req/mo)'
      ],
      popular: true
    },
    {
      name: 'Advance',
      price: '299',
      description: 'Enterprise-grade security suite for large organizations.',
      features: [
        'Everything in Premium',
        'Custom Exploit Development',
        'Cipher Text Generator',
        '24/7 Phone & Email Support',
        'Unlimited Projects',
        'Unlimited API Access',
        'Dedicated Account Manager'
      ],
      popular: false
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Simple, transparent pricing</h1>
          <p className="mt-4 text-xl text-white/70">
            Choose the plan that fits your security needs. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                plan.popular 
                  ? 'bg-[#110a2f] border-purple-500 shadow-lg shadow-purple-500/20' 
                  : 'bg-[#110a2f]/50 border-white/10 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-2 text-white/60 text-sm h-10">{plan.description}</p>
                <div className="mt-6 flex items-baseline text-white">
                  <span className="text-5xl font-extrabold tracking-tight">${plan.price}</span>
                  <span className="ml-1 text-xl font-medium text-white/50">/mo</span>
                </div>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-purple-500 shrink-0 mr-3" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-md ${
                plan.popular
                  ? 'bg-purple-600 text-white hover:bg-purple-500'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
