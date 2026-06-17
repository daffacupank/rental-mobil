import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Ahmad Fauzi',
    role: 'Pengusaha',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Pelayanannya sangat cepat dan mobil bersih. Saya sudah berlangganan lebih dari 2 tahun. Sangat recommended untuk kebutuhan bisnis!',
  },
  {
    name: 'Siti Nurhaliza',
    role: 'Traveler',
    avatar: '👩',
    rating: 5,
    text: 'Driver ramah dan perjalanan nyaman. Mobil yang disediakan selalu dalam kondisi prima. Pengalaman rental terbaik yang pernah saya rasakan.',
  },
  {
    name: 'Budi Santoso',
    role: 'Karyawan Swasta',
    avatar: '👨',
    rating: 5,
    text: 'Harga murah dan proses booking mudah. Tidak perlu repot, tinggal pesan langsung diantar. Sangat praktis dan efisien!',
  },
  {
    name: 'Dewi Lestari',
    role: 'Event Organizer',
    avatar: '👩‍💻',
    rating: 5,
    text: 'Untuk kebutuhan event, RentDrive selalu bisa diandalkan. Armada lengkap dan tim yang sangat kooperatif. Top banget!',
  },
  {
    name: 'Rizky Pratama',
    role: 'Mahasiswa',
    avatar: '🧑',
    rating: 4,
    text: 'Harga terjangkau untuk mahasiswa. Mobil bersih dan AC dingin. Prosedur sewa juga sangat mudah. Pasti akan sewa lagi!',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="testimoni" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-4">
            <span className="text-blue-400 text-sm font-medium">Testimoni</span>
          </div>
          <h2 className="section-title text-white mb-4">
            Apa Kata <span className="gradient-text">Pelanggan</span> Kami?
          </h2>
          <p className="section-subtitle">
            Kepuasan pelanggan adalah prioritas utama kami. Simak pengalaman mereka bersama RentDrive.
          </p>
        </motion.div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="card-premium p-6 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, s) => (
                      <svg
                        key={s}
                        className={`w-4 h-4 ${s < t.rating ? 'star' : 'star-empty'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">
                    "{t.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center text-xl">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
