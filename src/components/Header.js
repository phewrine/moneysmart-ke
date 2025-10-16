'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, PiggyBank } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/blog?category=Money Tips', label: 'Money Tips', path: '/blog' },
    { href: '/blog?category=Loans & Credit', label: 'Loans & Credit', path: '/blog' },
    { href: '/blog?category=Investments', label: 'Investments', path: '/blog' },
    { href: '/tools/loan-calculator', label: 'Tools', path: '/tools' },
    { href: '/blog', label: 'Blog' },
    { href: '/about', label: 'About' },
  ];

  const isActive = (link) => {
    if (link.href === '/') {
      return pathname === '/';
    }
    if (link.path) {
      return pathname.startsWith(link.path);
    }
    return pathname === link.href || pathname.startsWith(link.href);
  };

  return (
    <header className="bg-white text-gray-900 sticky top-0 z-50 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-gray-900 hover:text-gray-800 transition">
            <PiggyBank size={32} />
            <span>MoneySmart KE</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`transition-colors font-medium ${
                    isActive(link)
                      ? 'text-yellow-300 font-bold border-b-2 border-yellow-300'
                      : 'text-gray-900 hover:text-yellow-300'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <ul className="md:hidden mt-4 space-y-3 pb-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block py-2 px-4 rounded-lg transition-colors ${
                    isActive(link)
                      ? 'bg-blue-700 text-white font-bold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}