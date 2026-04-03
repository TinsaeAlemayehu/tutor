import { motion } from 'motion/react';
import { BookOpen, Video, Laptop } from 'lucide-react';

const services = [
  {
    title: 'One-to-One & Group Lessons',
    description: 'Private or group lessons (3–5 students). Mathematics, Science, and English for all curriculums.',
    icon: BookOpen,
  },
  {
    title: 'Online & In-Person Workshops',
    description: 'Engaging workshops delivered online or in person. Variety of topics for both students and parents.',
    icon: Laptop,
  },
  {
    title: 'Math Tutorial Videos',
    description: 'Available on YouTube Channel. Pre-recorded EmSAT Math tutorial videos also available.',
    icon: Video,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Check Out <span className="text-gold">What We Offer</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Comprehensive tutoring solutions tailored to your academic needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white/5 border-t-4 border-gold border-x border-b border-white/10 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(245,197,24,0.15)] transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-colors">
                <service.icon size={32} className="text-gold group-hover:text-navy" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-white/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
