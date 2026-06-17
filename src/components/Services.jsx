import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
      </svg>
    ),
    title: 'Lepas Kunci',
    description: 'Pelanggan dapat mengemudikan sendiri mobil rental dengan syarat KTP, SIM A, dan dokumen identitas pendukung.',
    color: 'from-blue-500/10 to-blue-600/5',
    border: 'hover:border-blue-500/30',
    iconColor: 'text-blue-400',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: 'Dengan Sopir',
    description: 'Layanan lengkap dengan pengemudi profesional yang berpengalaman dan memahami rute perjalanan.',
    color: 'from-emerald-500/10 to-emerald-600/5',
    border: 'hover:border-emerald-500/30',
    iconColor: 'text-emerald-400',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: 'Carter / Drop-off',
    description: 'Layanan antar jemput dari satu lokasi ke lokasi lain seperti hotel, bandara, stasiun, dan tempat wisata.',
    color: 'from-purple-500/10 to-purple-600/5',
    border: 'hover:border-purple-500/30',
    iconColor: 'text-purple-400',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    title: 'Sewa Jangka Pendek & Panjang',
    description: 'Tersedia sewa harian, mingguan, bulanan, hingga kontrak tahunan untuk kebutuhan perusahaan.',
    color: 'from-amber-500/10 to-amber-600/5',
    border: 'hover:border-amber-500/30',
    iconColor: 'text-amber-400',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="layanan" className="py-20 lg:py-28 relative">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-4">
            <span className="text-blue-400 text-sm font-medium">Layanan Kami</span>
          </div>
          <h2 className="section-title text-white mb-4">
            Pilihan <span className="gradient-text">Layanan</span> Rental
          </h2>
          <p className="section-subtitle">
            Kami menyediakan berbagai jenis layanan rental mobil yang dapat disesuaikan dengan kebutuhan Anda.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`card-premium p-6 group cursor-pointer ${service.border}`}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 ${service.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {service.description}
              </p>

              <a
                href="#booking"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group/link"
              >
                Pesan Sekarang
                <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
