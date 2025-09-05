// src/app/(auth)/login/layout.tsx
'use client'; // Only if you need client-side features

import { ReactNode } from 'react';

interface LoginLayoutProps {
  children: ReactNode;
}

export default function LoginLayout({ children }: LoginLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      {children}
    </div>
  );
}