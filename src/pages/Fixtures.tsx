import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const upcomingFixtures = [
  { date: 'SAT 15 JUN', time: '15:00 GMT', home: 'Majesty FC', away: 'Unity Stars', venue: 'Otaakrom Community Park', comp: 'GPL' },
  { date: 'SAT 22 JUN', time: '15:00 GMT', home: 'Rising Sun', away: 'Majesty FC', venue: 'Kumasi Sports Stadium', comp: 'GPL' },
  { date: 'WED 26 JUN', time: '18:00 GMT', home: 'Majesty FC', away: 'Golden Eagles', venue: 'Otaakrom Community Park', comp: 'FA Cup' },
  { date: 'SAT 29 JUN', time: '15:00 GMT', home: 'Majesty FC', away: 'Thunder FC', venue: 'Otaakrom Community Park', comp: 'GPL' },
  { date: 'SAT 06 JUL', time: '15:00 GMT', home: 'Northern Lions', away: 'Majesty FC', venue: 'Tamale Stadium', comp: 'GPL' },
];

const results = [
  { date: 'SAT 08 JUN', home: 'Majesty FC', away: 'Unity Stars', homeScore: '2', awayScore: '1', venue: 'Otaakrom Community Park', comp: 'GPL' },
  { date: 'SAT 01 JUN', home: 'Rising Sun', away: 'Majesty FC', homeScore: '0', awayScore: '3', venue: 'Kumasi Sports Stadium', comp: 'GPL' },
  { date: 'WED 29 MAY', home: 'Majesty FC', away: 'Golden Eagles', homeScore: '1', awayScore: '1', venue: 'Otaakrom Community Park', comp: 'FA Cup' },
  { date: 'SAT 25 MAY', home: 'Thunder FC', away: 'Majesty FC', homeScore: '2', awayScore: '0', venue: 'Accra Sports Stadium', comp: 'GPL' },
];

const standings = [
  { pos: 1, team: 'Majesty FC', p: 18, w: 14, d: 2, l: 2, gf: 38, ga: 12, gd: 26, pts: 44 },
  { pos: 2, team: 'Unity Stars', p: 18, w: 12, d: 3, l: 3, gf: 31, ga: 15, gd: 16, pts: 39 },
  { pos: 3, team: 'Rising Sun', p: 18, w: 10, d: 4, l: 4, gf: 28, ga: 18, gd: 10, pts: 34 },
  { pos: 4, team: 'Thunder FC', p: 18, w: 9, d: 3, l: 6, gf: 25, ga: 22, gd: 3, pts: 30 },
  { pos: 5, team: 'Golden Eagles', p: 18, w: 7, d: 5, l: 6, gf: 22, ga: 20, gd: 2, pts: 26 },
  { pos: 6, team: 'Northern Lions', p: 18, w: 6, d: 4, l: 8, gf: 19, ga: 26, gd: -7, pts: 22 },
];

export default function Fixtures() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    refs.current.forEach((el) => {
      if (!el) return;
      const items = el.querySelectorAll('.animate-in');
      gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    });
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img src="/images/hero-pitch-aerial.jpg" alt="Pitch" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          Fixtures & Results
        </h1>
      </section>

      {/* Upcoming Fixtures */}
      <section ref={(el) => { refs.current[0] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Upcoming Fixtures
          </h2>
          <div className="space-y-0">
            {upcomingFixtures.map((match, i) => (
              <div key={i} className="animate-in group flex flex-col md:flex-row md:items-center py-6 border-b border-[#333] hover:bg-brand-darkgray hover:border-l-[3px] hover:border-l-brand-yellow transition-all duration-300 px-4 -mx-4">
                <div className="flex items-center gap-4 md:w-[200px] mb-2 md:mb-0">
                  <span className="font-sans font-semibold text-sm uppercase text-brand-yellow">{match.date}</span>
                  <span className="font-sans text-sm text-white">{match.time}</span>
                </div>
                <div className="flex-1 flex items-center justify-between gap-4">
                  <span className="font-sans font-bold text-lg text-white text-right flex-1">{match.home}</span>
                  <span className="font-serif italic text-brand-yellow text-xl md:text-2xl px-2">VS</span>
                  <span className="font-sans font-bold text-lg text-white flex-1">{match.away}</span>
                </div>
                <div className="md:w-[280px] flex items-center justify-end gap-4 mt-2 md:mt-0">
                  <span className="font-sans text-sm text-brand-mediumgray">{match.venue}</span>
                  <span className="bg-brand-yellow text-black font-sans font-semibold text-xs uppercase px-2 py-1">{match.comp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Results
          </h2>
          <div className="space-y-0">
            {results.map((match, i) => (
              <div key={i} className="animate-in group flex flex-col md:flex-row md:items-center py-6 border-b border-[#E0E0E0] hover:bg-white hover:border-l-[3px] hover:border-l-brand-yellow transition-all duration-300 px-4 -mx-4">
                <div className="flex items-center gap-4 md:w-[200px] mb-2 md:mb-0">
                  <span className="font-sans font-semibold text-sm uppercase text-brand-yellow">{match.date}</span>
                </div>
                <div className="flex-1 flex items-center justify-between gap-4">
                  <span className="font-sans font-bold text-lg text-black text-right flex-1">{match.home}</span>
                  <div className="flex items-center gap-2 px-4">
                    <span className={`font-serif font-black text-2xl ${parseInt(match.homeScore) > parseInt(match.awayScore) ? 'text-brand-yellow' : 'text-black'}`}>{match.homeScore}</span>
                    <span className="text-black">-</span>
                    <span className={`font-serif font-black text-2xl ${parseInt(match.awayScore) > parseInt(match.homeScore) ? 'text-brand-yellow' : 'text-black'}`}>{match.awayScore}</span>
                  </div>
                  <span className="font-sans font-bold text-lg text-black flex-1">{match.away}</span>
                </div>
                <div className="md:w-[280px] flex items-center justify-end gap-4 mt-2 md:mt-0">
                  <span className="font-sans text-sm text-brand-mediumgray">{match.venue}</span>
                  <span className="bg-brand-yellow text-black font-sans font-semibold text-xs uppercase px-2 py-1">{match.comp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* League Standings */}
      <section ref={(el) => { refs.current[2] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            League Standings
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-[#333]">
                  {['Pos', 'Team', 'P', 'W', 'D', 'L', 'GF', 'GA', 'GD', 'Pts'].map((h) => (
                    <th key={h} className="font-sans font-semibold text-xs uppercase text-brand-yellow text-left py-4 px-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {standings.map((row, i) => (
                  <tr
                    key={i}
                    className={`border-b border-[#222] ${row.team === 'Majesty FC' ? 'bg-brand-yellow/10' : ''} hover:bg-white/5 transition-colors duration-200`}
                  >
                    <td className="py-4 px-3 font-sans text-sm text-white">{row.pos}</td>
                    <td className={`py-4 px-3 font-sans font-bold text-sm ${row.team === 'Majesty FC' ? 'text-brand-yellow' : 'text-white'}`}>{row.team}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.p}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.w}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.d}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.l}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.gf}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.ga}</td>
                    <td className="py-4 px-3 font-sans text-sm text-brand-mediumgray">{row.gd > 0 ? `+${row.gd}` : row.gd}</td>
                    <td className="py-4 px-3 font-sans font-bold text-sm text-white">{row.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
