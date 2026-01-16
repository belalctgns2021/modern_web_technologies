import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const productsFilePath = path.join(process.cwd(), 'data', 'products.json');

function readProducts() {
  const fileContents = fs.readFileSync(productsFilePath, 'utf8');
  return JSON.parse(fileContents);
}

function writeProducts(data) {
  fs.writeFileSync(productsFilePath, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    const data = readProducts();
    return NextResponse.json({ success: true, products: data.products });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const authenticated = await isAuthenticated();
    
    if (!authenticated) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const newProduct = await request.json();
    const data = readProducts();
    
    const maxId = data.products.reduce((max, p) => Math.max(max, p.id), 0);
    const product = {
      id: maxId + 1,
      ...newProduct
    };
    
    data.products.push(product);
    writeProducts(data);
    
    return NextResponse.json({ success: true, product });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to add product' }, { status: 500 });
  }
}
