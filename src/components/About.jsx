import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import showroomImg from '../assets/showroom.png';

const keunggulan = [
  { icon: '✨', text: 'Mobil bersih dan terawat' },
  { icon: '💰', text: 'Harga transparan' },
  { icon: '👨‍✈️', text: 'Driver profesional' },
  { icon: '⚡', text: 'Booking cepat dan mudah' },
  { icon: '🕐', text: 'Support 24 jam' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tentang" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src={showroomImg}
                alt="Showroom Mobil"
                className="w-full h-80 lg:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -right-4 lg:right-8 glass rounded-2xl p-5 shadow-xl"
            >
              <div className="text-3xl font-extrabold text-white">10+</div>
              <div className="text-sm text-gray-400">Tahun Pengalaman</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-4">
              <span className="text-blue-400 text-sm font-medium">Tentang Kami</span>
            </div>

            <h2 className="section-title text-white mb-5">
              Kenapa Memilih{' '}
              <span className="gradient-text">RentDrive?</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8 text-base">
              Kami adalah perusahaan rental mobil terpercaya yang menyediakan
              layanan transportasi terbaik untuk kebutuhan pribadi, bisnis,
              wisata, dan acara khusus dengan armada berkualitas dan pelayanan
              profesional.
            </p>

            <div className="space-y-3">
              {keunggulan.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors"
                >
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <span className="text-gray-300 font-medium text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
