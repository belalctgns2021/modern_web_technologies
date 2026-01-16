import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-200 dark:bg-slate-950 pt-20 pb-10 border-t border-slate-300 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight text-primary mb-6">
              <span className="material-symbols-outlined">explore</span>
              Discovery
            </Link>
            <p className="text-slate-600 dark:text-slate-400 max-w-xs mb-8">
              The ultimate destination for modern consumers to discover, manage, and shop the world&apos;s most innovative products.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-800 hover:text-primary hover:border-primary/50 transition-all">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-800 hover:text-primary hover:border-primary/50 transition-all">
                <span className="material-symbols-outlined text-sm">groups</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-800 hover:text-primary hover:border-primary/50 transition-all">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Platform</h4>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400 text-sm">
              <li><Link href="/items" className="hover:text-primary transition-colors">Browse Products</Link></li>
              <li><a className="hover:text-primary transition-colors">Featured Items</a></li>
              <li><a className="hover:text-primary transition-colors">Categories</a></li>
              <li><a className="hover:text-primary transition-colors">New Drops</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Company</h4>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400 text-sm">
              <li><a className="hover:text-primary transition-colors">About Us</a></li>
              <li><a className="hover:text-primary transition-colors">Careers</a></li>
              <li><a className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Support</h4>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400 text-sm">
              <li><a className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a className="hover:text-primary transition-colors">Return Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-300 dark:border-slate-800/60 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-slate-500">
          <p>© 2024 Discovery. All rights reserved.</p>
          <div className="flex gap-8">
            <a className="hover:text-primary transition-colors">Twitter</a>
            <a className="hover:text-primary transition-colors">Instagram</a>
            <a className="hover:text-primary transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
