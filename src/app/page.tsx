'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/AuthProvider';

export default function Home() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleGetStarted = () => {
    if (user) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 text-green-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b border-green-200">
        <div className="text-2xl font-bold text-green-800">Eunoia</div>
        
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
          <Link href="/product" className="hover:text-green-600 transition-colors">Product</Link>
          <Link href="/api" className="hover:text-green-600 transition-colors">API</Link>
          <Link href="/company" className="hover:text-green-600 transition-colors">Company</Link>
        </div>
        
        {user ? (
          <Button 
            onClick={handleLogout}
            variant="outline" 
            className="bg-transparent border-green-700 text-green-700 hover:bg-green-700 hover:text-white"
          >
            Login
          </Button>
        ) : (
          <Link href="/login">
            <Button 
              variant="outline" 
              className="bg-transparent border-green-700 text-green-700 hover:bg-green-700 hover:text-white"
            >
              Login
            </Button>
          </Link>
        )}
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl leading-tight">
          Youth Mental Wellness
          <span className="block text-green-700">Research System</span>
        </h1>
        
        <div className="my-8">
          <span className="text-xl md:text-2xl text-green-700">with</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-green-700">
          AI-Powered Support System
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 mt-12">
          <Button 
            size="lg" 
            className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 text-lg"
            onClick={handleGetStarted}
          >
            {user ? 'Go to Dashboard' : 'Get Started'}
          </Button>
        </div>

        {user && (
          <p className="mt-6 text-green-700">
            Welcome back, {user.name}! You are already logged in.
          </p>
        )}
      </main>
    </div>
  );
}