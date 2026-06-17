import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { cars } from '../data/cars';

export default function Booking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    car: '',
    startDate: '',
    endDate: '',
    service: '',
    location: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Nama wajib diisi';
    if (!formData.phone.trim()) errs.phone = 'Nomor HP wajib diisi';
    if (!formData.email.trim()) errs.email = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Email tidak valid';
    if (!formData.car) errs.car = 'Pilih mobil';
    if (!formData.startDate) errs.startDate = 'Pilih tanggal sewa';
    if (!formData.endDate) errs.endDate = 'Pilih tanggal kembali';
    if (!formData.service) errs.service = 'Pilih layanan';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({
      name: '', phone: '', email: '', car: '', startDate: '', endDate: '',
      service: '', location: '', notes: '',
    });
  };

  return (
    <section id="booking" className="py-20 lg:py-28 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/3 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-4">
            <span className="text-blue-400 text-sm font-medium">Booking Online</span>
          </div>
          <h2 className="section-title text-white mb-4">
            <span className="gradient-text">Booking</span> Rental Mobil
          </h2>
          <p className="section-subtitle">
            Isi form di bawah ini untuk melakukan pemesanan. Tim kami akan segera menghubungi Anda.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="card-premium p-6 sm:p-8"
        >
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium text-center"
            >
              ✅ Booking berhasil dikirim! Tim kami akan segera menghubungi Anda.
            </motion.div>
          )}

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label className="form-label">Nama Lengkap *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                className={`form-input ${errors.name ? '!border-red-500/50' : ''}`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="form-label">Nomor HP *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="08xxxxxxxxxx"
                className={`form-input ${errors.phone ? '!border-red-500/50' : ''}`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="form-label">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@contoh.com"
                className={`form-input ${errors.email ? '!border-red-500/50' : ''}`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Car Select */}
            <div>
              <label className="form-label">Pilih Mobil *</label>
              <select
                name="car"
                value={formData.car}
                onChange={handleChange}
                className={`form-input ${errors.car ? '!border-red-500/50' : ''}`}
              >
                <option value="">-- Pilih Mobil --</option>
                {cars.map((car) => (
                  <option key={car.id} value={car.name}>
                    {car.name} - Rp {new Intl.NumberFormat('id-ID').format(car.price)}/hari
                  </option>
                ))}
              </select>
              {errors.car && <p className="text-red-400 text-xs mt-1">{errors.car}</p>}
            </div>

            {/* Start Date */}
            <div>
              <label className="form-label">Tanggal Sewa *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className={`form-input ${errors.startDate ? '!border-red-500/50' : ''}`}
              />
              {errors.startDate && <p className="text-red-400 text-xs mt-1">{errors.startDate}</p>}
            </div>

            {/* End Date */}
            <div>
              <label className="form-label">Tanggal Kembali *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className={`form-input ${errors.endDate ? '!border-red-500/50' : ''}`}
              />
              {errors.endDate && <p className="text-red-400 text-xs mt-1">{errors.endDate}</p>}
            </div>

            {/* Service */}
            <div>
              <label className="form-label">Pilih Layanan *</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`form-input ${errors.service ? '!border-red-500/50' : ''}`}
              >
                <option value="">-- Pilih Layanan --</option>
                <option value="lepas-kunci">Lepas Kunci</option>
                <option value="dengan-sopir">Dengan Sopir</option>
                <option value="carter">Carter / Drop-off</option>
                <option value="jangka-panjang">Sewa Jangka Panjang</option>
              </select>
              {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
            </div>

            {/* Location */}
            <div>
              <label className="form-label">Lokasi Penjemputan</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Alamat penjemputan"
                className="form-input"
              />
            </div>

            {/* Notes */}
            <div className="sm:col-span-2">
              <label className="form-label">Catatan Tambahan</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Catatan khusus untuk pesanan Anda..."
                className="form-input resize-none"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full mt-6 justify-center text-base !py-3.5">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Booking Sekarang
            </span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}
