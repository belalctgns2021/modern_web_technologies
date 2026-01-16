'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ConfirmPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState('');
  const [orderTotal, setOrderTotal] = useState('0.00');
  const [estimatedDelivery] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  });

  useEffect(() => {
    const id = localStorage.getItem('orderId');
    const total = localStorage.getItem('orderTotal');
    
    if (!id) {
      router.push('/checkout/shipping');
      return;
    }
    
    setOrderId(id);
    setOrderTotal(total || '0.00');
  }, [router]);

  const handleContinueShopping = () => {
    // Clear checkout data
    localStorage.removeItem('shippingInfo');
    localStorage.removeItem('paymentMethod');
    localStorage.removeItem('paymentInfo');
    router.push('/items');
  };

  if (!orderId) {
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
      <Navbar />
      
      <main className="min-h-screen bg-slate-50 dark:bg-background-dark py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-8 md:p-12 text-center">
            {/* Success Icon */}
            <div className="mb-6">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-5xl text-green-500">check_circle</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                Order Confirmed!
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Thank you for your purchase. Your order has been successfully placed.
              </p>
            </div>

            {/* Order Details */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Order Number</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Order Total</p>
                  <p className="text-lg font-bold text-primary">${orderTotal}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Estimated Delivery</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{estimatedDelivery}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Order Status</p>
                  <span className="inline-flex items-center gap-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-lg text-sm font-semibold">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    Processing
                  </span>
                </div>
              </div>
            </div>

            {/* What's Next */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8 text-left">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                What happens next?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">mail</span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Confirmation Email</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      You will receive an order confirmation email shortly
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">inventory_2</span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Order Processing</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      We are preparing your items for shipment
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">local_shipping</span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Shipping Updates</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Track your order status and delivery progress
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/checkout/tracking?order=${orderId}`}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/30"
              >
                <span className="material-symbols-outlined">location_on</span>
                Track Order
              </Link>
              <button
                onClick={handleContinueShopping}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all py-3 rounded-xl font-semibold text-slate-900 dark:text-white"
              >
                <span className="material-symbols-outlined">shopping_bag</span>
                Continue Shopping
              </button>
            </div>

            {/* Support */}
            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                Need help with your order?
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
                <Link 
                  href="/contact" 
                  className="text-primary hover:underline font-medium flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">support_agent</span>
                  Contact Support
                </Link>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                <a 
                  href="mailto:support@discovery.com" 
                  className="text-primary hover:underline font-medium flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">mail</span>
                  support@discovery.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
