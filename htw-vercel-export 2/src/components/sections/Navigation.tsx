import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "How We Work", href: "#how-we-work" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border shadow-sm py-4"
          : "bg-transparent py-7"
      }`}
    >
      <div className="container mx-auto px-1 md:px-2 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/HT.png"
            alt="Health to Wealth Logo"
            className="h-[72px] w-[72px] object-contain flex-shrink-0 -my-1"
          />
          <span
            className="text-3xl md:text-4xl text-foreground leading-none translate-y-0.5"
            style={{ fontFamily: "'French Script MT', 'Great Vibes', cursive" }}
          >
            Health to Wealth
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button asChild variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-7 py-2.5 text-base h-auto">
            <a href="https://forms.gle/LgvVWsTZXFTzwuCf6" target="_blank" rel="noopener noreferrer">
              Consult Now
            </a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-lg font-medium text-foreground py-2 border-b border-border/50"
            >
              {link.name}
            </a>
          ))}
          <Button asChild variant="default" className="w-full mt-4 bg-primary text-primary-foreground rounded-full">
            <a href="https://forms.gle/LgvVWsTZXFTzwuCf6" target="_blank" rel="noopener noreferrer">
              Consult Now
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}
