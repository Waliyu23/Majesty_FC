import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: '/images/match-action-1.jpg', category: 'Matches', title: 'Match Action' },
  { src: '/images/training-golden-hour.jpg', category: 'Training', title: 'Golden Hour Training' },
  { src: '/images/trophy-celebration.jpg', category: 'Trophies', title: 'Trophy Celebration' },
  { src: '/images/community-match.jpg', category: 'Events', title: 'Community Match Day' },
  { src: '/images/gallery-huddle.jpg', category: 'Matches', title: 'Pre-Match Huddle' },
  { src: '/images/gallery-training-1.jpg', category: 'Training', title: 'Morning Stretching' },
  { src: '/images/academy-training.jpg', category: 'Training', title: 'Youth Academy' },
  { src: '/images/gallery-boots.jpg', category: 'Behind the Scenes', title: 'The Tools' },
  { src: '/images/match-action-2.jpg', category: 'Matches', title: 'Aerial Battle' },
  { src: '/images/gallery-female-player.jpg', category: 'Matches', title: 'Youth Match' },
  { src: '/images/match-action-3.jpg', category: 'Matches', title: 'Goal Celebration' },
  { src: '/images/founders-meeting.jpg', category: 'Behind the Scenes', title: 'Founders Meeting' },
];

const videos = [
  { thumb: '/images/hero-pitch-aerial.jpg', title: 'Season 2024 Highlights', duration: '5:24' },
  { thumb: '/images/training-golden-hour.jpg', title: 'Training Montage', duration: '3:12' },
];

const categories = ['All', 'Training', 'Matches', 'Trophies', 'Events', 'Behind the Scenes'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const items = el.querySelectorAll('.gallery-item');
    gsap.fromTo(items, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, [activeCategory]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src="/images/match-action-2.jpg" alt="Gallery hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          Gallery
        </h1>
      </section>

      {/* Photo Gallery */}
      <section className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-8">
            Photo Gallery
          </h2>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-4 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans font-medium text-sm uppercase tracking-wide pb-2 relative transition-colors duration-200 ${
                  activeCategory === cat ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-yellow" />
                )}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div ref={gridRef} className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredImages.map((img, i) => (
              <div
                key={i}
                className="gallery-item break-inside-avoid relative group overflow-hidden cursor-pointer"
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  style={{ height: i % 3 === 0 ? '300px' : i % 3 === 1 ? '400px' : '250px' }}
                />
                <div className="absolute inset-0 bg-brand-yellow/0 group-hover:bg-brand-yellow/10 transition-colors duration-300 flex items-center justify-center">
                  <span className="font-sans font-semibold text-sm uppercase text-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Highlights */}
      <section className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Video Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((video, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-4">
                  <img
                    src={video.thumb}
                    alt={video.title}
                    className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-brand-yellow flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play size={24} className="text-black ml-1" fill="black" />
                    </div>
                  </div>
                  <span className="absolute bottom-4 right-4 bg-black text-brand-yellow font-sans font-semibold text-xs px-2 py-1">
                    {video.duration}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-black text-xl md:text-2xl">{video.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 right-6 text-white hover:text-brand-yellow transition-colors">
            <X size={32} />
          </button>
          <img src={lightbox} alt="Gallery" className="max-w-full max-h-[90vh] object-contain" />
        </div>
      )}
    </div>
  );
}
