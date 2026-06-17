import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'Apa syarat rental lepas kunci?',
    answer: 'Syarat rental lepas kunci meliputi: KTP yang masih berlaku, SIM A aktif, kartu keluarga atau dokumen pendukung lainnya, serta deposit sesuai jenis mobil. Kami juga memerlukan foto selfie dengan KTP untuk verifikasi.',
  },
  {
    question: 'Apakah tersedia sopir?',
    answer: 'Ya, kami menyediakan layanan dengan sopir profesional yang berpengalaman. Sopir kami memahami rute perjalanan, ramah, dan berpenampilan rapi. Biaya sopir sudah termasuk BBM dan makan sopir.',
  },
  {
    question: 'Bisa rental bulanan?',
    answer: 'Tentu bisa! Kami menyediakan paket sewa bulanan dan tahunan dengan harga yang lebih terjangkau. Cocok untuk kebutuhan perusahaan atau personal jangka panjang. Hubungi kami untuk penawaran khusus.',
  },
  {
    question: 'Apakah tersedia antar jemput bandara?',
    answer: 'Ya, kami melayani antar jemput bandara, stasiun kereta, terminal bus, dan hotel. Layanan carter tersedia 24 jam dengan harga yang kompetitif dan transparan.',
  },
  {
    question: 'Bagaimana cara booking mobil?',
    answer: 'Anda bisa booking melalui form di website ini, menghubungi kami via WhatsApp, atau datang langsung ke kantor kami. Proses booking cepat dan mudah, mobil bisa langsung disiapkan dalam hitungan jam.',
  },
];

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="accordion-item">
      <button className="accordion-header" onClick={onToggle}>
        <span>{faq.question}</span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-5 h-5 flex-shrink-0 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="accordion-body">{faq.answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="faq" className="py-20 lg:py-28 relative">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-500/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-4">
            <span className="text-blue-400 text-sm font-medium">FAQ</span>
          </div>
          <h2 className="section-title text-white mb-4">
            Pertanyaan yang <span className="gradient-text">Sering</span> Diajukan
          </h2>
          <p className="section-subtitle">
            Temukan jawaban untuk pertanyaan umum tentang layanan rental mobil kami.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
