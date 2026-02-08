import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/study-material', label: 'Study Material' },
    { path: '/scholarships', label: 'Scholarships' },
    { path: '/talk-to-expert', label: 'Talk to Expert' },
    { path: '/about-us', label: 'About Us' },
  ];

  return (
    <footer className="bg-primary text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <span className="font-heading font-bold text-xl">Tiuni</span>
            </div>
            <p className="text-sm text-white/90 leading-relaxed">
              Empowering rural Indian students with free, quality education resources.
            </p>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-sm text-white/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contact</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Have questions? Reach out through our Talk to Expert page.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/20 text-center text-sm text-white/80">
          © 2026 Tiuni. All rights reserved. Built with care for Indian students.
        </div>
      </div>
    </footer>
  );
}