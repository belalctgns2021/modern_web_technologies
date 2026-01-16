'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast, { Toaster } from 'react-hot-toast';

export default function PaymentPage() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    // Check if shipping info exists
    const shippingInfo = localStorage.getItem('shippingInfo');
    if (!shippingInfo) {
      toast.error('Please complete shipping information first');
      router.push('/checkout/shipping');
    }
  }, [router]);

  const handleChange = (e) => {
    let value = e.target.value;
    
    // Format card number with spaces
    if (e.target.name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }
    
    // Format expiry date
    if (e.target.name === 'expiryDate') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').substr(0, 5);
    }
    
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save payment info to localStorage
    localStorage.setItem('paymentMethod', paymentMethod);
    localStorage.setItem('paymentInfo', JSON.stringify(formData));
    toast.success('Payment information saved!');
    
    // Navigate to review page
    setTimeout(() => {
      router.push('/checkout/review');
    }, 1000);
  };

  return (
    <>
      <Toaster position="top-center" />
      <Navbar />
      
      <main className="min-h-screen bg-slate-50 dark:bg-background-dark py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">check</span>
                </div>
                <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-400">Shipping</span>
              </div>
              <div className="w-16 h-0.5 bg-primary"></div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  2
                </div>
                <span className="ml-2 text-sm font-semibold text-primary">Payment</span>
              </div>
              <div className="w-16 h-0.5 bg-slate-300 dark:bg-slate-700"></div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-400 flex items-center justify-center font-bold">
                  3
                </div>
                <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-400">Review</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Payment Method
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Choose your preferred payment method
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment Method Selection */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Select Method</h3>
                
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl text-primary">credit_card</span>
                  <div className="text-left">
                    <p className="font-semibold text-slate-900 dark:text-white">Credit Card</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500">Visa, Mastercard, Amex</p>
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('paypal')}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl text-blue-600">account_balance_wallet</span>
                  <div className="text-left">
                    <p className="font-semibold text-slate-900 dark:text-white">PayPal</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500">Fast & secure</p>
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('crypto')}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === 'crypto'
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl text-orange-500">currency_bitcoin</span>
                  <div className="text-left">
                    <p className="font-semibold text-slate-900 dark:text-white">Cryptocurrency</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500">BTC, ETH, USDT</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Payment Form */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-8">
                {paymentMethod === 'card' && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                        maxLength="19"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="JOHN DOE"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          required
                          maxLength="5"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                          placeholder="MM/YY"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          required
                          maxLength="4"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                          placeholder="123"
                        />
                      </div>
                    </div>

                    <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 flex items-start gap-3">
                      <span className="material-symbols-outlined text-green-600 text-xl">lock</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Secure Payment</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          Your payment information is encrypted and secure
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Link
                        href="/checkout/shipping"
                        className="px-8 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all font-semibold text-slate-900 dark:text-white text-center"
                      >
                        Back
                      </Link>
                      <button
                        type="submit"
                        className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/30"
                      >
                        Continue to Review
                      </button>
                    </div>
                  </form>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="text-center py-12">
                    <span className="material-symbols-outlined text-6xl text-blue-600 mb-4">account_balance_wallet</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">PayPal Payment</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                      You will be redirected to PayPal to complete your payment
                    </p>
                    <button
                      onClick={() => {
                        localStorage.setItem('paymentMethod', 'paypal');
                        toast.success('Redirecting to PayPal...');
                        setTimeout(() => router.push('/checkout/review'), 1000);
                      }}
                      className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:brightness-110 transition-all"
                    >
                      Continue with PayPal
                    </button>
                  </div>
                )}

                {paymentMethod === 'crypto' && (
                  <div className="text-center py-12">
                    <span className="material-symbols-outlined text-6xl text-orange-500 mb-4">currency_bitcoin</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Cryptocurrency Payment</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                      Pay with Bitcoin, Ethereum, or other cryptocurrencies
                    </p>
                    <button
                      onClick={() => {
                        localStorage.setItem('paymentMethod', 'crypto');
                        toast.success('Crypto payment selected');
                        setTimeout(() => router.push('/checkout/review'), 1000);
                      }}
                      className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:brightness-110 transition-all"
                    >
                      Continue with Crypto
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
