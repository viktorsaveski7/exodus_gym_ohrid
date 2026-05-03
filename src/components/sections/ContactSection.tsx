// ContactSection — contact info cards, working hours, map placeholder, and form
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';

const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <SectionWrapper className="bg-gym-dark" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-overline mb-3">{t('contact.overline')}</p>
          <h2 className="section-title text-white">{t('contact.title')}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ── Left column: info + map ── */}
          <div className="space-y-6">
            {/* Contact detail cards */}
            {[
              { Icon: MapPin, text: t('contact.address') },
              { Icon: Phone, text: t('contact.phone') },
              { Icon: Mail, text: t('contact.email') },
            ].map(({ Icon, text }, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 bg-gym-card border border-gym-border"
              >
                <Icon size={18} className="text-gym-red flex-shrink-0" />
                <span className="text-gray-300 text-sm">{text}</span>
              </div>
            ))}

            {/* Working hours */}
            <div className="p-6 bg-gym-card border border-gym-border border-l-2 border-l-gym-red">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={16} className="text-gym-red" />
                <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
                  {t('contact.hoursTitle')}
                </h3>
              </div>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>{t('contact.hoursWeekdays')}</li>
                <li>{t('contact.hoursSaturday')}</li>
                <li>{t('contact.hoursSunday')}</li>
              </ul>
            </div>

            {/* Map embed (dark-filtered Google Maps) */}
            <div className="aspect-video overflow-hidden border border-gym-border">
              <iframe
                src="https://maps.google.com/maps?q=Ohrid,+North+Macedonia&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                title="Exodus Gym Location — Ohrid"
              />
            </div>
          </div>

          {/* ── Right column: contact form ── */}
          <div className="p-8 bg-gym-card border border-gym-border">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div>
                <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2">
                  {t('contact.form.name')}
                </label>
                <input
                  type="text"
                  placeholder={t('contact.form.namePlaceholder')}
                  autoComplete="name"
                  className="form-input"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2">
                  {t('contact.form.email')}
                </label>
                <input
                  type="email"
                  placeholder={t('contact.form.emailPlaceholder')}
                  autoComplete="email"
                  className="form-input"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2">
                  {t('contact.form.phone')}
                </label>
                <input
                  type="tel"
                  placeholder={t('contact.form.phonePlaceholder')}
                  autoComplete="tel"
                  className="form-input"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  rows={5}
                  placeholder={t('contact.form.messagePlaceholder')}
                  className="form-input resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                {t('contact.form.send')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
