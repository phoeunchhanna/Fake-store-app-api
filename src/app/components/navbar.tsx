"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
  { href: "/checkout", label: "Checkout" },
];

interface NavbarProps {
  onLinkClick?: () => void;
  isMobile?: boolean;
}

export default function Navbar({ onLinkClick, isMobile = false }: NavbarProps) {
  const pathname = usePathname();

  const handleLinkClick = () => {
    if (onLinkClick) {
      onLinkClick();
    }
  };

  return (
    <nav className={isMobile ? "mobile-menu open" : "nav-center"}>
      {navLinks.map((link) => {
        const isActive = pathname === link.href || 
          (link.href !== "/" && pathname?.startsWith(link.href));
        
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link ${isActive ? "active" : ""}`}
            onClick={handleLinkClick}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

