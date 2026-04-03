import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Parent',
    quote: "My son's confidence in Math has grown tremendously. Khaled's approach is truly unique and effective!",
    rating: 5,
  },
  {
    name: 'Ahmed K.',
    role: 'Student',
    quote: "The workshops were so engaging! I finally understand concepts that I struggled with for years.",
    rating: 5,
  },
  {
    name: 'Jessica L.',
    role: 'Parent',
    quote: "The tracking and reporting system is amazing. I always know exactly how my daughter is progressing.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            What <span className="text-gold">Customers Say</span> About Us
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            See for yourself with a free trial!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 relative group"
            >
              <Quote className="absolute top-6 right-6 text-gold/20" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="text-lg text-white/80 leading-relaxed mb-8 italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center font-bold text-gold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
