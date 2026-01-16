import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getUser } from '@/lib/auth';
import { notFound } from 'next/navigation';

async function getProduct(id) {
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContent);
  return data.products.find(p => p.id === parseInt(id));
}

async function getAllProducts() {
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContent);
  return data.products;
}

export default async function ItemDetailPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  const user = await getUser();

  if (!product) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const relatedProducts = allProducts
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <Navbar user={user} />
      
      <main className="min-h-screen bg-slate-50 dark:bg-background-dark py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/items"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors mb-8"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-2xl">
              <Image
                src={product.image}
                alt={product.name}
                width={800}
                height={800}
                className="w-full h-full object-cover"
                priority
              />
              {product.badge && (
                <span className="absolute top-6 left-6 bg-primary text-white text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-lg shadow-lg">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-4">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`material-symbols-outlined ${
                        i < Math.floor(product.rating) 
                          ? 'text-yellow-500' 
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    >
                      star
                    </span>
                  ))}
                </div>
                <span className="text-slate-600 dark:text-slate-400">
                  {product.rating} out of 5
                </span>
              </div>

              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-5xl font-extrabold text-primary">
                  ${product.price}
                </span>
                <span className={`text-sm font-semibold ${
                  product.stock > 30 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {product.stock > 30 ? 'In Stock' : 'Low Stock'} ({product.stock} available)
                </span>
              </div>

              <div className="flex gap-4 mb-4">
                <button className="flex-1 bg-primary text-white py-4 px-8 rounded-xl font-bold text-lg hover:brightness-110 transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">shopping_cart</span>
                  Add to Cart
                </button>
                <button className="p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">favorite_border</span>
                </button>
              </div>
              
              <Link 
                href="/checkout/shipping"
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 px-8 rounded-xl font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">bolt</span>
                Buy Now
              </Link>

              <div className="mt-8 p-6 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Product Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Category</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{product.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Stock</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{product.stock} units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Rating</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{product.rating}/5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
                Related Products
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link 
                    key={relatedProduct.id} 
                    href={`/items/${relatedProduct.id}`}
                    className="group bg-white dark:bg-surface-dark/40 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-primary/10 transition-all hover:translate-y-[-4px]"
                  >
                    <div className="relative aspect-square overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        width={300}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1 line-clamp-1">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-primary font-bold text-lg">
                        ${relatedProduct.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
