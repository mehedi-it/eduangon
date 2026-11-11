'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { GraduationCap } from 'lucide-react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitialized } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.replace('/');
    }
  }, [isInitialized, isAuthenticated, router]);

  if (!isInitialized || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-xl bg-[#7C3AED] flex items-center justify-center shadow-sm mb-4 animate-pulse">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <p className="text-base font-medium text-[#0F172A]">Verifying EduAngon Session...</p>
        <p className="text-sm text-[#475569] mt-1 font-bangla">সেশন যাচাই করা হচ্ছে...</p>
      </div>
    );
  }

  return <>{children}</>;
}
