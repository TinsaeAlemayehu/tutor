import { motion } from 'motion/react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 px-6 bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Photo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Yellow diagonal accent */}
          <div className="absolute -top-6 -left-6 w-full h-full bg-gold/20 -z-10 rounded-3xl transform -rotate-3" />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-gold/30">
            <img
              src="https://picsum.photos/seed/khaled/800/1000"
              alt="Khaled Saadi - Founder & Head Tutor"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-navy to-transparent">
              <h4 className="text-2xl font-display font-bold">Khaled Saadi</h4>
              <p className="text-gold font-medium">Founder & Head Tutor</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <div>
            <h2 className="text-gold font-display font-bold uppercase tracking-widest text-sm mb-2">
              About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              A Little About <br /> Our Approach
            </h3>
          </div>
          
          <p className="text-lg text-white/80 leading-relaxed italic">
            "My name is Khaled Saadi, and I'm as passionate about learning as I am about teaching. 
            With experience dating back to 1998, my brother and I co-founded Wise Guys Tutoring 
            to help students and families achieve academic success."
          </p>
          
          <p className="text-lg text-white/80 leading-relaxed">
            With a strong focus on student well-being, mindset and motivation, our lessons have 
            resulted in amazing improvements in students' grades, and most importantly, 
            brought back their confidence!
          </p>

          <div className="pt-4">
            <button className="bg-gold text-navy px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105">
              Get Started Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
