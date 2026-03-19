export default function Privacy() {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
            <p>Last updated: March 19, 2026</p>
            
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us when you register for an account, use our services, or communicate with us. This may include your name, email address, and any other information you choose to provide.
            </p>
            <p>
              When you use our security tools, we may log metadata about the scans and tests performed, but we do not store the sensitive contents of the target systems unless explicitly requested as part of a reporting feature.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, to process transactions, to send you technical notices and support messages, and to communicate with you about products, services, offers, and events.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Data Security</h2>
            <p>
              We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction. All data is encrypted in transit and at rest.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Third-Party Services</h2>
            <p>
              We may use third-party service providers to monitor and analyze the use of our Service, or to process payments. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
