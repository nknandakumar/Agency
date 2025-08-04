import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Linkedin, Instagram, Dribbble, Code } from "lucide-react";

const navLinks = [
  { href: "/#", label: "Home" },
  { href: "/#work", label: "Portfolio" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#faq", label: "FAQs" },
  { href: "/#contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.instagram.com",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "https://dribbble.com",
    label: "Dribbble",
    icon: Dribbble,
  },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 py-12 sm:py-16">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-2">
                <Code className="h-8 w-8 text-accent" />
                <p className="font-headline text-xl font-semibold text-white">ConversionSites</p>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-gray-400">
                {navLinks.map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    className="transition hover:text-white"
                >
                    {link.label}
                </a>
                ))}
            </nav>
        </div>
        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} ConversionSites. All rights reserved.
          </p>
           <div className="flex items-center gap-4">
              <p className="text-sm text-gray-400">your@email.com | +91-XXXX-XXXXXX</p>
              <div className="flex gap-2">
                {socialLinks.map((link) => (
                    <Button key={link.label} variant="ghost" size="icon" asChild>
                    <a href={link.href} aria-label={link.label} target="_blank" rel="noopener noreferrer">
                        <link.icon className="h-5 w-5 text-gray-400 transition hover:text-white" />
                    </a>
                    </Button>
                ))}
              </div>
            </div>
        </div>
      </Container>
    </footer>
  );
}
