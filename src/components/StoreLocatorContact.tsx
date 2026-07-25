import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, Navigation } from 'lucide-react';
import confetti from 'canvas-confetti';
import { STORE_INFO } from '../data/storeData';

export const StoreLocatorContact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Styling Appointment / Inquiry',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.phone) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        setStatus('idle');
        setFormState({ name: '', phone: '', email: '', subject: 'Styling Appointment / Inquiry', message: '' });
      }, 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-800">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-2">
            <span>06 // ATELIER VISIT & INQUIRIES</span>
            <span className="w-8 h-[1px] bg-[#c0392b]" />
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase">
            STORE LOCATOR & CONTACT
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mt-4 md:mt-0 font-light">
          Visit our flagship store in Nellikuppam for personal fitting, fabric consultations, and custom tailoring.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Contact details, Store Hours & Map */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          
          {/* Information Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Address Box */}
            <div className="p-6 bg-neutral-900 border border-neutral-800">
              <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-[#c0392b] mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-anton text-xl tracking-wider text-white uppercase mb-1">
                STORE LOCATION
              </h4>
              <p className="text-xs text-neutral-300 font-light leading-relaxed mb-3">
                {STORE_INFO.address}
              </p>
              <a
                href="https://maps.google.com/?q=206+SH+9+Nellikuppam+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[11px] font-mono tracking-wider text-[#c0392b] hover:text-white transition-colors"
              >
                <span>GET DIRECTIONS</span>
                <Navigation className="w-3 h-3 ml-1" />
              </a>
            </div>

            {/* Phone & WhatsApp Box */}
            <div className="p-6 bg-neutral-900 border border-neutral-800">
              <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-[#c0392b] mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h4 className="font-anton text-xl tracking-wider text-white uppercase mb-1">
                PHONE & WHATSAPP
              </h4>
              <p className="text-xs text-neutral-300 font-light leading-relaxed mb-3">
                Call or message for instant stock inquiry and fitting slots.
              </p>
              <a
                href={`tel:${STORE_INFO.phoneClean}`}
                className="block text-xs font-bold text-white hover:text-[#c0392b] transition-colors font-mono"
              >
                {STORE_INFO.phone}
              </a>
            </div>
          </div>

          {/* Store Hours Block */}
          <div className="p-6 bg-neutral-900/90 border border-neutral-800">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[#c0392b]" />
              <h4 className="font-anton text-lg tracking-wider text-white uppercase">
                STORE OPERATING HOURS <span className="text-[10px] text-neutral-500 font-mono font-normal">(EDITABLE PLACEHOLDER)</span>
              </h4>
            </div>

            <div className="space-y-2 text-xs font-mono">
              {STORE_INFO.hours.map((h, i) => (
                <div key={i} className="flex justify-between py-1.5 border-b border-neutral-800/60 last:border-0">
                  <span className="text-neutral-400">{h.days}:</span>
                  <span className="text-white font-bold">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="w-full h-64 bg-neutral-900 border border-neutral-800 overflow-hidden relative">
            <iframe
              title="7 Days Men's Wear Location Map"
              src={STORE_INFO.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180%) contrast(125%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 text-[10px] font-mono text-white border border-neutral-700">
              PINNED: NELLIKUPPAM (SH 9)
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form with Floating Labels & Morphing Submit Button */}
        <div className="lg:col-span-6 p-8 bg-neutral-900 border border-neutral-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#c0392b] uppercase font-bold block mb-1">
              SEND A MESSAGE / BOOK A FITTING
            </span>
            <h3 className="font-anton text-3xl sm:text-4xl text-white tracking-wider uppercase mb-6">
              PERSONAL STYLING INQUIRY
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  required
                  placeholder=" "
                  className="peer w-full bg-neutral-950 border border-neutral-800 px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-[#c0392b] transition-all rounded-none"
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 top-2 text-[10px] font-mono tracking-wider uppercase text-neutral-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-neutral-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#c0392b]"
                >
                  FULL NAME *
                </label>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    required
                    placeholder=" "
                    className="peer w-full bg-neutral-950 border border-neutral-800 px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-[#c0392b] transition-all rounded-none"
                  />
                  <label
                    htmlFor="phone"
                    className="absolute left-4 top-2 text-[10px] font-mono tracking-wider uppercase text-neutral-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-neutral-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#c0392b]"
                  >
                    PHONE / WHATSAPP *
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder=" "
                    className="peer w-full bg-neutral-950 border border-neutral-800 px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-[#c0392b] transition-all rounded-none"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-2 text-[10px] font-mono tracking-wider uppercase text-neutral-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-neutral-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#c0392b]"
                  >
                    EMAIL ADDRESS
                  </label>
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 px-4 py-4 text-xs font-mono text-white focus:outline-none focus:border-[#c0392b] transition-all rounded-none cursor-pointer"
                >
                  <option value="Styling Appointment / Inquiry">Styling Appointment / Inquiry</option>
                  <option value="Custom Festive Kurta Order">Custom Festive Kurta Order</option>
                  <option value="Suit Fitting & Alterations">Suit Fitting & Alterations</option>
                  <option value="General Store Question">General Store Question</option>
                </select>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder=" "
                  className="peer w-full bg-neutral-950 border border-neutral-800 px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-[#c0392b] transition-all rounded-none resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-2 text-[10px] font-mono tracking-wider uppercase text-neutral-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:text-neutral-400 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#c0392b]"
                >
                  YOUR MESSAGE / PREFERRED FITTING TIME
                </label>
              </div>

              {/* Animated Morphing Submit Button */}
              <button
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full py-4 font-bold text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-2xl ${
                  status === 'loading'
                    ? 'bg-neutral-800 text-neutral-400'
                    : status === 'success'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#c0392b] hover:bg-red-700 text-white'
                }`}
                data-cursor-text="SUBMIT"
              >
                {status === 'loading' && (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>TRANSMITTING INQUIRY...</span>
                  </>
                )}

                {status === 'success' && (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>INQUIRY SENT SUCCESSFULLY!</span>
                  </>
                )}

                {status === 'idle' && (
                  <>
                    <Send className="w-4 h-4" />
                    <span>CONFIRM STYLING REQUEST</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
