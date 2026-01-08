
"use client"
import Link from "next/link";
import {
  Bell,
  Home,
  LineChart,
  Package,
  Package2,
  ShoppingCart,
  Users,
  Archive,
  Settings,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { UserNav } from "@/components/user-nav";
import Logo from "@/components/logo";
import { NavLink } from "@/components/nav-link";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Logo className="h-6 w-6" />
              <span className="font-headline text-lg">NEO GROSIR</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <NavLink href="/dashboard">
                <Home className="h-4 w-4" />
                Dashboard
              </NavLink>
              <NavLink href="/sales">
                <ShoppingCart className="h-4 w-4" />
                Penjualan
              </NavLink>
              <NavLink href="/purchases">
                <Package className="h-4 w-4" />
                Barang Masuk{" "}
              </NavLink>
              <NavLink href="/inventory">
                <Users className="h-4 w-4" />
                Kelola Barang
              </NavLink>
              <NavLink href="/stock">
                <Archive className="h-4 w-4" />
                Stok
              </NavLink>
              <NavLink href="/settings">
                <Settings className="h-4 w-4" />
                Pengaturan
              </NavLink>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Package2 className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col bg-sidebar text-sidebar-foreground border-none">
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="#"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                  <Logo className="h-6 w-6" />
                  <span className="sr-only">NEO GROSIR</span>
                </Link>
                <NavLink href="/dashboard" isMobile>
                  <Home className="h-5 w-5" />
                  Dashboard
                </NavLink>
                <NavLink href="/sales" isMobile>
                  <ShoppingCart className="h-5 w-5" />
                  Penjualan
                </NavLink>
                <NavLink href="/purchases" isMobile>
                  <Package className="h-5 w-5" />
                  Barang Masuk
                </NavLink>
                <NavLink href="/inventory" isMobile>
                  <Users className="h-5 w-5" />
                  Kelola Barang
                </NavLink>
                 <NavLink href="/stock" isMobile>
                  <Archive className="h-5 w-5" />
                  Stok
                </NavLink>
                <NavLink href="/settings" isMobile>
                  <Settings className="h-5 w-5" />
                  Pengaturan
                </NavLink>
              </nav>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add a search bar here if needed */}
          </div>
          <UserNav />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
