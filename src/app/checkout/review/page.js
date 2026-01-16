'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast, { Toaster } from 'react-hot-toast';

export default function ReviewPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cartItems] = useState([
    { id: 1, name: 'Wireless Headphones', price: 249.99, quantity: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmycURFh_JOIMGJO0XwWmk1kkrkpXa_DE4zaQ4dRcv1CXy23TIagqGPsY89NVLuhTW8xp54yqSQahYdENU4LESwZwrprbV_bfaLlLEWnHEKsoJIVLoPF69qOK_BUtYjNtm-L7kdQXb88IOKhEojVKAbzne0KxZrjHYz_7wwqW3Kbg' },
    { id: 2, name: 'Smart Watch', price: 129.99, quantity: 2, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgyoOvoJtzDVyfu3oD8prH0laCfwz1gd8QKscv0WFEYsCjLaXO2DVJF4eboV6tvVZwuUeEHcrUJd-uZlDqrXDLOM91ZLxhdtI9twdXi3j_x8lgS92oRLQGoBw1BPfl-8YEzOpGsQs-Zocu7VkaJ5Ys2sFTpJeie6Ahc7J9v5ZM84vbYCoYeBwou4EAglFex72Qeob2T1b6rffRIlZ_NDmF_9c98zFOZni6LlwvsZetn635qLhFJ2rZSh6xq749G_5RQcAU7qVUF48' }
  ]);

  useEffect(() => {
    const shipping = localStorage.getItem('shippingInfo');
    const payment = localStorage.getItem('paymentMethod');
    
    if (!shipping || !payment) {
      toast.error('Please complete previous steps first');
      router.push('/checkout/shipping');
      return;
    }
    
    setShippingInfo(JSON.parse(shipping));
    setPaymentMethod(payment);
  }, [router]);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 15.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    localStorage.setItem('orderId', orderId);
    localStorage.setItem('orderTotal', total.toFixed(2));
    
    toast.success('Order placed successfully!');
    
    setTimeout(() => {
      router.push('/checkout/confirm');
    }, 1000);
  };

  if (!shippingInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" />
      <Navbar />
      
      <main className="min-h-screen bg-slate-50 dark:bg-background-dark py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">check</span>
                </div>
                <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-400">Shipping</span>
              </div>
              <div className="w-16 h-0.5 bg-green-500"></div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">check</span>
                </div>
                <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-400">Payment</span>
              </div>
              <div className="w-16 h-0.5 bg-primary"></div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  3
                </div>
                <span className="ml-2 text-sm font-semibold text-primary">Review</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Review Your Order
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Please review your order details before placing your order
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Order Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Shipping Information</h3>
                  <Link 
                    href="/checkout/shipping"
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    Edit
                  </Link>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-900 dark:text-white font-semibold">{shippingInfo.fullName}</p>
                  <p className="text-slate-600 dark:text-slate-400">{shippingInfo.address}</p>
                  <p className="text-slate-600 dark:text-slate-400">
                    {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{shippingInfo.country}</p>
                  <p className="text-slate-600 dark:text-slate-400 pt-2">{shippingInfo.email}</p>
                  <p className="text-slate-600 dark:text-slate-400">{shippingInfo.phone}</p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Payment Method</h3>
                  <Link 
                    href="/checkout/payment"
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    Edit
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-2xl text-primary">
                    {paymentMethod === 'card' ? 'credit_card' : 
                     paymentMethod === 'paypal' ? 'account_balance_wallet' : 'currency_bitcoin'}
                  </span>
                  <div>
                    <p className="text-slate-900 dark:text-white font-semibold capitalize">{paymentMethod}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500">
                      {paymentMethod === 'card' ? 'Credit/Debit Card' :
                       paymentMethod === 'paypal' ? 'PayPal Account' : 'Cryptocurrency'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Order Items</h3>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 last:border-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover bg-slate-200 dark:bg-slate-800"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white">{item.name}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-500">${item.price} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sticky top-24">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
                    <span className="text-slate-900 dark:text-white font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Shipping</span>
                    <span className="text-slate-900 dark:text-white font-semibold">${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Tax (8%)</span>
                    <span className="text-slate-900 dark:text-white font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-slate-900 dark:text-white">Total</span>
                      <span className="text-lg font-bold text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed mb-3"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin material-symbols-outlined">progress_activity</span>
                      Processing...
                    </span>
                  ) : (
                    'Place Order'
                  )}
                </button>

                <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-3 flex items-start gap-2">
                  <span className="material-symbols-outlined text-green-600 text-sm">verified_user</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Your order is protected by our secure checkout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
