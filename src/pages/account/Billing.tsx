import React, { useState } from 'react';
import { useAuth } from '../../components/AuthProvider';
import { Navigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, CheckCircle2, Download, X } from 'lucide-react';

export default function Billing() {
  const { user, loading } = useAuth();
  const [activeModal, setActiveModal] = useState<'plan' | 'cancel' | 'payment' | null>(null);
  const [currentPlan, setCurrentPlan] = useState('Enterprise');
  const [paymentMethod, setPaymentMethod] = useState({ type: 'VISA', last4: '4242', exp: '12/28' });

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

  const handleDownloadReceipt = (invoice: any) => {
    const element = document.createElement("a");
    const file = new Blob([`RECEIPT\n\nDate: ${invoice.date}\nAmount: ${invoice.amount}\nStatus: ${invoice.status}\nPlan: ${currentPlan}\n\nThank you for your business!`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `receipt-${invoice.date.replace(/ /g, '_').replace(/,/g, '')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentMethod({ type: 'Mastercard', last4: '8899', exp: '05/29' });
    setActiveModal(null);
    alert('Payment method updated successfully!');
  };

  const handleChangePlan = (plan: string) => {
    setCurrentPlan(plan);
    setActiveModal(null);
    alert(`Successfully changed plan to ${plan}!`);
  };

  const handleCancelSubscription = () => {
    setCurrentPlan('Free');
    setActiveModal(null);
    alert('Subscription cancelled successfully.');
  };

  return (
    <div className="pt-24 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/account" className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Account
        </Link>

        <div className="space-y-8">
          {/* Current Plan */}
          <div className="bg-gradient-to-br from-purple-900/40 to-[#110a2f] rounded-2xl border border-purple-500/20 p-5 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-white mb-1">Current Plan</h2>
                <div className="text-2xl sm:text-3xl font-display font-bold text-white">{currentPlan}</div>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-xl sm:text-2xl font-bold text-white">
                  {currentPlan === 'Enterprise' ? '$299' : currentPlan === 'Pro' ? '$99' : '$0'}
                  <span className="text-xs sm:text-sm text-white/50 font-normal">/month</span>
                </div>
                {currentPlan !== 'Free' && (
                  <div className="text-xs sm:text-sm text-white/50">Next billing date: Oct 1, 2026</div>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['Unlimited Scans', '24/7 Monitoring', 'Priority Support', 'Custom Reports'].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button 
                onClick={() => setActiveModal('plan')}
                className="w-full sm:w-auto px-4 py-2 sm:px-6 sm:py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm sm:text-base font-medium transition-colors"
              >
                Change Plan
              </button>
              {currentPlan !== 'Free' && (
                <button 
                  onClick={() => setActiveModal('cancel')}
                  className="w-full sm:w-auto px-4 py-2 sm:px-6 sm:py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-sm sm:text-base font-medium transition-colors"
                >
                  Cancel Subscription
                </button>
              )}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-[#110a2f] rounded-2xl border border-white/10 p-5 sm:p-8 shadow-xl">
            <h2 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6 flex items-center gap-2">
              <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
              Payment Method
            </h2>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl mb-4 gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-7 sm:w-12 sm:h-8 bg-white/10 rounded flex items-center justify-center font-bold text-white/80 text-xs sm:text-sm">
                  {paymentMethod.type}
                </div>
                <div>
                  <div className="text-sm sm:text-base text-white font-medium">{paymentMethod.type} ending in {paymentMethod.last4}</div>
                  <div className="text-xs sm:text-sm text-white/50">Expires {paymentMethod.exp}</div>
                </div>
              </div>
              <button onClick={() => setActiveModal('payment')} className="text-purple-400 hover:text-purple-300 text-sm font-medium self-end sm:self-auto">Edit</button>
            </div>
            
            <button onClick={() => setActiveModal('payment')} className="text-purple-400 hover:text-purple-300 text-sm font-medium">+ Add new payment method</button>
          </div>

          {/* Billing History */}
          <div className="bg-[#110a2f] rounded-2xl border border-white/10 p-5 sm:p-8 shadow-xl">
            <h2 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Billing History</h2>
            
            <div className="divide-y divide-white/5">
              {[
                { date: 'Sep 1, 2026', amount: '$299.00', status: 'Paid' },
                { date: 'Aug 1, 2026', amount: '$299.00', status: 'Paid' },
                { date: 'Jul 1, 2026', amount: '$299.00', status: 'Paid' },
              ].map((invoice, i) => (
                <div key={i} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm sm:text-base text-white font-medium">{invoice.date}</div>
                    <div className="text-xs sm:text-sm text-white/50">{currentPlan} Plan</div>
                  </div>
                  <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6">
                    <div className="text-left sm:text-right">
                      <div className="text-sm sm:text-base text-white font-medium">{invoice.amount}</div>
                      <div className="text-xs sm:text-sm text-green-400">{invoice.status}</div>
                    </div>
                    <button 
                      onClick={() => handleDownloadReceipt(invoice)}
                      className="p-2 hover:bg-white/5 rounded-lg text-white/50 hover:text-white transition-colors"
                      title="Download Receipt"
                    >
                      <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a051e]/80 backdrop-blur-sm p-4">
          <div className="bg-[#110a2f] border border-white/10 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'plan' && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Change Plan</h3>
                <div className="space-y-4">
                  {['Free', 'Pro', 'Enterprise'].map((plan) => (
                    <button
                      key={plan}
                      onClick={() => handleChangePlan(plan)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors ${
                        currentPlan === plan 
                          ? 'bg-purple-500/20 border-purple-500 text-white' 
                          : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <span className="font-medium">{plan}</span>
                      {currentPlan === plan && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeModal === 'cancel' && (
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Cancel Subscription</h3>
                <p className="text-white/60 text-sm mb-6">Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing cycle.</p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setActiveModal(null)} 
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors font-medium"
                  >
                    Keep Plan
                  </button>
                  <button 
                    onClick={handleCancelSubscription}
                    className="flex-1 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors font-medium"
                  >
                    Yes, Cancel
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'payment' && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Add Payment Method</h3>
                <form onSubmit={handleAddPayment} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1">Card Number</label>
                    <input type="text" required placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/70 mb-1">Expiry Date</label>
                      <input type="text" required placeholder="MM/YY" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/70 mb-1">CVC</label>
                      <input type="text" required placeholder="123" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors mt-2">
                    Save Payment Method
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}