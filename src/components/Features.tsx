import { motion } from 'motion/react';
import { Target, BarChart3, MessageSquare } from 'lucide-react';

const features = [
  {
    title: 'Customized Approach',
    description: 'Every student is different; we use the right pace and best-suited methods for each one.',
    icon: Target,
  },
  {
    title: 'Tracking & Reporting',
    description: 'Summary provided for parents after each lesson, kept on record for tracking progress.',
    icon: BarChart3,
  },
  {
    title: 'Full-Time Support',
    description: "When questions can't wait until the next lesson, just send a message and we'll help quickly!",
    icon: MessageSquare,
  },
];

export default function Features() {
  return (
    <section id="why-us" className="py-24 px-6 bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Why Choose <span className="text-gold">Wise Guys?</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            We go beyond just tutoring; we build confidence and a growth mindset.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(245,197,24,0.15)] transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-colors">
                <feature.icon size={32} className="text-gold group-hover:text-navy" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
