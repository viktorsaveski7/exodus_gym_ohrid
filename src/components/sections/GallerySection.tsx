// GallerySection — responsive CSS grid with varied spans, grayscale hover effect
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80',
    alt: 'Gym floor overview',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80',
    alt: 'Weight training area',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1584735174914-5a3e3a9dde0a?w=600&q=80',
    alt: 'Athlete lifting weights',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80',
    alt: 'Cardio equipment',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&q=80',
    alt: 'Group fitness class',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=900&q=80',
    alt: 'Personal training session',
    span: 'col-span-2',
  },
];

const GallerySection = () => {
  const { t } = useTranslation();

  return (
    <SectionWrapper className="bg-gym-dark" id="gallery">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-overline mb-3">{t('gallery.overline')}</p>
          <h2 className="section-title text-white">{t('gallery.title')}</h2>
        </div>

        {/* Gallery grid — 4 columns, auto rows of 200px on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 auto-rows-[200px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={`overflow-hidden group cursor-zoom-in ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default GallerySection;
