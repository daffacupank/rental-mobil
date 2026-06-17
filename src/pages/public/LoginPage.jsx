import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const user = await login(email, password);
      toast.success(`Selamat datang kembali, ${user.name}!`);
      
      if (user.role === 'ADMIN') navigate('/admin');
      else if (user.role === 'OWNER') navigate('/owner');
      else navigate('/dashboard');
      
    } catch (err) {
      toast.error(err.response?.data?.error || 'Gagal login');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-400/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <Link to="/" className="flex items-center justify-center gap-2 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center font-bold text-white text-lg">
            R
          </div>
          <span className="text-2xl font-bold text-white">Rent<span className="gradient-text">Drive</span></span>
        </Link>
        
        <div className="card-premium p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Masuk ke Akun</h1>
            <p className="text-gray-400 text-sm">Masuk untuk mengelola booking Anda</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input" 
                placeholder="nama@email.com"
                required
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="form-label !mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs text-blue-400 hover:text-blue-300">Lupa password?</Link>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input" 
                placeholder="••••••••"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="btn-primary w-full justify-center !py-3"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-400">
            Belum punya akun? <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium">Daftar sekarang</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
