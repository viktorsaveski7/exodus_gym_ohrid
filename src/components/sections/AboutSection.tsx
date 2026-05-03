// AboutSection — two-column layout with gym image, description, and key stats
import { useTranslation } from 'react-i18next';
import SectionWrapper from '../ui/SectionWrapper';

const AboutSection = () => {
  const { t } = useTranslation();

  const stats = [
    { value: t('about.members'), label: t('about.membersLabel') },
    { value: t('about.trainers'), label: t('about.trainersLabel') },
    { value: t('about.years'), label: t('about.yearsLabel') },
    { value: t('about.programs'), label: t('about.programsLabel') },
  ];

  return (
    <SectionWrapper className="bg-gym-black" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image with decorative borders */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&q=80"
                alt="Athletes training at Exodus Gym"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative offset border */}
            <div className="absolute -bottom-5 -right-5 w-full h-full border border-gym-red/25 -z-10 pointer-events-none" />
            {/* Small red accent block */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-gym-red/10 pointer-events-none" />
          </div>

          {/* Text content */}
          <div>
            <p className="section-overline mb-3">{t('about.overline')}</p>
            <h2 className="section-title text-white mb-6">{t('about.title')}</h2>

            <p className="text-gray-400 leading-relaxed mb-4 text-[15px]">
              {t('about.description')}
            </p>
            <p className="text-gray-400 leading-relaxed mb-10 text-[15px]">
              {t('about.description2')}
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="border-l-2 border-gym-red pl-4">
                  <span className="font-heading text-3xl font-bold text-white">
                    {stat.value}
                  </span>
                  <p className="text-gray-500 text-xs uppercase tracking-wide mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
