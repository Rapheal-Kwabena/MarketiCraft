import { MainNav } from '@/components/layout/main-nav';
import { UserNav } from '@/components/layout/user-nav';
import { ModeToggle } from '@/components/mode-toggle';
import { buttonVariants } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { mockUser } from '@/lib/constants';

export function SiteHeader() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const user = mockUser; // This would normally come from auth context

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between py-4">
        <MainNav />
        
        <div className="flex items-center gap-4">
          <ModeToggle />
          
          {isLandingPage ? (
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/login"
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                Log in
              </Link>
              <Link
                to="/register"
                className={buttonVariants({ size: 'sm' })}
              >
                Try for free
              </Link>
            </div>
          ) : (
            <UserNav user={user} />
          )}
        </div>
      </div>
    </header>
  );
}