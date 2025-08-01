import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Gem, Wallet, Menu, X } from 'lucide-react';
import { useWallet } from '@/hooks/use-wallet';

function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { address, isConnecting, connect } = useWallet();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navGroups = [
    {
      title: 'Trading & Markets',
      links: [
        { href: '/marketplace', label: 'Marketplace' },
        { href: '/charts', label: 'Analytics & Pricing' },
        { href: '/staking-loans', label: 'Staking & Loans' }
      ]
    },
    {
      title: 'Tools & Services',
      links: [
        { href: '/inventory', label: 'Inventory Manager' },
        { href: '/certification', label: 'Certification' }
      ]
    },
    {
      title: 'Learning',
      links: [
        { href: '/courses', label: 'Academy' }
      ]
    }
  ];

  // Flatten for mobile menu
  const mobileNavLinks = navGroups.flatMap(group => group.links).concat([
    { href: '/auth', label: 'Sign In' }
  ]);

  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <header className="sticky top-0 z-50 glass-effect backdrop-blur-md">
      <div className="border-b border-primary/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="mr-3 text-primary">
                <Gem className="h-7 w-7 drop-shadow-sm" />
              </div>
              <div className="text-xl font-heading font-bold tracking-tight cursor-pointer" onClick={() => window.location.href = '/'}>
                Classified <span className="text-gradient-gold">Rare</span>{" "}
                <span className="text-accent">GemVerse</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navGroups.map((group) => (
                <div key={group.title} className="relative group">
                  <div className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors cursor-pointer py-2 px-3 rounded-md hover:bg-primary/5">
                    {group.title}
                  </div>
                  <div className="absolute top-full left-0 mt-1 w-48 bg-background/95 backdrop-blur-md border border-primary/20 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-2">
                      {group.links.map((link) => (
                        <Link 
                          key={link.href} 
                          href={link.href}
                          className={`block px-4 py-2 text-sm transition-colors cursor-pointer
                            ${isActive(link.href) 
                              ? "text-primary bg-primary/10 border-l-2 border-primary" 
                              : "text-foreground/80 hover:text-primary hover:bg-primary/5"}`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              <Link 
                href="/settings"
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer rounded-md
                  ${isActive('/settings') 
                    ? "text-primary bg-primary/10" 
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5"}`}
              >
                Settings
              </Link>
              <Link 
                href="/auth"
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer rounded-md
                  ${isActive('/auth') 
                    ? "text-primary bg-primary/10" 
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5"}`}
              >
                Sign In
              </Link>
            </nav>
            
            {/* Connect Wallet Button */}
            <Button 
              variant="outline" 
              className="hidden lg:flex items-center border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
              onClick={connect}
              disabled={isConnecting}
            >
              <Wallet className="mr-2 h-4 w-4" />
              {address ? address.substring(0, 6) + '...' + address.substring(address.length - 4) : 'Connect Wallet'}
            </Button>
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-foreground hover:text-primary transition-colors"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden">
              <nav className="mt-6 pb-6">
                {navGroups.map((group) => (
                  <div key={group.title} className="mb-4">
                    <div className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-2 px-2">
                      {group.title}
                    </div>
                    <div className="space-y-1">
                      {group.links.map((link) => (
                        <Link key={link.href} href={link.href}>
                          <div 
                            className={`py-2 px-4 rounded-md transition-colors duration-200 cursor-pointer
                              ${isActive(link.href) 
                                ? "text-primary bg-primary/10 border-l-2 border-primary" 
                                : "text-foreground/80 hover:text-primary hover:bg-primary/5"}`}
                            onClick={closeMobileMenu}
                          >
                            {link.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="pt-4 mt-4 border-t border-primary/10">
                  <Link href="/auth">
                    <div 
                      className={`py-2 px-4 mb-3 rounded-md transition-colors duration-200 cursor-pointer
                        ${isActive('/auth') 
                          ? "text-primary bg-primary/10 border-l-2 border-primary" 
                          : "text-foreground/80 hover:text-primary hover:bg-primary/5"}`}
                      onClick={closeMobileMenu}
                    >
                      Sign In
                    </div>
                  </Link>
                  <Button 
                    variant="default" 
                    className="w-full bg-primary text-primary-foreground flex items-center justify-center"
                    onClick={() => {
                      connect();
                      closeMobileMenu();
                    }}
                    disabled={isConnecting}
                  >
                    <Wallet className="mr-2 h-4 w-4" />
                    {address ? address.substring(0, 6) + '...' + address.substring(address.length - 4) : 'Connect Wallet'}
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
