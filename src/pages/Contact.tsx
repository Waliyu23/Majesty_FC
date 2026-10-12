import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });

  useEffect(() => {
    refs.current.forEach((el) => {
      if (!el) return;
      const items = el.querySelectorAll('.animate-in');
      gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      'Majesty FC enquiry',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `Subject: ${formData.subject}`,
      `Message: ${formData.message}`,
    ].join('\n');
    const whatsappUrl = `https://wa.me/233243593827?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img src="/images1/Training%20section/Training%20section1.jpeg" alt="Majesty FC training session" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative z-10 font-serif font-black italic text-white text-5xl md:text-7xl lg:text-[96px] leading-[0.95] tracking-[-2px] text-center px-6">
          Contact
        </h1>
      </section>

      {/* Contact Info + Form */}
      <section ref={(el) => { refs.current[0] = el; }} className="bg-black section-padding">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="animate-in font-serif font-bold text-white text-4xl md:text-5xl leading-[1] tracking-[-1.5px] mb-8">
              Get in Touch
            </h2>
            <div className="space-y-6">
              <div className="animate-in flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-wide mb-1">Address</h4>
                  <p className="font-sans text-brand-mediumgray text-base leading-relaxed">
                    Otaakrom, Atwima Mponua District<br />Ashanti Region, Ghana
                  </p>
                </div>
              </div>
              <div className="animate-in flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-wide mb-1">Phone</h4>
                  <div className="font-sans text-brand-mediumgray text-base space-y-1">
                    <p><a href="https://wa.me/233243593827" className="hover:text-brand-yellow">024 359 3827 (WhatsApp)</a></p>
                    <p><a href="tel:0549050612" className="hover:text-brand-yellow">054 905 0612</a></p>
                    <p><a href="tel:0541113037" className="hover:text-brand-yellow">054 111 3037</a></p>
                  </div>
                </div>
              </div>
              <div className="animate-in flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm uppercase tracking-wide mb-1">Email</h4>
                  <a href="mailto:abrantepalazio@gmail.com" className="font-sans text-brand-mediumgray text-base hover:text-brand-yellow">abrantepalazio@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="animate-in mt-10 border-2 border-brand-yellow aspect-video overflow-hidden">
              <iframe
                title="Map to Otaakrom, Atwima Mponua District"
                src="https://maps.google.com/maps?q=Otaakrom%2C%20Atwima%20Mponua%20District%2C%20Ashanti%20Region%2C%20Ghana&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="animate-in">
                <label className="font-sans font-medium text-xs uppercase text-brand-mediumgray tracking-wide block mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-[#CCC] focus:border-brand-yellow text-white font-sans text-base py-3 outline-none transition-colors duration-200"
                  placeholder="Your full name"
                />
              </div>
              <div className="animate-in">
                <label className="font-sans font-medium text-xs uppercase text-brand-mediumgray tracking-wide block mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-[#CCC] focus:border-brand-yellow text-white font-sans text-base py-3 outline-none transition-colors duration-200"
                  placeholder="your@email.com"
                />
              </div>
              <div className="animate-in">
                <label className="font-sans font-medium text-xs uppercase text-brand-mediumgray tracking-wide block mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-[#CCC] focus:border-brand-yellow text-white font-sans text-base py-3 outline-none transition-colors duration-200"
                  placeholder="+233 XX XXX XXXX"
                />
              </div>
              <div className="animate-in">
                <label className="font-sans font-medium text-xs uppercase text-brand-mediumgray tracking-wide block mb-2">Subject</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-transparent border-b border-[#CCC] focus:border-brand-yellow text-white font-sans text-base py-3 outline-none transition-colors duration-200"
                >
                  <option value="General Enquiry" className="bg-black">General Enquiry</option>
                  <option value="Sponsorship" className="bg-black">Sponsorship</option>
                  <option value="Media" className="bg-black">Media</option>
                  <option value="Trials" className="bg-black">Trials</option>
                  <option value="Partnership" className="bg-black">Partnership</option>
                </select>
              </div>
              <div className="animate-in">
                <label className="font-sans font-medium text-xs uppercase text-brand-mediumgray tracking-wide block mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b border-[#CCC] focus:border-brand-yellow text-white font-sans text-base py-3 outline-none transition-colors duration-200 resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="animate-in w-full bg-black text-brand-yellow border border-brand-yellow font-sans font-semibold text-sm uppercase tracking-[1px] py-4 hover:bg-brand-yellow hover:text-black transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Trials Banner */}
      <section ref={(el) => { refs.current[1] = el; }} className="bg-brand-yellow py-[60px] md:py-[80px] px-6 md:px-[80px]">
        <div className="max-w-[800px] mx-auto text-center">
          <h3 className="animate-in font-serif font-bold text-black text-3xl md:text-5xl leading-[1] tracking-[-1.5px] mb-4">
            Interested in Trials?
          </h3>
          <p className="animate-in font-sans text-black text-base md:text-lg leading-relaxed mb-8">
            We hold open trials throughout the year. Contact our Academy Director for the next available session.
          </p>
          <a
            href="https://wa.me/233243593827?text=Hello%20Majesty%20FC%2C%20I%20am%20interested%20in%20trials."
            className="animate-in inline-flex items-center gap-2 bg-black text-brand-yellow font-sans font-semibold text-sm uppercase tracking-[1px] px-10 py-4 hover:bg-white hover:text-black transition-all duration-300"
          >
            <Phone size={16} />
            Message Us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
