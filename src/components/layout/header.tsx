"use client";

import { useState, useEffect } from "react";
import { Code, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#work", label: "Our Work" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "How We Work" },
  { href: "/#faq", label: "FAQs" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-white/10 bg-background/80 backdrop-blur-lg"
          : ""
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/#" className="flex items-center gap-2">
          <Code className="h-8 w-8 text-accent" />
          <span className="font-headline text-xl font-semibold text-white">
            ConversionSites
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button asChild>
            <a href="/#contact">Get a Website That Sells</a>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background">
              <div className="flex h-full flex-col p-4">
                <div className="mb-8 flex items-center justify-between">
                   <a href="/#" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                      <Code className="h-8 w-8 text-accent" />
                      <span className="font-headline text-xl font-semibold text-white">
                        ConversionSites
                      </span>
                    </a>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </SheetTrigger>
                </div>

                <nav className="flex flex-1 flex-col items-center justify-center gap-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-2xl font-medium text-gray-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                 <Button asChild size="lg" className="mt-8">
                    <a href="/#contact" onClick={() => setIsMenuOpen(false)}>Get a Website That Sells</a>
                 </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
