
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/mockData';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex flex-col mb-4">
              <span className="text-2xl font-headline font-bold gold-gradient-text">{siteConfig.shortName}</span>
              <span className="text-xs text-on-surface-variant tracking-widest uppercase mt-0.5">Mandi in Newcastle</span>
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
              Authentic Arabian Mandi cuisine in the heart of Newcastle. Traditional flavors, modern dining.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-on-surface tracking-widest uppercase mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', to: '/privacy-policy' },
                { label: 'Terms & Conditions', to: '/terms-and-conditions' },
                { label: 'Contact Us', href: `mailto:${siteConfig.email}` },
              ].map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="text-on-surface-variant hover:text-primary text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-on-surface-variant hover:text-primary text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-on-surface tracking-widest uppercase mb-5">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-on-surface-variant text-sm">
                <span className="material-symbols-outlined text-primary text-base mt-0.5">location_on</span>
                <span>{siteConfig.addressLine1}<br />{siteConfig.addressLine2}</span>
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant text-sm">
                <span className="material-symbols-outlined text-primary text-base">mail</span>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">{siteConfig.email}</a>
              </li>
              <li className="flex items-center gap-2 text-on-surface-variant text-sm">
                <span className="material-symbols-outlined text-primary text-base">call</span>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-primary transition-colors">{siteConfig.phone}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-on-surface-variant text-xs">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-on-surface-variant text-xs">
            <a href={`https://${siteConfig.website}`} className="hover:text-primary transition-colors">
              {siteConfig.website}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
