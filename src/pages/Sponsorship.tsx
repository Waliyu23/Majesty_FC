import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Eye, TrendingUp, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Users, title: 'Community Reach', desc: 'Connect with Otaakrom and the Atwima Mponua District — a vibrant, engaged community of over 50,000 people.' },
  { icon: Eye, title: 'Brand Visibility', desc: 'Logo placement on kits, banners, digital platforms, and matchday programs reaching thousands weekly.' },
  { icon: ArrowUpRight, title: 'Youth Impact', desc: 'Directly support the development of young athletes — your investment shapes future champions.' },
  { icon: TrendingUp, title: 'Growing Audience', desc: 'Be part of a rapidly growing grassroots club with expanding regional and national recognition.' },
];

const tiers = [
  {
    name: 'Bronze Partner',
    price: 'GH₵2,000',
    period: '/year',
    benefits: ['Logo on club website', 'Social media mentions (4x/year)', 'Matchday program acknowledgment', 'Invitation to club events'],
  },
  {
    name: 'Silver Partner',
    price: 'GH₵5,000',
    period: '/year',
    benefits: ['All Bronze benefits', 'Kit sleeve logo placement', 'Banner display at ground', 'Dedicated social media feature (12x/year)', 'Player meet-and-greet opportunity'],
    highlight: true,
  },
  {
    name: 'Gold Partner',
    price: 'GH₵10,000',
    period: '/year',
    benefits: ['All Silver benefits', 'Front-of-kit logo placement', 'Exclusive event access', 'VIP matchday hospitality', 'Youth Academy naming rights consideration', 'Annual impact report'],
  },
];

export default function Sponsorship() {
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
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src="/images/sponsor-collage.jpg" alt="Sponsorship" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          Partner With Us
        </h1>
      </section>

      {/* Why Majesty FC? */}
      <section ref={(el) => { refs.current[0] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Why Majesty FC?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="animate-in p-6 border border-[#333] hover:border-brand-yellow transition-colors duration-300 group">
                <benefit.icon size={40} className="text-brand-yellow mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-sans font-bold text-white text-lg uppercase tracking-wide mb-3">{benefit.title}</h3>
                <p className="font-sans text-brand-mediumgray text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Partnership Tiers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier, i) => (
              <div
                key={i}
                className={`animate-in p-8 ${tier.highlight ? 'bg-black text-white' : 'bg-white text-black'} border ${tier.highlight ? 'border-brand-yellow' : 'border-[#E0E0E0]'}`}
              >
                <h3 className="font-sans font-bold text-xl uppercase tracking-wide mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`font-serif font-black text-4xl md:text-5xl ${tier.highlight ? 'text-brand-yellow' : 'text-brand-yellow'}`}>{tier.price}</span>
                  <span className={`font-sans text-sm ${tier.highlight ? 'text-white/60' : 'text-brand-mediumgray'}`}>{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((b, j) => (
                    <li key={j} className={`flex items-start gap-2 font-sans text-sm ${tier.highlight ? 'text-white/80' : 'text-brand-mediumgray'}`}>
                      <span className="text-brand-yellow mt-0.5">&#10003;</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center font-sans font-semibold text-sm uppercase tracking-[1px] py-3 border-2 transition-all duration-300 ${
                    tier.highlight
                      ? 'border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-black'
                      : 'border-black text-black hover:bg-black hover:text-white'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section ref={(el) => { refs.current[2] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Current Partners
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-in aspect-[3/2] border border-[#333] flex items-center justify-center hover:border-brand-yellow transition-colors duration-300 group">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-brand-yellow/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-brand-yellow/20 transition-colors duration-300">
                    <span className="font-serif font-bold text-brand-yellow text-lg">{String.fromCharCode(64 + i)}</span>
                  </div>
                  <span className="font-sans text-xs uppercase text-brand-mediumgray tracking-wider">Partner {i}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
