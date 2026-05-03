// VideoSection — embedded YouTube fitness videos side-by-side
import { useTranslation } from 'react-i18next';
import SectionWrapper from '../ui/SectionWrapper';

const videos = [
  {
    src: 'https://www.youtube.com/embed/vc1E5CfRfos?rel=0',
    title: 'Gym Workout Motivation',
  },
  {
    src: 'https://www.youtube.com/embed/IODxDxX7oi4?rel=0',
    title: 'Strength Training Session',
  },
];

const VideoSection = () => {
  const { t } = useTranslation();

  return (
    <SectionWrapper className="bg-gym-black" id="videos">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-overline mb-3">{t('video.overline')}</p>
          <h2 className="section-title text-white">{t('video.title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videos.map((video) => (
            <div
              key={video.src}
              className="aspect-video overflow-hidden border border-gym-border bg-gym-card"
            >
              <iframe
                src={video.src}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default VideoSection;
