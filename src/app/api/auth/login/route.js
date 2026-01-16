import { NextResponse } from 'next/server';
import { login } from '@/lib/auth';

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    
    const result = await login(email, password);
    
    if (result.success) {
      return NextResponse.json({ 
        success: true, 
        user: result.user 
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        error: result.error 
      }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: 'Server error' 
    }, { status: 500 });
  }
}
