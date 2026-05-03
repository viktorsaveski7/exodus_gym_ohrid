// ServicesSection — 4-card grid with icons, hover image reveal, and sliding accent
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Dumbbell, Activity, User, Users } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';

const services = [
  {
    key: 'weight',
    Icon: Dumbbell,
    bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    number: '01',
  },
  {
    key: 'cardio',
    Icon: Activity,
    bg: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80',
    number: '02',
  },
  {
    key: 'personal',
    Icon: User,
    bg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    number: '03',
  },
  {
    key: 'group',
    Icon: Users,
    bg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    number: '04',
  },
];

const ServicesSection = () => {
  const { t } = useTranslation();

  return (
    <SectionWrapper className="bg-gym-dark" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-overline mb-3">{t('services.overline')}</p>
          <h2 className="section-title text-white">{t('services.title')}</h2>
        </div>

        {/* Service cards — separated by 1px gym-border gap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gym-border">
          {services.map(({ key, Icon, bg, number }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden bg-gym-dark p-8 hover:bg-gym-card transition-colors duration-300 cursor-default"
            >
              {/* Background image revealed on hover */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ backgroundImage: `url('${bg}')` }}
              />

              {/* Faded number watermark */}
              <span className="absolute top-4 right-4 font-heading text-5xl font-bold text-white/5 select-none">
                {number}
              </span>

              {/* Icon */}
              <div className="relative text-gym-red mb-6 transition-transform duration-300 group-hover:-translate-y-1">
                <Icon size={32} strokeWidth={1.5} />
              </div>

              {/* Title + description */}
              <div className="relative">
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white mb-3 group-hover:text-gym-red transition-colors duration-300">
                  {t(`services.items.${key}.title`)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {t(`services.items.${key}.description`)}
                </p>
              </div>

              {/* Red bottom line that expands on hover */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gym-red transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ServicesSection;
