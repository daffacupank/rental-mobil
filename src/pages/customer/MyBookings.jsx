import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'react-hot-toast';
import { Calendar, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings/my');
      setBookings(data);
    } catch (err) {
      toast.error('Gagal memuat daftar booking');
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter(b => {
    if (filter === 'ALL') return true;
    if (filter === 'ACTIVE') return ['APPROVED', 'ACTIVE', 'PROCESSING'].includes(b.status);
    if (filter === 'COMPLETED') return b.status === 'COMPLETED';
    if (filter === 'PENDING') return b.status === 'PENDING';
    return true;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'PENDING': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'PROCESSING': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'APPROVED': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'ACTIVE': return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
      case 'COMPLETED': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'REJECTED': 
      case 'CANCELLED': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Riwayat Booking</h1>
          <p className="text-gray-400 text-sm">Kelola dan pantau semua transaksi sewa mobil Anda.</p>
        </div>
        
        <Link to="/#mobil" className="btn-primary text-sm">
          Buat Booking Baru
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['ALL', 'ACTIVE', 'PENDING', 'COMPLETED'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f 
                ? 'bg-blue-600 text-white' 
                : 'bg-[#111] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {f === 'ALL' ? 'Semua' : f === 'ACTIVE' ? 'Aktif' : f === 'PENDING' ? 'Menunggu' : 'Selesai'}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="text-center py-16 card-premium border-dashed">
            <Calendar className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Tidak ada booking</h3>
            <p className="text-gray-400 text-sm">Anda belum memiliki booking dengan status ini.</p>
          </div>
        ) : (
          filteredBookings.map(booking => (
            <div key={booking.id} className="card-premium p-0 overflow-hidden flex flex-col sm:flex-row">
              {/* Image Section */}
              <div className="w-full sm:w-48 h-48 sm:h-auto bg-[#1a1a1a] flex-shrink-0 p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-white/5">
                {/* Fallback image logic if car isn't populated */}
                <img 
                  src={booking.car?.images ? JSON.parse(booking.car.images)[0] : '/assets/car-avanza.png'} 
                  alt="Car" 
                  className="w-full h-full object-contain"
                  onError={(e) => { e.target.src = '/assets/car-avanza.png' }}
                />
              </div>
              
              {/* Content Section */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{booking.car?.name || 'Mobil Dihapus'}</h3>
                    <p className="text-sm text-gray-400">{booking.serviceType.replace('_', ' ')}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 flex-1">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-white">{new Date(booking.startDate).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })} - {new Date(booking.endDate).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
                      <div className="text-xs text-gray-500">{Math.ceil((new Date(booking.endDate) - new Date(booking.startDate)) / (1000 * 60 * 60 * 24))} Hari</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-white line-clamp-1">{booking.pickupLocation || 'Ambil di Kantor'}</div>
                      <div className="text-xs text-gray-500">Lokasi Penjemputan</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 mt-auto border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-gray-400" />
                    <span className="text-lg font-bold text-white">Rp {booking.totalPrice.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <Link to={`/dashboard/bookings/${booking.id}`} className="flex items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                    Detail Booking
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
