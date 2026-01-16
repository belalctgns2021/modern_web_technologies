import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getUser } from '@/lib/auth';

async function getProducts() {
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContent);
  return data.products;
}

export default async function ItemsPage() {
  const products = await getProducts();
  const user = await getUser();

  return (
    <>
      <Navbar user={user} />
      
      <main className="min-h-screen bg-slate-50 dark:bg-background-dark py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              All Products
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Browse our complete collection of premium items
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link 
                key={product.id} 
                href={`/items/${product.id}`}
                className="group bg-white dark:bg-surface-dark/40 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-primary/10 transition-all hover:translate-y-[-4px] hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                      {product.badge}
                    </span>
                  )}
                  {product.stock < 30 && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                      Low Stock
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold mb-1 text-slate-900 dark:text-white line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span 
                          key={i} 
                          className={`material-symbols-outlined text-sm ${
                            i < Math.floor(product.rating) 
                              ? 'text-yellow-500' 
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-500">
                      {product.rating}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-extrabold text-xl">
                      ${product.price}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-500">
                      {product.stock} in stock
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
