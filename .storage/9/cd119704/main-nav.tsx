import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const navItems = [
  {
    name: 'Dashboard',
    path: '/dashboard',
  },
  {
    name: 'Templates',
    path: '/templates',
  },
  {
    name: 'Projects',
    path: '/projects',
  },
  {
    name: 'Analytics',
    path: '/analytics',
  },
];

interface MainNavProps {
  className?: string;
}

export function MainNav({ className }: MainNavProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className={cn('flex items-center space-x-4 lg:space-x-6', className)}>
      <Link to="/">
        <Logo />
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex space-x-4 lg:space-x-6">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              currentPath === item.path
                ? 'text-primary'
                : 'text-muted-foreground'
            )}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* Mobile Navigation */}
      <Sheet>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <div className="flex flex-col gap-6 py-6">
            <Link to="/">
              <Logo />
            </Link>
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary p-2',
                    currentPath === item.path
                      ? 'text-primary bg-muted rounded-md'
                      : 'text-muted-foreground'
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}