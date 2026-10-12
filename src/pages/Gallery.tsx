import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: '/images1/exmas%20gala%20competition/first-11.jpeg', category: 'Team', title: 'Majesty FC First Eleven' },
  { src: '/images1/exmas%20gala%20competition/team.jpeg', category: 'Team', title: 'Majesty FC Team' },
  { src: '/images1/Training%20section/Training%20section1.jpeg', category: 'Training', title: 'Training Session' },
  { src: '/images1/Training%20section/Training%20section2.jpeg', category: 'Training', title: 'Team Training' },
  { src: '/images1/players/HAKEEM%20MUSAH.jpeg', category: 'Players', title: 'Hakeem Musah' },
  { src: '/images1/players/SERGIO%20GODSWAY%20DESTINY.jpeg', category: 'Players', title: 'Sergio Godsway Destiny' },
  { src: '/images1/players/FRIMPONG%20DAVID.jpeg', category: 'Players', title: 'Frimpong David' },
  { src: '/images1/Heads/IBRAHIM%20SAMED.jpeg', category: 'Leadership', title: 'Ibrahim Samed, Head Coach' },
  { src: '/images1/Heads/RICHARD%20APPIAGYEI%20SARFO.jpeg', category: 'Leadership', title: 'Richard Appiagyei Sarfo, Manager' },
  { src: '/images1/Heads/ARAFAT%20ISSAH.jpeg', category: 'Leadership', title: 'Arafat Issah, Chief Executive Officer' },
];

const categories = ['All', 'Team', 'Training', 'Players', 'Leadership'];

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
        <img src="/images1/exmas%20gala%20competition/team.jpeg" alt="Majesty FC team" className="absolute inset-0 w-full h-full object-cover" />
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
            <div>
              <video controls preload="metadata" poster="/images1/exmas%20gala%20competition/team.jpeg" className="w-full aspect-video object-cover">
                <source src="/images1/exmas%20gala%20competition/WARM-UP.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
              <h3 className="font-serif font-bold text-black text-xl md:text-2xl mt-4">Majesty FC Warm-up</h3>
            </div>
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
          <img src={lightbox} alt="Majesty FC gallery photo" className="max-w-full max-h-[90vh] object-contain" />
        </div>
      )}
    </div>
  );
}
