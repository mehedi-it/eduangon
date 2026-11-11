import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import EditionRouteGuard from '@/components/layout/EditionRouteGuard';
import AuthGuard from '@/components/layout/AuthGuard';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
        <Sidebar />
        <div className="pl-0 lg:pl-64 flex-1 flex flex-col min-h-screen transition-all duration-200">
          <Header />
          <main className="flex-1 bg-[#F8FAFC] px-4 sm:px-6 lg:px-8 py-6 max-w-[100vw] overflow-x-hidden">
            <EditionRouteGuard>
              <div className="flex flex-col w-full gap-6 pb-8">
                {children}
              </div>
            </EditionRouteGuard>
          </main>
          <footer className="bg-white border-t border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[#475569]">
              <p className="text-center sm:text-left">
                Powered by{' '}
                <a
                  href="https://mehediit.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7C3AED] font-semibold hover:underline"
                >
                  Mehedi IT Solution (mehediit.com)
                </a>{' '}
                | Hotline:{' '}
                <a href="tel:01788326333" className="text-[#0F172A] font-semibold hover:text-[#7C3AED]">
                  01788326333
                </a>
              </p>
              <span className="text-xs text-[#64748B]">© 2026 EduAngon (এডুঅঙ্গন)</span>
            </div>
          </footer>
        </div>
      </div>
    </AuthGuard>
  );
}
