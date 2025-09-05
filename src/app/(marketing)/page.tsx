// src/app/(marketing)/page.tsx
import { Shield, Heart, Brain, Users, Lock, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/button';
import FeatureCard from '../../components/FeatureCard';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b border-blue-600">
        <div className="text-2xl font-bold">CHRS</div>
        
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="hover:text-blue-300 transition-colors">Home</Link>
          <Link href="/product" className="hover:text-blue-300 transition-colors">Product</Link>
          <Link href="/api" className="hover:text-blue-300 transition-colors">API</Link>
          <Link href="/company" className="hover:text-blue-300 transition-colors">Company</Link>
        </div>
        
        <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-900">
          Logout
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl leading-tight">
          Comprehensive Health
          <span className="block text-blue-300">Research System</span>
        </h1>
        
        <div className="my-8">
          <span className="text-xl md:text-2xl">with</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-blue-300">
          AI-Powered Drug Discovery
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 mt-12">
          <Button size="lg" className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 text-lg">
            Train Model
          </Button>
          <Button size="lg" className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 text-lg">
            Generate Molecules
          </Button>
        </div>
      </main>
    </div>
  );
}