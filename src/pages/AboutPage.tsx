// AboutPage — detailed about page with hero, story, mission/vision, and why-choose-us
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionWrapper from '../components/ui/SectionWrapper';

const AboutPage = () => {
  const { t } = useTranslation();

  const whyReasons = [
    t('aboutPage.why.item1'),
    t('aboutPage.why.item2'),
    t('aboutPage.why.item3'),
    t('aboutPage.why.item4'),
    t('aboutPage.why.item5'),
    t('aboutPage.why.item6'),
  ];

  return (
    <main>
      {/* ── Page Hero ── */}
      <section className="relative min-h-[65vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80')`,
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
            {t('aboutPage.hero.overline')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-5xl md:text-7xl font-bold uppercase text-white leading-none"
          >
            {t('aboutPage.hero.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-5 text-gray-300 text-lg max-w-xl leading-relaxed"
          >
            {t('aboutPage.hero.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* ── Our Story ── */}
      <SectionWrapper className="bg-gym-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title text-white mb-6">
                {t('aboutPage.story.title')}
              </h2>
              <p className="text-gray-400 leading-relaxed text-[15px]">
                {t('aboutPage.story.description')}
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&q=80"
                alt="Exodus Gym interior"
                className="w-full aspect-video object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gym-red/20 -z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Mission & Vision ── */}
      <SectionWrapper className="bg-gym-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: t('aboutPage.mission.title'),
                desc: t('aboutPage.mission.description'),
              },
              {
                title: t('aboutPage.vision.title'),
                desc: t('aboutPage.vision.description'),
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-10 bg-gym-card border border-gym-border border-l-4 border-l-gym-red"
              >
                <h3 className="font-heading text-2xl font-bold uppercase text-white mb-5">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-[15px]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Why Choose Us ── */}
      <SectionWrapper className="bg-gym-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-overline mb-3">Our Promise</p>
              <h2 className="section-title text-white mb-10">
                {t('aboutPage.why.title')}
              </h2>
              <ul className="space-y-4">
                {whyReasons.map((reason, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 text-gray-300 text-[15px]"
                  >
                    <CheckCircle size={16} className="text-gym-red flex-shrink-0" />
                    {reason}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=900&q=80"
                alt="Athletes at Exodus Gym"
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
};

export default AboutPage;
