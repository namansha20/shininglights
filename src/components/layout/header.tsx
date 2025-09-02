"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { CustomLogo } from "../icons/custom-logo";

const navLinks = [
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#packages", label: "Packages" },
  { href: "/#booking", label: "Booking" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <CustomLogo className="h-10 w-auto" />
          <span className="font-bold font-headline text-lg">
            <span className="text-red-500">The</span>{' '}
            <span className="text-white">Shining</span>{' '}
            <span className="text-blue-500">Lights</span>
          </span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <ModeToggle />
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full py-6">
                <Link href="/" className="mb-8 flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                  <CustomLogo className="h-10 w-auto" />
                  <span className="font-bold font-headline text-lg">
                    <span className="text-red-500">The</span>{' '}
                    <span className="text-foreground">Shining</span>{' '}
                    <span className="text-blue-500">Lights</span>
                  </span>
                </Link>
                <nav className="flex flex-col items-start space-y-4 text-lg font-medium">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="transition-colors hover:text-primary"
                      onClick={() => setSheetOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
