import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const newsArticles = [
  {
    img: '/images/news-transfer.jpg',
    category: 'Transfer',
    date: '12 June 2024',
    title: 'Majesty FC Signs Promising Young Striker from Local Academy',
    excerpt: 'The club has secured the signature of 17-year-old forward Daniel Owusu, widely regarded as one of the most exciting talents in the Atwima Mponua District. Owusu scored 28 goals in 22 appearances for Rising Stars Academy last season.',
    featured: true,
  },
  {
    img: '/images/match-action-1.jpg',
    category: 'Match Report',
    date: '10 June 2024',
    title: 'Majesty FC Secures Dramatic 2-1 Victory Over Unity Stars',
    excerpt: 'A last-minute goal from captain Kwame Asante sealed the three points in a tightly contested local derby at Otaakrom Community Park.',
    featured: false,
  },
  {
    img: '/images/academy-tactical.jpg',
    category: 'Academy',
    date: '8 June 2024',
    title: 'Youth Academy Opens Registration for 2024/25 Season',
    excerpt: 'Registration is now open for aspiring footballers aged 8 to 16. Trials will be held throughout July at the Otaakrom Community Park.',
    featured: false,
  },
  {
    img: '/images/trophy-celebration.jpg',
    category: 'Trophy',
    date: '5 June 2024',
    title: 'Majesty FC Wins Atwima Mponua District Cup',
    excerpt: 'The club lifted its first major trophy after defeating Golden Eagles 3-1 in a thrilling final watched by over 2,000 spectators.',
    featured: false,
  },
  {
    img: '/images/news-match-report.jpg',
    category: 'Match Report',
    date: '1 June 2024',
    title: 'Majesty FC Dominates Rising Sun in 3-0 Away Victory',
    excerpt: 'A commanding performance on the road saw Majesty FC climb to the top of the GPL table with a comfortable three-goal win.',
    featured: false,
  },
  {
    img: '/images/news-press.jpg',
    category: 'Announcement',
    date: '28 May 2024',
    title: 'Club Announces Partnership with Local Health Initiative',
    excerpt: 'Majesty FC partners with the Otaakrom Health Center to promote health awareness and provide free screenings for players and families.',
    featured: false,
  },
];

export default function News() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    refs.current.forEach((el) => {
      if (!el) return;
      const items = el.querySelectorAll('.animate-in');
      gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    });
  }, []);

  const featured = newsArticles[0];
  const others = newsArticles.slice(1);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img src="/images/news-press.jpg" alt="News" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          News & Updates
        </h1>
      </section>

      {/* Featured Article */}
      <section ref={(el) => { refs.current[0] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1000px] mx-auto">
          <div className="animate-in">
            <img src={featured.img} alt={featured.title} className="w-full aspect-video object-cover mb-6" />
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-brand-yellow text-black font-sans font-semibold text-xs uppercase px-3 py-1">{featured.category}</span>
              <span className="font-sans text-brand-mediumgray text-sm">{featured.date}</span>
            </div>
            <h2 className="font-serif font-bold text-black text-3xl md:text-5xl leading-tight mb-4">{featured.title}</h2>
            <p className="font-sans text-brand-mediumgray text-sm mb-6">By Club Media Team</p>
            <div className="font-sans text-black text-base md:text-lg leading-relaxed space-y-6">
              <p>{featured.excerpt}</p>
              <p>
                The signing represents a significant milestone for the club&apos;s youth development strategy. Owusu will initially join the Youth Team with the expectation of First Team promotion within the next 12 months.
              </p>
              <blockquote className="border-l-4 border-brand-yellow pl-6 py-2">
                <p className="font-serif italic text-brand-yellow text-xl md:text-2xl leading-relaxed">
                  &ldquo;Daniel is exactly the kind of talent we want to nurture. His work ethic matches his ability, and that is rare at his age.&rdquo;
                </p>
                <cite className="font-sans text-brand-mediumgray text-sm not-italic mt-2 block">— Coach James Addo, Head Coach</cite>
              </blockquote>
              <p>
                The transfer fee was undisclosed, but sources close to the club suggest it represents one of the highest fees paid for a youth player in the district&apos;s history.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Stories Grid */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Latest Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((article, i) => (
              <div key={i} className="animate-in group cursor-pointer">
                <div className="relative overflow-hidden mb-4">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-brand-yellow text-black font-sans font-semibold text-[11px] uppercase px-3 py-1">
                    {article.category}
                  </span>
                </div>
                <span className="font-sans text-brand-mediumgray text-xs block mb-2">{article.date}</span>
                <h3 className="font-serif font-bold text-white text-xl md:text-2xl leading-tight mb-3 group-hover:text-brand-yellow transition-colors duration-300 line-clamp-2">
                  {article.title}
                </h3>
                <p className="font-sans text-brand-mediumgray text-sm leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
