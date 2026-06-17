import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) {
      return toast.error('Password tidak cocok!');
    }
    
    setIsSubmitting(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });
      toast.success('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Gagal mendaftar');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0a0a0a]">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center font-bold text-white text-lg">
            R
          </div>
          <span className="text-2xl font-bold text-white">Rent<span className="gradient-text">Drive</span></span>
        </Link>
        
        <div className="card-premium p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Buat Akun</h1>
            <p className="text-gray-400 text-sm">Daftar untuk mulai booking mobil premium</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Nama Lengkap</label>
              <input name="name" type="text" value={formData.name} onChange={handleChange} className="form-input" placeholder="Budi Santoso" required />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="nama@email.com" required />
            </div>
            <div>
              <label className="form-label">Nomor Telepon/WA</label>
              <input name="phone" type="tel" value={formData.phone} onChange={handleChange} className="form-input" placeholder="081234567890" required />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input name="password" type="password" value={formData.password} onChange={handleChange} className="form-input" placeholder="••••••••" required />
            </div>
            <div>
              <label className="form-label">Konfirmasi Password</label>
              <input name="confirm" type="password" value={formData.confirm} onChange={handleChange} className="form-input" placeholder="••••••••" required />
            </div>
            
            <button type="submit" className="btn-primary w-full justify-center !py-3 mt-2" disabled={isSubmitting}>
              {isSubmitting ? 'Memproses...' : 'Daftar Sekarang'}
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-400">
            Sudah punya akun? <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">Masuk</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
