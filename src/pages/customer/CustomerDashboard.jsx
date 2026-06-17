import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, Clock, CreditCard, ShieldCheck, Car } from 'lucide-react';
import api from '../../lib/api';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0 });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data } = await api.get('/bookings/my');
        setRecentBookings(data.slice(0, 5));
        
        const active = data.filter(b => ['APPROVED', 'ACTIVE', 'PROCESSING'].includes(b.status)).length;
        const pending = data.filter(b => b.status === 'PENDING').length;
        
        setStats({ total: data.length, active, pending });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Selamat Datang, {user.name}!</h1>
        <p className="text-gray-400 text-sm">Berikut adalah ringkasan aktivitas rental mobil Anda.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <Calendar size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{stats.total}</div>
            <div className="text-sm text-gray-400">Total Booking</div>
          </div>
        </div>
        
        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400">
            <Clock size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{stats.active}</div>
            <div className="text-sm text-gray-400">Booking Aktif</div>
          </div>
        </div>

        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
            <CreditCard size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{stats.pending}</div>
            <div className="text-sm text-gray-400">Menunggu Pembayaran</div>
          </div>
        </div>

        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="text-lg font-bold text-white mb-1 mt-1">{user.isVerified ? 'Terverifikasi' : 'Belum'}</div>
            <div className="text-sm text-gray-400">Status Dokumen</div>
          </div>
        </div>
      </div>

      {/* Verification Alert */}
      {!user.isVerified && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div>
            <h3 className="text-amber-400 font-semibold mb-1">Verifikasi Dokumen Anda</h3>
            <p className="text-amber-400/80 text-sm">Anda harus mengunggah KTP dan SIM sebelum dapat menyewa mobil.</p>
          </div>
          <Link to="/dashboard/profile" className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-lg text-sm transition-colors whitespace-nowrap">
            Unggah Sekarang
          </Link>
        </div>
      )}

      {/* Recent Bookings */}
      <div className="card-premium p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Booking Terbaru</h2>
          <Link to="/dashboard/bookings" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">Lihat Semua</Link>
        </div>
        
        {recentBookings.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-xl">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 text-gray-500">
              <Car size={28} />
            </div>
            <h3 className="text-white font-medium mb-1">Belum Ada Booking</h3>
            <p className="text-gray-400 text-sm mb-6">Anda belum pernah melakukan penyewaan mobil.</p>
            <Link to="/#mobil" className="btn-primary">Mulai Sewa Mobil</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-sm font-semibold text-gray-400">Mobil</th>
                  <th className="pb-3 text-sm font-semibold text-gray-400">Tanggal</th>
                  <th className="pb-3 text-sm font-semibold text-gray-400">Total</th>
                  <th className="pb-3 text-sm font-semibold text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4">
                      <div className="font-medium text-white">{booking.car?.name}</div>
                      <div className="text-xs text-gray-500">{booking.serviceType}</div>
                    </td>
                    <td className="py-4">
                      <div className="text-sm text-gray-300">{new Date(booking.startDate).toLocaleDateString('id-ID')}</div>
                      <div className="text-xs text-gray-500">s/d {new Date(booking.endDate).toLocaleDateString('id-ID')}</div>
                    </td>
                    <td className="py-4 text-sm text-gray-300">
                      Rp {booking.totalPrice.toLocaleString('id-ID')}
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-md ${
                        booking.status === 'PENDING' ? 'bg-amber-500/20 text-amber-400' :
                        booking.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                        booking.status === 'REJECTED' || booking.status === 'CANCELLED' ? 'bg-red-500/20 text-red-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
