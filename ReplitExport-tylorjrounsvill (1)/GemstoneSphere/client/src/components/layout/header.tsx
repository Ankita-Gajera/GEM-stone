import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Wallet, Menu, LogOut, User } from "lucide-react";
import { WalletModal } from "@/components/wallet/wallet-modal";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useWallet } from "@/hooks/use-wallet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { walletAddress, isConnected } = useWallet();
  const [showWalletModal, setShowWalletModal] = useState(false);

  const isActive = (path: string) => location === path;

  const navigation = [
    { name: "Marketplace", href: "/marketplace" },
    { name: "Verify Gemstone", href: "/verify" },
    { name: "My Vault", href: "/vault" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navigation.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={`${
            isActive(item.href)
              ? "text-primary"
              : "text-gray-500 hover:text-primary"
          } px-3 py-2 text-sm font-medium transition-colors ${
            mobile ? "block" : ""
          }`}
        >
          {item.name}
        </Link>
      ))}
    </>
  );

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">GV</span>
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900">GemVault</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <NavLinks />
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Wallet Connection */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowWalletModal(true)}
                className="hidden sm:flex items-center"
                disabled={!user}
              >
                <Wallet className="w-4 h-4 mr-2" />
                {isConnected
                  ? `${walletAddress?.slice(0, 6)}...${walletAddress?.slice(-4)}`
                  : "Connect Wallet"}
              </Button>

              {/* User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder-avatar.jpg" alt={user.username} />
                        <AvatarFallback>{user.username.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="flex items-center">
                        <User className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden sm:flex items-center space-x-2">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href="/register">Register</Link>
                  </Button>
                </div>
              )}

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="md:hidden">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col space-y-4 mt-8">
                    <NavLinks mobile />
                    {!user && (
                      <div className="flex flex-col space-y-2 pt-4 border-t">
                        <Button variant="ghost" asChild>
                          <Link href="/login">Login</Link>
                        </Button>
                        <Button asChild>
                          <Link href="/register">Register</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <WalletModal open={showWalletModal} onClose={() => setShowWalletModal(false)} />
    </>
  );
}
