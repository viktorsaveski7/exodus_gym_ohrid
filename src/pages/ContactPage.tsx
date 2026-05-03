// ContactPage — dedicated contact page with hero, form, info, and map
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionWrapper from '../components/ui/SectionWrapper';

const ContactPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      {/* ── Page Hero ── */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-overline mb-3"
          >
            {t('contact.overline')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-5xl md:text-7xl font-bold uppercase text-white leading-none"
          >
            {t('contact.title')}
          </motion.h1>
        </div>
      </section>

      {/* ── Contact content ── */}
      <SectionWrapper className="bg-gym-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* ── Left: info + hours + map ── */}
            <div className="space-y-6">
              {[
                { Icon: MapPin, text: t('contact.address') },
                { Icon: Phone, text: t('contact.phone') },
                { Icon: Mail, text: t('contact.email') },
              ].map(({ Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-5 bg-gym-dark border border-gym-border"
                >
                  <Icon size={18} className="text-gym-red flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{text}</span>
                </motion.div>
              ))}

              {/* Working hours */}
              <div className="p-6 bg-gym-dark border border-gym-border border-l-2 border-l-gym-red">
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

              {/* Map */}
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

            {/* ── Right: contact form ── */}
            <div className="p-8 bg-gym-dark border border-gym-border">
              <h3 className="font-heading text-2xl font-bold uppercase text-white mb-8">
                Send Us a Message
              </h3>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                </div>

                <div>
                  <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    rows={6}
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
    </main>
  );
};

export default ContactPage;
