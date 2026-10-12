import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const firstTeam = [
  { name: 'AKAKPO SYLVESTER GBUNKPI', number: '16', position: 'Goalkeeper', img: '/images1/players/AKAKPO%20SYLVESTER.jpeg' },
  { name: 'HAMIDU SULE', number: '15', position: 'Centre back', img: '/images1/players/HAMIDU%20SULE.jpeg' },
  { name: 'NANA ASARE', number: '3', position: 'Left back', img: '/images1/players/NANA%20ASARE.jpeg' },
  { name: 'EBENEZER ATEGA', number: '2', position: 'Right back', img: '/images1/players/EBENEZER%20ATEGA.jpeg' },
  { name: 'Vincent Asortey', number: '5', position: 'Defender', img: '/images1/players/Vincent%20Asortey.jpeg' },
  { name: 'FRIMPONG DAVID', number: '18', position: 'Mid-fielder', img: '/images1/players/FRIMPONG%20DAVID.jpeg' },
  { name: 'TOME PATRICK', number: '6', position: 'Centre mid-fielder', img: '/images1/players/TOME%20PATRICK.jpeg' },
  { name: 'MUSTAPHA ABDUL RAHMAN', number: '10', position: 'Midfielder', img: '/images1/players/MUSTAPHA%20ABDUL.jpeg' },
  { name: 'AHORLU YAW', number: '8', position: 'Mid-fielder', img: '/images1/players/AHORLU%20YAW.jpeg' },
  { name: 'SERGIO GODSWAY DESTINY', number: '7', position: 'Striker', img: '/images1/players/SERGIO%20GODSWAY%20DESTINY.jpeg' },
  { name: 'MUSTAPHA USSIF', number: '9', position: 'Striker', img: '/images1/players/MUSTAPHA%20USSIF.jpeg' },
  { name: 'HAKEEM MUSAH', number: '12', position: 'Winger', img: '/images1/players/HAKEEM%20MUSAH.jpeg' },
  { name: 'MUSTAPHA ABDUL JALIL', number: '11', position: 'Winger', img: '/images1/players/MUSTAPHA%20ABDUL%20JALIL.jpeg' },
];

const playerGroups = [
  { title: 'Goalkeeper', players: firstTeam.filter((player) => player.position === 'Goalkeeper') },
  { title: 'Defenders', players: firstTeam.filter((player) => ['Centre back', 'Left back', 'Right back', 'Defender'].includes(player.position)) },
  { title: 'Midfielders', players: firstTeam.filter((player) => player.position.toLowerCase().includes('midfielder') || player.position.toLowerCase().includes('mid-fielder')) },
  { title: 'Forwards', players: firstTeam.filter((player) => ['Striker', 'Winger'].includes(player.position)) },
];

const coachingStaff = [
  { name: 'IBRAHIM SAMED', role: 'Head Coach', img: '/images1/Heads/IBRAHIM%20SAMED.jpeg' },
];

const management = [
  { name: 'RICHARD APPIAGYEI SARFO', role: 'Manager', img: '/images1/Heads/RICHARD%20APPIAGYEI%20SARFO.jpeg' },
  { name: 'ARAFAT ISSAH', role: 'Chief Executive Officer', img: '/images1/Heads/ARAFAT%20ISSAH.jpeg' },
];

function PlayerCard({ player, variant = 'default' }: { player: typeof firstTeam[0]; variant?: 'default' | 'youth' }) {
  return (
    <div className={`group relative bg-brand-darkgray overflow-hidden ${variant === 'youth' ? 'border-l-[3px] border-l-brand-yellow' : ''}`}>
      <div className="relative overflow-hidden">
        <img src={player.img} alt={player.name} className="w-full h-[320px] object-cover group-hover:scale-105 transition-transform duration-500" />
        <span className="absolute top-4 right-4 font-serif font-black text-brand-yellow text-4xl md:text-5xl">{player.number}</span>
      </div>
      <div className="p-5">
        <h4 className="font-sans font-bold text-white text-lg uppercase tracking-wide">{player.name}</h4>
        <span className="font-sans text-brand-yellow text-xs uppercase tracking-[1px] block mb-3">{player.position}</span>
      </div>
    </div>
  );
}

export default function Team() {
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
        <img src="/images1/exmas%20gala%20competition/team.jpeg" alt="Majesty FC team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          Meet the Team
        </h1>
      </section>

      {/* First Team */}
      <section ref={(el) => { refs.current[0] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">First Team</span>
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            The Warriors
          </h2>
          <div className="space-y-12">
            {playerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="animate-in font-serif font-bold text-white text-2xl md:text-3xl mb-6">{group.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {group.players.map((player) => (
                    <div key={player.number} className="animate-in">
                      <PlayerCard player={player} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Staff */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">Technical Team</span>
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Coaching Staff
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {coachingStaff.map((coach, i) => (
              <div key={i} className="animate-in w-full max-w-[420px] bg-brand-darkgray overflow-hidden group hover:border border-brand-yellow transition-all duration-300">
                <div className="w-56 h-56 mx-auto rounded-full border-4 border-brand-yellow bg-brand-gray overflow-hidden">
                  <img src={coach.img} alt={`${coach.name}, ${coach.role}`} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h4 className="font-sans font-bold text-white text-lg uppercase tracking-wide">{coach.name}</h4>
                  <span className="font-sans text-brand-yellow text-xs uppercase tracking-[1px] block mt-2">{coach.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management */}
      <section ref={(el) => { refs.current[2] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">Leadership</span>
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
            {management.map((person, i) => (
              <div key={i} className="animate-in w-full max-w-[460px] bg-white border border-[#E0E0E0] text-center overflow-hidden">
                <div className="w-56 h-56 mx-auto rounded-full border-4 border-brand-yellow bg-brand-gray overflow-hidden">
                  <img src={person.img} alt={`${person.name}, ${person.role}`} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h4 className="font-sans font-bold text-black text-lg uppercase tracking-wide">{person.name}</h4>
                  <span className="font-sans text-brand-mediumgray text-sm uppercase tracking-[1px] block mt-2">{person.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
