
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Brain, Menu } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Daily Challenge', path: '/daily-challenge' },
    { name: 'Life Simulator', path: '/life-simulator' },
    { name: 'Skill Categories', path: '/skill-categories' },
    { name: 'Resources', path: '/resources' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link 
            to="/" 
            className="flex items-center gap-2 group hover:scale-105 transition-transform duration-300"
            aria-label="Go to Homepage"
          >
            <div className="p-2 bg-primary rounded-xl shadow-sm group-hover:bg-[#16A34A] transition-colors duration-300">
              <Brain className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-black text-foreground tracking-tight">mindwrap.fun</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-label={link.name}
                className={`px-4 py-2 rounded-xl font-bold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-foreground hover:text-primary hover:bg-primary/10 rounded-xl" aria-label="Open navigation menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background border-l border-border">
              <SheetTitle className="text-left mb-8 flex items-center gap-2 text-foreground">
                <div className="p-2 bg-primary rounded-xl">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-black">mindwrap.fun</span>
              </SheetTitle>
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-label={link.name}
                    className={`px-4 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                      isActive(link.path)
                        ? 'text-primary bg-primary/10 border border-primary/20'
                        : 'text-foreground/80 hover:text-primary hover:bg-muted'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default Header;
