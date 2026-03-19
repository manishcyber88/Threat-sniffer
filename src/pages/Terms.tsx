export default function Terms() {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Terms of Service</h1>
          
          <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
            <p>Last updated: March 19, 2026</p>
            
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Threat Sniffer ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Use of Security Tools</h2>
            <p>
              The tools provided by Threat Sniffer (including but not limited to vulnerability scanners, password crackers, and reverse shell generators) are intended strictly for educational purposes and authorized security auditing.
            </p>
            <p>
              You explicitly agree that you will only use these tools against systems, networks, and applications for which you have explicit, documented permission to test. Unauthorized use of these tools against third-party systems is strictly prohibited and may constitute a criminal offense.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. User Accounts</h2>
            <p>
              When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Limitation of Liability</h2>
            <p>
              In no event shall Threat Sniffer, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
