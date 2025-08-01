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

  const navLinks = [
    { href: '/marketplace', label: 'Marketplace & Pro' },
    { href: '/inventory', label: 'Inventory & Charts' },
    { href: '/certification', label: 'Certification' },
    { href: '/staking', label: 'Staking & Loans' },
    { href: '/metaverse', label: 'MetaVerse' },
    { href: '/jewelry-designer', label: 'Jewelry Designer' },
    { href: '/stores', label: 'Custom Stores' },
  ];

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
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className={`relative px-1 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer
                    ${isActive(link.href) 
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:content-['']" 
                      : "text-foreground/80 hover:text-primary"}`}>
                    {link.label}
                  </div>
                </Link>
              ))}
            </nav>
            
            {/* Connect Wallet Button */}
            <Button 
              variant="outline" 
              className="hidden md:flex items-center border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
              onClick={connect}
              disabled={isConnecting}
            >
              <Wallet className="mr-2 h-4 w-4" />
              {address ? address.substring(0, 6) + '...' + address.substring(address.length - 4) : 'Connect Wallet'}
            </Button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-foreground hover:text-primary transition-colors"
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
            <div className="md:hidden">
              <nav className="flex flex-col space-y-3 mt-6 pb-6">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <div 
                      className={`py-2 px-2 rounded-md transition-colors duration-200 cursor-pointer
                        ${isActive(link.href) 
                          ? "text-primary bg-primary/10 gold-border-left pl-3" 
                          : "text-foreground/80 hover:text-primary hover:bg-primary/5"}`}
                      onClick={closeMobileMenu}
                    >
                      {link.label}
                    </div>
                  </Link>
                ))}
                <div className="pt-2 mt-2 border-t border-primary/10">
                  <Button 
                    variant="default" 
                    className="w-full mt-2 bg-primary text-primary-foreground flex items-center justify-center"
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
