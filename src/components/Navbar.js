'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ user }) {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200 dark:border-slate-800/60 bg-white/80 dark:bg-slate-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
              <span className="material-symbols-outlined">explore</span>
              Discovery
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link 
                href="/" 
                className={`text-sm font-medium transition-colors ${
                  pathname === '/' 
                    ? 'text-primary' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Home
              </Link>
              <Link 
                href="/items" 
                className={`text-sm font-medium transition-colors ${
                  pathname === '/items' 
                    ? 'text-primary' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Items
              </Link>
              {user && (
                <Link 
                  href="/add-item" 
                  className={`text-sm font-medium transition-colors ${
                    pathname === '/add-item' 
                      ? 'text-primary' 
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Add Product
                </Link>
              )}
              <Link 
                href="/contact" 
                className={`text-sm font-medium transition-colors ${
                  pathname === '/contact' 
                    ? 'text-primary' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-600 dark:text-slate-300 hidden sm:inline">
                  {user.name}
                </span>
                <form action="/api/auth/logout" method="POST">
                  <button className="bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white px-6 py-2 rounded-full font-semibold text-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition-all">
                    Logout
                  </button>
                </form>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="bg-primary text-white px-6 py-2 rounded-full font-semibold text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
