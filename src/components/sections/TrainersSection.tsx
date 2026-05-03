// TrainersSection — grid of trainer cards using the TrainerCard component
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import TrainerCard from '../ui/TrainerCard';

// Placeholder trainer data — replace with API data when backend is ready
const trainers = [
  {
    name: 'Stefan Petrov',
    role: 'Head Coach / Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=400&q=80',
  },
  {
    name: 'Ana Kovacevska',
    role: 'Cardio & Group Fitness',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
  },
  {
    name: 'Marko Dimitrov',
    role: 'Personal Trainer & Nutrition',
    image: 'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=400&q=80',
  },
  {
    name: 'Elena Stojanovic',
    role: 'Yoga & Wellness Coach',
    image: 'https://images.unsplash.com/photo-1609899537878-48b5e3652b9b?w=400&q=80',
  },
];

const TrainersSection = () => {
  const { t } = useTranslation();

  return (
    <SectionWrapper className="bg-gym-black" id="trainers">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-overline mb-3">{t('trainers.overline')}</p>
          <h2 className="section-title text-white">{t('trainers.title')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <TrainerCard
                name={trainer.name}
                role={trainer.role}
                image={trainer.image}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TrainersSection;
