import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const heroImages = [
  '/images/hero-1.jpeg',
  '/images/academy-tactical.jpg',
  '/images/hero-pitch-aerial.jpg',
];

function HeroCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 6000); // Change image every 6 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const img = imageRef.current;
    if (!img) return;

    gsap.to(img, {
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut',
    });
  }, [currentImageIndex]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden">
      <img
        ref={imageRef}
        src={heroImages[currentImageIndex]}
        alt="Hero background"
        className="absolute inset-0 w-full h-full object-cover opacity-0"
        onLoad={(e) => {
          gsap.to(e.currentTarget, {
            opacity: 1,
            duration: 1,
            ease: 'power2.inOut',
          });
        }}
      />
    </div>
  );
}

function StaggeredText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            wordRefs.current.forEach((el, i) => {
              if (el) {
                gsap.to(el, {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  delay: i * 0.05 + delay,
                  ease: 'power3.out',
                });
              }
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [delay]);

  const words = text.split(' ');

  return (
    <div ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          ref={(el) => { wordRefs.current[i] = el; }}
          className="inline-block overflow-hidden mr-[0.25em]"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          <span className="inline-block">{word}</span>
        </span>
      ))}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <HeroCarousel />
      <div className="absolute inset-0 bg-black/30 z-[1]" />

      <div className="relative z-10 text-center px-6">
        <h1 className="font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] mb-6">
          Majesty FC
        </h1>
        <StaggeredText
          text="Rising Talent. Community Pride. Future Champions."
          className="font-sans font-normal text-white text-base md:text-lg max-w-xl mx-auto mb-10"
        />
        <Link
          to="/contact"
          className="inline-block bg-black text-brand-yellow border border-brand-yellow font-sans font-semibold text-sm uppercase tracking-[1px] px-10 py-4 hover:bg-brand-yellow hover:text-black transition-all duration-300"
        >
          Join the Club
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="relative w-[1px] h-10 bg-brand-yellow/30">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-yellow animate-pulse-down" />
        </div>
        <span className="font-sans font-medium text-[10px] uppercase tracking-[2px] text-brand-yellow">
          Scroll
        </span>
      </div>
    </section>
  );
}

function AboutPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const img = el.querySelector('.about-img');
    const texts = el.querySelectorAll('.about-text');

    gsap.fromTo(img, { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    gsap.fromTo(texts, { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, []);

  return (
    <section ref={sectionRef} className="bg-black section-padding">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative about-img">
          <img
            src="/images/training-golden-hour.jpg"
            alt="Training at golden hour"
            className="w-full h-[500px] lg:h-[600px] object-cover"
          />
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-brand-yellow" />
        </div>
        <div className="lg:pl-8">
          <span className="about-text block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">
            About the Club
          </span>
          <h2 className="about-text font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
            Built from the Ground Up
          </h2>
          <p className="about-text font-sans text-white text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            Established in 2023 in Otaakrom, Atwima Mponua District, Majesty FC is committed to nurturing young talent, promoting discipline, and advancing competitive football at the grassroots level.
          </p>
          <Link
            to="/about"
            className="about-text inline-flex items-center gap-2 font-sans font-medium text-sm uppercase text-white hover:text-brand-yellow transition-colors duration-200 group"
          >
            Discover Our Story
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const coreValues = [
  { num: '01', name: 'Discipline', desc: 'Structure and commitment in every training session and match.' },
  { num: '02', name: 'Respect', desc: 'For teammates, opponents, officials, and the beautiful game.' },
  { num: '03', name: 'Hard Work', desc: 'Consistent effort and dedication to continuous improvement.' },
  { num: '04', name: 'Unity', desc: 'Together we achieve more than we ever could alone.' },
  { num: '05', name: 'Integrity', desc: 'Honest competition and ethical conduct on and off the pitch.' },
  { num: '06', name: 'Excellence', desc: 'Striving for the highest standards in everything we do.' },
];

function CoreValues() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const cards = el.querySelectorAll('.value-card');
    gsap.fromTo(cards, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, []);

  return (
    <section className="bg-brand-gray section-padding">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] text-center mb-16">
          What We Stand For
        </h2>
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {coreValues.map((value) => (
            <div
              key={value.num}
              className="value-card group p-8 border-b border-[#E0E0E0] hover:border-l-[3px] hover:border-l-brand-yellow transition-all duration-400"
            >
              <span className="font-serif font-black text-brand-yellow text-6xl md:text-[80px] leading-[1] tracking-[-2px] block mb-4 group-hover:scale-110 transition-transform duration-400 origin-left">
                {value.num}
              </span>
              <h3 className="font-serif italic text-black text-2xl md:text-[36px] leading-[1.2] mb-3">
                {value.name}
              </h3>
              <p className="font-sans text-brand-mediumgray text-sm md:text-base leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const playerCards = [
  { name: 'Kwame Asante', role: 'Captain', img: '/images/player-portrait-1.jpg' },
  { name: 'Yaw Mensah', role: 'Striker', img: '/images/player-portrait-2.jpg' },
  { name: 'Kofi Boateng', role: 'Midfielder', img: '/images/player-portrait-3.jpg' },
  { name: 'Emmanuel Osei', role: 'Defender', img: '/images/player-portrait-4.jpg' },
  { name: 'Daniel Owusu', role: 'Winger', img: '/images/player-portrait-5.jpg' },
];

function TeamPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const text = el.querySelector('.team-text');
    const cards = el.querySelectorAll('.player-card');

    gsap.fromTo(text, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    gsap.fromTo(cards, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, []);

  return (
    <section ref={sectionRef} className="bg-black section-padding overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4 team-text">
          <span className="block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">
            Meet the Squad
          </span>
          <h2 className="font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
            Talent & Leadership
          </h2>
          <p className="font-sans text-white text-base md:text-lg leading-relaxed mb-8">
            From our First Team warriors to our Youth Academy prospects and dedicated Coaching Staff — meet the people driving Majesty FC forward.
          </p>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 font-sans font-medium text-sm uppercase text-white hover:text-brand-yellow transition-colors duration-200 group"
          >
            View Full Roster
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {playerCards.map((player, i) => (
              <div
                key={i}
                className="player-card flex-shrink-0 w-[260px] md:w-[280px] snap-start group"
              >
                <div className="overflow-hidden mb-4">
                  <img
                    src={player.img}
                    alt={player.name}
                    className="w-full h-[320px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h4 className="font-sans font-semibold text-white text-base uppercase tracking-wide">
                  {player.name}
                </h4>
                <span className="font-sans text-brand-yellow text-xs uppercase tracking-[1px]">
                  {player.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const fixtures = [
  { comp: 'GPL 2024', home: 'Majesty FC', away: 'Unity Stars', date: 'Sat, 15 Jun', venue: 'Otaakrom Community Park' },
  { comp: 'GPL 2024', home: 'Rising Sun', away: 'Majesty FC', date: 'Sat, 22 Jun', venue: 'Kumasi Sports Stadium' },
  { comp: 'FA Cup', home: 'Majesty FC', away: 'Golden Eagles', date: 'Wed, 26 Jun', venue: 'Otaakrom Community Park' },
];

function FixturesPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const cards = el.querySelectorAll('.fixture-card');
    gsap.fromTo(cards, { rotateX: 15, y: 40, opacity: 0 }, { rotateX: 0, y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black section-padding"
      style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.02) 10px, rgba(255,255,255,0.02) 11px)' }}
    >
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] text-center mb-16">
          Next Matches
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fixtures.map((match, i) => (
            <div
              key={i}
              className="fixture-card bg-brand-darkgray p-6 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-[2px] bg-brand-yellow w-0 group-hover:w-full transition-all duration-500 ease-out" />
              <span className="inline-block bg-brand-yellow text-black font-sans font-semibold text-[11px] uppercase px-3 py-1 mb-6">
                {match.comp}
              </span>
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans font-bold text-white text-lg">{match.home}</span>
                <span className="font-serif italic text-brand-yellow text-2xl md:text-3xl mx-2">VS</span>
                <span className="font-sans font-bold text-white text-lg text-right">{match.away}</span>
              </div>
              <p className="font-sans text-brand-mediumgray text-sm">
                {match.date} — {match.venue}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/fixtures"
            className="inline-flex items-center gap-2 font-sans font-medium text-sm uppercase text-brand-yellow hover:text-white transition-colors duration-200 group"
          >
            View All Fixtures
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function AcademyPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const texts = el.querySelectorAll('.academy-text');
    gsap.fromTo(texts, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, []);

  return (
    <section ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/academy-training.jpg"
          alt="Academy training"
          className="w-full h-full object-cover"
          style={{ animation: 'kenburns 20s ease-in-out infinite alternate' }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
      `}</style>
      <div className="relative z-10 max-w-[600px]">
        <span className="academy-text block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">
          Youth Development
        </span>
        <h2 className="academy-text font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
          Building Champions from Age 8
        </h2>
        <p className="academy-text font-sans text-white text-base md:text-lg leading-relaxed mb-8">
          Our Academy identifies, trains, and empowers young footballers through quality coaching, discipline, and competitive opportunities. Open to boys and girls aged 8–16.
        </p>
        <Link
          to="/academy"
          className="academy-text inline-flex items-center gap-2 font-sans font-medium text-sm uppercase text-white hover:text-brand-yellow transition-colors duration-200 group"
        >
          Learn About the Academy
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    </section>
  );
}

const newsItems = [
  { img: '/images/news-transfer.jpg', category: 'Transfer', date: '12 June 2024', title: 'Majesty FC Signs Promising Young Striker from Local Academy', excerpt: 'The club has secured the signature of 17-year-old forward Daniel Owusu...' },
  { img: '/images/match-action-1.jpg', category: 'Match Report', date: '10 June 2024', title: 'Majesty FC Secures Dramatic 2-1 Victory Over Unity Stars', excerpt: 'A last-minute goal from captain Kwame Asante sealed the three points...' },
  { img: '/images/academy-tactical.jpg', category: 'Academy', date: '8 June 2024', title: 'Youth Academy Opens Registration for 2024/25 Season', excerpt: 'Registration is now open for aspiring footballers aged 8 to 16...' },
];

function NewsPreview() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const cards = el.querySelectorAll('.news-card');
    gsap.fromTo(cards, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
  }, []);

  return (
    <section className="bg-black section-padding">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px]">
            Club News
          </h2>
          <Link
            to="/news"
            className="hidden md:inline-flex items-center gap-2 font-sans font-medium text-sm uppercase text-brand-yellow hover:text-white transition-colors duration-200 group"
          >
            View All News
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item, i) => (
            <Link
              key={i}
              to="/news"
              className="news-card group block"
            >
              <div className="relative overflow-hidden mb-4">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-brand-yellow text-black font-sans font-semibold text-[11px] uppercase px-3 py-1">
                  {item.category}
                </span>
              </div>
              <span className="font-sans text-brand-mediumgray text-xs block mb-2">{item.date}</span>
              <h3 className="font-serif font-bold text-white text-xl md:text-2xl leading-tight mb-3 group-hover:text-brand-yellow transition-colors duration-300 line-clamp-2">
                {item.title}
              </h3>
              <p className="font-sans text-brand-mediumgray text-sm leading-relaxed line-clamp-3">
                {item.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SponsorshipCTA() {
  return (
    <section className="bg-brand-yellow py-[100px] md:py-[160px] px-6 md:px-[80px]">
      <div className="max-w-[600px] mx-auto text-center">
        <h2 className="font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
          Partner with Majesty FC
        </h2>
        <p className="font-sans text-black text-base md:text-lg leading-relaxed mb-10">
          Support grassroots football in Ghana. Build brand visibility. Shape the future of young athletes.
        </p>
        <Link
          to="/sponsorship"
          className="inline-block bg-white text-black font-sans font-semibold text-sm uppercase tracking-[1px] px-10 py-4 border-2 border-transparent hover:bg-transparent hover:border-black transition-all duration-300"
        >
          Become a Sponsor
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutPreview />
      <CoreValues />
      <TeamPreview />
      <FixturesPreview />
      <AcademyPreview />
      <NewsPreview />
      <SponsorshipCTA />
    </div>
  );
}
