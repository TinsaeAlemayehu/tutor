import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Which subjects & curriculums do you cover?',
    answer: 'We specialize in Mathematics, Science, and English. We cover all major curriculums including British (GCSE/A-Level), American (AP/SAT), IB, and UAE Ministry of Education.',
  },
  {
    question: 'Where do the lessons take place?',
    answer: 'We offer flexible options including in-person lessons in Abu Dhabi and online lessons for students globally.',
  },
  {
    question: 'Do you offer anything other than private lessons?',
    answer: 'Yes! We offer group lessons (3-5 students), online & in-person workshops for both students and parents, and pre-recorded tutorial videos on our YouTube channel.',
  },
  {
    question: 'What are the rates and payment structure?',
    answer: 'Our rates vary depending on the level and type of lesson (private vs group). Contact us for a detailed pricing guide and flexible payment plans.',
  },
  {
    question: 'What language are the lessons delivered in?',
    answer: 'Lessons are primarily delivered in English, but we can also provide support in Arabic if needed.',
  },
  {
    question: 'If I decide to proceed with a lesson, how does it work?',
    answer: 'Simply contact us to book your free trial. After the trial, we will assess the student\'s needs, create a customized learning plan, and schedule regular sessions.',
  },
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-gold transition-colors"
      >
        <span className="text-xl font-display font-bold">{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/60 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 bg-navy relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Frequently <span className="text-gold">Asked Questions</span>
          </h2>
          <p className="text-white/60">
            Answers to the most commonly asked questions!
          </p>
        </motion.div>

        <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
          {faqs.map((faq, index) => (
            <div key={index}>
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-white/60 mb-6 italic">Didn't find what you need?</p>
          <button className="bg-gold text-navy px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105">
            Contact Us!
          </button>
        </motion.div>
      </div>
    </section>
  );
}
