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
            <img src="/images1/team%20logo/logo.jpeg" alt="Majesty FC crest" className="w-[60px] h-[60px] object-contain mb-4" />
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
              <p className="mt-4"><a href="https://wa.me/233243593827" className="hover:text-brand-yellow">024 359 3827 (WhatsApp)</a></p>
              <p><a href="tel:0549050612" className="hover:text-brand-yellow">054 905 0612</a></p>
              <p><a href="tel:0541113037" className="hover:text-brand-yellow">054 111 3037</a></p>
              <p><a href="mailto:abrantepalazio@gmail.com" className="hover:text-brand-yellow">abrantepalazio@gmail.com</a></p>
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
              <a
                href="https://vm.tiktok.com/ZMA8C22nT/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-white hover:text-brand-yellow transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.01 1.7 4.1 1.06 1.09 2.54 1.63 4.09 1.72v4.05c-1.44-.05-2.9-.4-4.18-1.1-.55-.29-1.06-.65-1.56-1.02-.01 3.34.01 6.68-.02 10.02-.09 1.39-.55 2.77-1.37 3.9-1.31 1.9-3.59 3.14-5.91 3.18-1.42.08-2.84-.31-4.04-1.08-1.99-1.27-3.34-3.58-3.38-5.97-.02-.5-.03-.99.01-1.48.21-2.24 1.32-4.36 3.13-5.7 2.05-1.55 4.92-1.95 7.32-1.01.02 1.49-.04 2.99-.04 4.48-1.14-.37-2.48-.27-3.47.43-.72.48-1.27 1.25-1.44 2.11-.14.35-.1.73-.09 1.1.27 1.84 2.03 3.38 3.94 3.21 1.27-.01 2.48-.76 3.14-1.84.21-.37.45-.75.46-1.19.11-2.18.07-4.37.08-6.55.01-4.25-.01-8.5.02-12.75Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#333] pt-8">
          <p className="font-sans text-xs text-brand-mediumgray text-center">
            &copy; {new Date().getFullYear()} Majesty Football Club. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
