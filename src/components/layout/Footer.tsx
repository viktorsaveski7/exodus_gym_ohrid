// Footer — site footer with logo, quick links, contact info, and copyright
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Share2, Globe } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className="bg-gym-dark border-t border-gym-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand column */}
          <div>
            <Link to="/">
              <span className="font-heading text-2xl font-bold uppercase tracking-wider">
                <span className="text-gym-red">Exodus</span>
                <span className="text-white"> Gym</span>
              </span>
            </Link>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
            {/* Social links placeholder */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-500 hover:text-gym-red transition-colors duration-200"
              >
                <Share2 size={20} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-500 hover:text-gym-red transition-colors duration-200"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* Quick links column */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info column */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">
              {t('footer.contactInfo')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gym-red" />
                {t('contact.address')}
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone size={16} className="flex-shrink-0 text-gym-red" />
                {t('contact.phone')}
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Mail size={16} className="flex-shrink-0 text-gym-red" />
                {t('contact.email')}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gym-border">
          <p className="text-gray-600 text-sm text-center">
            {t('footer.rights', { year })}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
