'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TrackingPage() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState('');
  const [trackingNumber] = useState('TRK' + Math.random().toString(36).substr(2, 12).toUpperCase());
  const [currentStatus, setCurrentStatus] = useState(2);
  
  const trackingSteps = [
    {
      status: 'Order Placed',
      description: 'Your order has been confirmed',
      date: 'Jan 15, 2024 10:30 AM',
      icon: 'receipt_long',
      completed: true
    },
    {
      status: 'Processing',
      description: 'We are preparing your items',
      date: 'Jan 15, 2024 2:15 PM',
      icon: 'inventory_2',
      completed: true
    },
    {
      status: 'Shipped',
      description: 'Your package is on the way',
      date: 'Jan 16, 2024 9:00 AM',
      icon: 'local_shipping',
      completed: true
    },
    {
      status: 'Out for Delivery',
      description: 'Package is out for delivery',
      date: 'Expected today',
      icon: 'delivery_truck',
      completed: false
    },
    {
      status: 'Delivered',
      description: 'Package has been delivered',
      date: 'Pending',
      icon: 'check_circle',
      completed: false
    }
  ];

  useEffect(() => {
    const order = searchParams.get('order') || localStorage.getItem('orderId') || 'ORD-SAMPLE123';
    setOrderId(order);
  }, [searchParams]);

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-slate-50 dark:bg-background-dark py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link 
              href="/items"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium mb-4"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Back to Shopping
            </Link>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Track Your Order
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Monitor your package delivery status in real-time
            </p>
          </div>

          {/* Order Info Card */}
          <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Order Number</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{orderId}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Tracking Number</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{trackingNumber}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Current Status</p>
                <span className="inline-flex items-center gap-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-lg text-sm font-semibold">
                  <span className="material-symbols-outlined text-sm">local_shipping</span>
                  {trackingSteps[currentStatus].status}
                </span>
              </div>
            </div>

            {/* Estimated Delivery */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Estimated Delivery</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">
                  {new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Tracking History</h2>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800"></div>
              
              {/* Timeline Steps */}
              <div className="space-y-8">
                {trackingSteps.map((step, index) => (
                  <div key={index} className="relative flex gap-6">
                    {/* Icon */}
                    <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                      step.completed 
                        ? 'bg-green-500 text-white' 
                        : index === currentStatus
                        ? 'bg-primary text-white animate-pulse'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600'
                    }`}>
                      <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <div className={`rounded-2xl p-4 ${
                        step.completed || index === currentStatus
                          ? 'bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700'
                          : 'bg-transparent'
                      }`}>
                        <div className="flex items-start justify-between mb-2">
                          <h3 className={`font-bold ${
                            step.completed || index === currentStatus
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-400 dark:text-slate-600'
                          }`}>
                            {step.status}
                          </h3>
                          {step.completed && (
                            <span className="material-symbols-outlined text-green-500 text-xl">check</span>
                          )}
                        </div>
                        <p className={`text-sm mb-1 ${
                          step.completed || index === currentStatus
                            ? 'text-slate-600 dark:text-slate-400'
                            : 'text-slate-400 dark:text-slate-600'
                        }`}>
                          {step.description}
                        </p>
                        <p className={`text-xs ${
                          step.completed || index === currentStatus
                            ? 'text-slate-500 dark:text-slate-500'
                            : 'text-slate-400 dark:text-slate-600'
                        }`}>
                          {step.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Shipping Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">location_on</span>
                Shipping Address
              </h3>
              <div className="text-sm space-y-1">
                <p className="text-slate-900 dark:text-white font-semibold">John Doe</p>
                <p className="text-slate-600 dark:text-slate-400">123 Main Street, Apt 4B</p>
                <p className="text-slate-600 dark:text-slate-400">New York, NY 10001</p>
                <p className="text-slate-600 dark:text-slate-400">United States</p>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">support_agent</span>
                Need Help?
              </h3>
              <div className="space-y-3">
                <Link 
                  href="/contact"
                  className="flex items-center gap-2 text-sm text-primary hover:underline font-medium"
                >
                  <span className="material-symbols-outlined text-sm">mail</span>
                  Contact Support
                </Link>
                <a 
                  href="tel:+15551234567"
                  className="flex items-center gap-2 text-sm text-primary hover:underline font-medium"
                >
                  <span className="material-symbols-outlined text-sm">phone</span>
                  +1 (555) 123-4567
                </a>
                <button className="flex items-center gap-2 text-sm text-primary hover:underline font-medium">
                  <span className="material-symbols-outlined text-sm">chat</span>
                  Live Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
