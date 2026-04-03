import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Send } from 'lucide-react';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@wiseguysuae.com',
    href: 'mailto:info@wiseguysuae.com',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+971 56-3995416',
    href: 'https://wa.me/971563995416',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@wiseguysuae',
    href: 'https://instagram.com/wiseguysuae',
  },
];

export default function Contact() {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <section id="contact" className="py-24 px-6 bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Get in <span className="text-gold">Touch</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Ready to start your academic journey? Contact us today!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side: Contact Info */}
          <div className="flex flex-col gap-8">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.label}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-6 p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-gold/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center group-hover:bg-gold group-hover:text-navy transition-colors">
                  <info.icon size={32} className="text-gold group-hover:text-navy" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase tracking-widest mb-1">{info.label}</p>
                  <p className="text-xl font-bold">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10"
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input
                  type="text"
                  id="firstName"
                  onFocus={() => setFocusedField('firstName')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 outline-none focus:border-gold transition-colors peer"
                  required
                />
                <label
                  htmlFor="firstName"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'firstName' ? '-top-4 text-xs text-gold' : 'top-3 text-white/50'
                  }`}
                >
                  First Name
                </label>
              </div>
              <div className="relative">
                <input
                  type="text"
                  id="lastName"
                  onFocus={() => setFocusedField('lastName')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 outline-none focus:border-gold transition-colors peer"
                  required
                />
                <label
                  htmlFor="lastName"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'lastName' ? '-top-4 text-xs text-gold' : 'top-3 text-white/50'
                  }`}
                >
                  Last Name
                </label>
              </div>
              <div className="relative md:col-span-2">
                <input
                  type="email"
                  id="email"
                  onFocus={() => setFocusedField('email')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 outline-none focus:border-gold transition-colors peer"
                  required
                />
                <label
                  htmlFor="email"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'email' ? '-top-4 text-xs text-gold' : 'top-3 text-white/50'
                  }`}
                >
                  Email Address
                </label>
              </div>
              <div className="relative md:col-span-2">
                <input
                  type="tel"
                  id="mobile"
                  onFocus={() => setFocusedField('mobile')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 outline-none focus:border-gold transition-colors peer"
                  required
                />
                <label
                  htmlFor="mobile"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'mobile' ? '-top-4 text-xs text-gold' : 'top-3 text-white/50'
                  }`}
                >
                  Mobile Number
                </label>
              </div>
              <div className="relative md:col-span-2">
                <select
                  id="service"
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 outline-none focus:border-gold transition-colors appearance-none text-white/50 focus:text-white"
                  required
                >
                  <option value="" disabled selected>Choose one of the following...</option>
                  <option value="private">One-to-One Lessons</option>
                  <option value="group">Group Lessons</option>
                  <option value="workshop">Workshops</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>
              <div className="relative md:col-span-2">
                <textarea
                  id="message"
                  onFocus={() => setFocusedField('message')}
                  onBlur={(e) => !e.target.value && setFocusedField(null)}
                  rows={4}
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 outline-none focus:border-gold transition-colors peer resize-none"
                  required
                ></textarea>
                <label
                  htmlFor="message"
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'message' ? '-top-4 text-xs text-gold' : 'top-3 text-white/50'
                  }`}
                >
                  How can we help today?
                </label>
              </div>
              <button
                type="submit"
                className="md:col-span-2 bg-gold text-navy py-4 rounded-full font-bold text-lg hover:bg-white transition-all flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
