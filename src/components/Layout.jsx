import { BottomNav } from './BottomNav';
export const Layout = ({ children, showNav = true }) => (
  <div className="min-h-screen bg-background text-white pb-24">
    <main className="max-w-md mx-auto px-6 pt-8">{children}</main>
    {showNav && <BottomNav />}
  </div>
);
