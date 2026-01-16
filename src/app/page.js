'use client';

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200 dark:border-slate-800/60 bg-white/80 dark:bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
                <span className="material-symbols-outlined">explore</span>
                Discovery
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
                <Link href="/items" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Items</Link>
                <Link href="/contact" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Contact</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link href="/login" className="bg-primary text-white px-6 py-2 rounded-full font-semibold text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40 bg-gradient-to-b from-slate-50 to-white dark:from-background-dark dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-slate-900 dark:text-white">
              Discover <span className="text-primary">Amazing</span> Products
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-xl">
              Explore our curated collection of high-quality items designed to elevate your lifestyle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/items" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:translate-y-[-2px] transition-all shadow-xl shadow-primary/30">
                Start Exploring
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl font-bold text-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-900 dark:text-white">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Powerful Features</h2>
            <p className="text-slate-600 dark:text-slate-400">Everything you need to discover and manage items</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark/40 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">bolt</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Fast Search</h3>
              <p className="text-slate-600 dark:text-slate-400">Find exactly what you are looking for with our lightning-fast search.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark/40 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">shield</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Secure Transactions</h3>
              <p className="text-slate-600 dark:text-slate-400">Top-tier security protocols to ensure your data is protected.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark/40 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Curated Selection</h3>
              <p className="text-slate-600 dark:text-slate-400">Only the best products make it onto our platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/20">
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">Ready to Get Started?</h2>
            <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
              Join thousands of satisfied customers and discover amazing products today.
            </p>
            <Link href="/items" className="inline-block bg-white text-primary font-bold px-8 py-4 rounded-2xl hover:bg-slate-100 transition-all">
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-200 dark:bg-slate-950 pt-20 pb-10 border-t border-slate-300 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl tracking-tight text-primary mb-6">
              <span className="material-symbols-outlined">explore</span>
              Discovery
            </Link>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              The ultimate destination for modern consumers.
            </p>
          </div>
          <div className="pt-8 border-t border-slate-300 dark:border-slate-800/60 text-center text-sm text-slate-500 dark:text-slate-500">
            <p>© 2024 Discovery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
