import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = [section1Ref.current, section2Ref.current, section3Ref.current];
    sections.forEach((el) => {
      if (!el) return;
      const items = el.querySelectorAll('.animate-in');
      gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    });
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src="/images1/exmas%20gala%20competition/team.jpeg"
          alt="Majesty FC team"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          About Majesty FC
        </h1>
      </section>

      {/* History & Founders */}
      <section ref={section1Ref} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-in">
            <img
              src="/images1/exmas%20gala%20competition/first-11.jpeg"
              alt="Majesty FC players"
              className="w-full h-[400px] lg:h-[500px] object-cover"
            />
          </div>
          <div>
            <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">
              Our Beginnings
            </span>
            <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
              Founded in 2023
            </h2>
            <div className="animate-in space-y-4 font-sans text-white text-base md:text-lg leading-relaxed">
              <p>
                Majesty Football Club was born from a shared dream among passionate community members in Otaakrom. What started as informal kickabouts on dusty community pitches quickly evolved into something far greater — a structured football club with ambition, purpose, and heart.
              </p>
              <p>
                The founders, led by local football enthusiasts and community leaders, recognized the immense talent hidden within the youth of Atwima Mponua District. They saw football not just as a sport, but as a vehicle for change — a way to keep young people engaged, disciplined, and hopeful about their futures.
              </p>
              <p>
                In its first year, the club fielded a single team of 18 players. By 2024, Majesty FC had expanded to include a full First Team, a competitive Youth Team, and a thriving Academy program serving over 50 young athletes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section ref={section2Ref} className="bg-brand-gray section-padding">
        <div className="max-w-[1000px] mx-auto">
          <div className="animate-in mb-12">
            <span className="font-serif font-black text-brand-yellow text-8xl md:text-[120px] leading-[0.8] block mb-6">&ldquo;</span>
            <p className="font-serif italic text-black text-2xl md:text-[36px] leading-[1.3] mb-6">
              To become one of Ghana&apos;s leading grassroots football clubs, producing elite talent and inspiring community transformation through sport.
            </p>
            <span className="font-sans font-semibold text-sm uppercase text-brand-mediumgray tracking-wide">— Our Vision</span>
          </div>
          <div className="w-[100px] h-[2px] bg-brand-yellow mx-auto mb-12" />
          <div className="animate-in">
            <span className="font-serif font-black text-brand-yellow text-8xl md:text-[120px] leading-[0.8] block mb-6">&ldquo;</span>
            <p className="font-serif italic text-black text-2xl md:text-[36px] leading-[1.3] mb-6">
              To identify, train, and empower young footballers through quality coaching, discipline, education, and competitive opportunities.
            </p>
            <span className="font-sans font-semibold text-sm uppercase text-brand-mediumgray tracking-wide">— Our Mission</span>
          </div>
        </div>
      </section>

      {/* Community Roots */}
      <section ref={section3Ref} className="relative h-[60vh] overflow-hidden">
        <img
          src="/images1/Training%20section/Training%20section2.jpeg"
          alt="Majesty FC training session"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 h-full flex items-end p-6 md:p-[80px]">
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] max-w-[700px]">
            Proudly Representing Otaakrom
          </h2>
        </div>
      </section>

      {/* Core Values List */}
      <section className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] text-center mb-16">
            Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {['Discipline', 'Respect', 'Hard Work', 'Unity', 'Integrity', 'Excellence'].map((value, i) => (
              <div key={value} className="border border-[#333] p-8 hover:border-brand-yellow transition-colors duration-300 group">
                <span className="font-serif font-black text-brand-yellow text-4xl md:text-5xl block mb-4">0{i + 1}</span>
                <h3 className="font-serif font-bold text-white text-2xl md:text-3xl mb-3">{value}</h3>
                <p className="font-sans text-brand-mediumgray text-sm leading-relaxed">
                  {value === 'Discipline' && 'Structure, punctuality, and commitment in every aspect of club life.'}
                  {value === 'Respect' && 'For teammates, opponents, referees, and the communities we represent.'}
                  {value === 'Hard Work' && 'Success is earned through consistent effort and dedication.'}
                  {value === 'Unity' && 'We are stronger together. One club, one family, one vision.'}
                  {value === 'Integrity' && 'Honest competition, transparent dealings, and ethical conduct.'}
                  {value === 'Excellence' && 'Pursuing the highest standards on and off the pitch.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
