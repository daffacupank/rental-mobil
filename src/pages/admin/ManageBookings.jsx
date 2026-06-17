import { useState, useEffect } from 'react';
import { Search, CheckCircle, XCircle, Eye } from 'lucide-react';
import api from '../../lib/api';

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For now, mock or fetch from an endpoint. Since we don't have an admin/bookings endpoint yet, we'll fetch all or mock.
    // Assuming backend will have /admin/bookings soon, let's just mock it so UI renders nicely.
    const mockBookings = [
      { id: '1', car: { name: 'Toyota Alphard' }, customer: { name: 'Budi Santoso' }, startDate: '2023-11-01', endDate: '2023-11-03', status: 'PENDING', total: 4500000 },
      { id: '2', car: { name: 'Honda CRV' }, customer: { name: 'Siti Aminah' }, startDate: '2023-11-05', endDate: '2023-11-10', status: 'APPROVED', total: 3500000 },
    ];
    setBookings(mockBookings);
    setLoading(false);
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Kelola Bookings</h1>
          <p className="text-gray-400 text-sm">Verifikasi pembayaran dan persetujuan rental.</p>
        </div>
      </div>

      <div className="card-premium">
        <div className="p-4 border-b border-white/5">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="text" placeholder="Cari ID Booking atau Nama Pelanggan..." className="form-input !py-2 !pl-10" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">ID / Pelanggan</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mobil</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Tanggal</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-medium text-white">{booking.customer.name}</div>
                    <div className="text-xs text-gray-500">#{booking.id}</div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-300">{booking.car.name}</td>
                  <td className="py-4 px-6 text-sm text-gray-300">{booking.startDate} - {booking.endDate}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${booking.status === 'PENDING' ? 'bg-amber-500/10 text-amber-400' : 'bg-green-500/10 text-green-400'}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      {booking.status === 'PENDING' && (
                        <>
                          <button className="p-2 text-green-400 bg-green-500/10 hover:bg-green-500/20 rounded-lg transition-colors">
                            <CheckCircle size={16} />
                          </button>
                          <button className="p-2 text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors">
                            <XCircle size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
