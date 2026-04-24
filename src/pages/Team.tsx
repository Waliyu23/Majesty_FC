import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const firstTeam = [
  { name: 'Kwame Asante', number: '10', position: 'Captain / Forward', appearances: '24', goals: '18', assists: '7', img: '/images/player-portrait-1.jpg' },
  { name: 'Yaw Mensah', number: '01', position: 'Goalkeeper', appearances: '22', goals: '0', assists: '1', img: '/images/player-portrait-2.jpg' },
  { name: 'Kofi Boateng', number: '08', position: 'Midfielder', appearances: '23', goals: '5', assists: '12', img: '/images/player-portrait-3.jpg' },
  { name: 'Emmanuel Osei', number: '05', position: 'Defender', appearances: '20', goals: '2', assists: '3', img: '/images/player-portrait-4.jpg' },
  { name: 'Daniel Owusu', number: '11', position: 'Winger', appearances: '21', goals: '9', assists: '8', img: '/images/player-portrait-5.jpg' },
];

const youthTeam = [
  { name: 'Isaac Agyemang', number: '07', position: 'Forward', appearances: '16', goals: '14', assists: '5', img: '/images/player-portrait-3.jpg' },
  { name: 'Samuel Darko', number: '04', position: 'Defender', appearances: '18', goals: '1', assists: '2', img: '/images/player-portrait-4.jpg' },
  { name: 'Joseph Annan', number: '06', position: 'Midfielder', appearances: '17', goals: '4', assists: '9', img: '/images/player-portrait-1.jpg' },
  { name: 'Michael Kumi', number: '09', position: 'Winger', appearances: '15', goals: '7', assists: '6', img: '/images/player-portrait-5.jpg' },
];

const coachingStaff = [
  { name: 'Coach James Addo', role: 'Head Coach', bio: 'Former Ghana Premier League player with 15 years of coaching experience. UEFA B Licensed coach.' },
  { name: 'Coach Peter Baffoe', role: 'Assistant Coach', bio: 'Youth development specialist focused on technical skills and tactical awareness.' },
  { name: 'Coach Ibrahim Sule', role: 'Goalkeeper Coach', bio: 'Ex-international goalkeeper bringing world-class shot-stopping techniques to the squad.' },
  { name: 'Coach Ama Boateng', role: 'Fitness Coach', bio: 'Sports science graduate specializing in athletic performance and injury prevention.' },
];

const management = [
  { name: 'Mr. Kwabena Owusu', role: 'Club Chairman', img: '/images/coach-portrait.jpg' },
  { name: 'Mrs. Abena Mensah', role: 'Club Secretary', img: '/images/coach-portrait.jpg' },
  { name: 'Mr. Yaw Asante', role: 'Finance Director', img: '/images/coach-portrait.jpg' },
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
        <div className="flex gap-4 text-brand-mediumgray text-xs font-sans">
          <span>Apps: {player.appearances}</span>
          <span>|</span>
          <span>Goals: {player.goals}</span>
          <span>|</span>
          <span>Assists: {player.assists}</span>
        </div>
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
        <img src="/images/team-portrait-dramatic.jpg" alt="Team portrait" className="absolute inset-0 w-full h-full object-cover" />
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {firstTeam.map((player) => (
              <div key={player.number} className="animate-in">
                <PlayerCard player={player} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Youth Team */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">Youth Team</span>
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Rising Stars
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {youthTeam.map((player) => (
              <div key={player.number} className="animate-in">
                <PlayerCard player={player} variant="youth" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Staff */}
      <section ref={(el) => { refs.current[2] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto">
          <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">Technical Team</span>
          <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Coaching Staff
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coachingStaff.map((coach, i) => (
              <div key={i} className="animate-in bg-brand-darkgray p-6 group hover:border border-brand-yellow transition-all duration-300">
                <div className="w-16 h-16 rounded-full bg-brand-yellow/10 flex items-center justify-center mb-4">
                  <span className="font-serif font-bold text-brand-yellow text-2xl">{coach.name.charAt(coach.name.length - 1)}</span>
                </div>
                <h4 className="font-sans font-bold text-white text-lg uppercase tracking-wide">{coach.name}</h4>
                <span className="font-sans text-brand-yellow text-xs uppercase tracking-[1px] block mb-3">{coach.role}</span>
                <p className="font-sans text-brand-mediumgray text-sm leading-relaxed">{coach.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management */}
      <section ref={(el) => { refs.current[3] = el; }} className="bg-brand-gray section-padding">
        <div className="max-w-[1400px] mx-auto">
          <span className="animate-in block font-sans font-medium text-xs uppercase tracking-[2px] text-brand-yellow mb-4">Leadership</span>
          <h2 className="animate-in font-serif font-bold text-black text-4xl md:text-6xl lg:text-[72px] leading-[1] tracking-[-1.5px] mb-12">
            Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {management.map((person, i) => (
              <div key={i} className="animate-in bg-white p-8 border border-[#E0E0E0] text-center">
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4">
                  <img src={person.img} alt={person.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-sans font-bold text-black text-lg uppercase tracking-wide">{person.name}</h4>
                <span className="font-sans text-brand-mediumgray text-sm uppercase tracking-[1px]">{person.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
