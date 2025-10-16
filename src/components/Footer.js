import Link from 'next/link';
import { Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Quick Links */}
          <div>
            <h4 className="text-yellow-300 font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-yellow-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-yellow-300 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/tools/loan-calculator" className="hover:text-yellow-300 transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-yellow-300 font-bold mb-4 text-lg">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/blog?category=Money Tips" className="hover:text-yellow-300 transition-colors">
                  Money Tips
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Loans & Credit" className="hover:text-yellow-300 transition-colors">
                  Loans & Credit
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Investments" className="hover:text-yellow-300 transition-colors">
                  Investments
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-yellow-300 transition-colors">
                  Banking
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-yellow-300 font-bold mb-4 text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={24} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="text-yellow-300 font-bold mb-4 text-lg">About MoneySmart KE</h4>
            <p className="text-sm opacity-90 leading-relaxed">
              Making financial literacy simple and accessible for everyone in Kenya and beyond.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-sm opacity-80">
          <p>&copy; {currentYear} MoneySmart KE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}