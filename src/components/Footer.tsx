import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
  { label: 'Fixtures', path: '/fixtures' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'News', path: '/news' },
  { label: 'Academy', path: '/academy' },
  { label: 'Sponsorship', path: '/sponsorship' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 px-6 md:px-[80px]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Logo & Motto */}
          <div>
            <svg width="60" height="60" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
              <circle cx="24" cy="24" r="22" stroke="#FFED00" strokeWidth="2" />
              <path d="M24 8L28 20H40L30 28L34 40L24 32L14 40L18 28L8 20H20L24 8Z" fill="#FFED00" />
            </svg>
            <p className="font-sans text-sm text-brand-mediumgray">
              Rising Talent. Community Pride.
            </p>
            <p className="font-sans text-sm text-brand-mediumgray mt-1">
              Future Champions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider text-brand-yellow mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-sans text-sm text-white hover:text-brand-yellow transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider text-brand-yellow mb-6">
              Contact
            </h4>
            <div className="space-y-3 font-sans text-sm text-brand-mediumgray">
              <p>Otaakrom, Atwima Mponua District</p>
              <p>Ashanti Region, Ghana</p>
              <p className="mt-4">+233 24 000 0000</p>
              <p>info@majestyfc.com</p>
            </div>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider text-brand-yellow mb-6">
              Follow Us
            </h4>
            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-brand-yellow transition-colors duration-200">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-white hover:text-brand-yellow transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-white hover:text-brand-yellow transition-colors duration-200">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-white hover:text-brand-yellow transition-colors duration-200">
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#333] pt-8">
          <p className="font-sans text-xs text-brand-mediumgray text-center">
            &copy; 2024 Majesty Football Club. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
