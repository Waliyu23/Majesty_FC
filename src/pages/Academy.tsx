import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ageGroups = [
  {
    age: 'U-10',
    phase: 'Foundation Phase',
    img: '/images1/Training%20section/Training%20section1.jpeg',
    desc: 'Focus on fun, ball mastery, and basic movement skills. Building a lifelong love for the game.',
  },
  {
    age: 'U-14',
    phase: 'Development Phase',
    img: '/images1/Training%20section/Training%20section2.jpeg',
    desc: 'Tactical understanding, position-specific skills, and competitive match experience.',
  },
  {
    age: 'U-16',
    phase: 'Performance Phase',
    img: '/images1/Training%20section/Training%20section1.jpeg',
    desc: 'High-intensity training, competitive league football, and preparation for senior football.',
  },
];

const requirements = [
  'Aged between 8 and 16 years',
  'Genuine passion and commitment to football',
  'Parental or guardian consent',
  'Regular school attendance and good academic standing',
  'Willingness to learn and work as part of a team',
];

export default function Academy() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    refs.current.forEach((el) => {
      if (!el) return;
      const items = el.querySelectorAll('.animate-in');
      gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    });
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img src="/images1/Training%20section/Training%20section2.jpeg" alt="Majesty FC training session" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          The Academy
        </h1>
      </section>

      {/* Philosophy */}
      <section ref={(el) => { refs.current[0] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
              More Than Football
            </h2>
          </div>
          <div className="space-y-4">
            <p className="animate-in font-sans text-white text-base md:text-lg leading-relaxed">
              At Majesty FC Academy, we believe that football is a powerful tool for holistic development. Our approach goes beyond technical skills and tactical knowledge — we cultivate character, discipline, and resilience in every young athlete who walks through our gates.
            </p>
            <p className="animate-in font-sans text-white text-base md:text-lg leading-relaxed">
              Every player in our Academy receives structured coaching, academic support, and life skills training. We partner with local schools to ensure our players excel both on the pitch and in the classroom.
            </p>
            <p className="animate-in font-sans text-white text-base md:text-lg leading-relaxed">
              Our coaching staff includes certified professionals with experience at various levels of Ghanaian football. They bring not just expertise, but genuine care for each player&apos;s growth as a person and as an athlete.
            </p>
          </div>
        </div>
      </section>

      {/* Age Groups */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Age Groups
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ageGroups.map((group, i) => (
              <div key={i} className="animate-in bg-white overflow-hidden group">
                <div className="overflow-hidden">
                  <img
                    src={group.img}
                    alt={group.phase}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="font-sans font-semibold text-sm uppercase text-brand-yellow tracking-wide block mb-2">{group.age}</span>
                  <h3 className="font-serif font-bold text-black text-2xl md:text-3xl mb-3">{group.phase}</h3>
                  <p className="font-sans text-brand-mediumgray text-sm leading-relaxed">{group.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment */}
      <section ref={(el) => { refs.current[2] = el; }} className="bg-brand-yellow py-[80px] md:py-[120px] px-6 md:px-[80px]">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-6">
            Join the Academy
          </h2>
          <ul className="animate-in space-y-3 mb-10 text-left inline-block">
            {requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-3 font-sans text-black text-base md:text-lg">
                <Check size={20} className="text-black mt-1 flex-shrink-0" />
                {req}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="animate-in inline-flex items-center gap-2 bg-black text-brand-yellow font-sans font-semibold text-sm uppercase tracking-[1px] px-10 py-4 hover:bg-white hover:text-black transition-all duration-300"
          >
            Apply for Trials
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
