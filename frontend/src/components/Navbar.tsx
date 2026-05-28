'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Ghost, LogOut, PlusCircle, LayoutDashboard, Search } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Ghost className="w-8 h-8 text-primary" />
          <span className="font-bold text-xl tracking-tight hidden sm:inline-block">
            The <span className="text-primary">Failure</span> Log
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/explore">
            <Button variant="ghost" size="sm" className="gap-2">
              <Search className="w-4 h-4" />
              Explore
            </Button>
          </Link>

          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/create">
                <Button variant="default" size="sm" className="gap-2">
                  <PlusCircle className="w-4 h-4" />
                  Log Failure
                </Button>
              </Link>
              <div className="h-8 w-px bg-border mx-2" />
              <Button variant="ghost" size="icon" onClick={logout} title="Logout">
                <LogOut className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link href="/register">
                <Button variant="default" size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
