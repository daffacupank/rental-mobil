import { useState, useEffect } from 'react';
import { Search, Shield, ShieldAlert } from 'lucide-react';
import api from '../../lib/api';

export default function ManageCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for UI presentation
    setCustomers([
      { id: '1', name: 'Budi Santoso', email: 'user@gmail.com', isVerified: true, totalBookings: 5 },
      { id: '2', name: 'Andi Wijaya', email: 'andi@gmail.com', isVerified: false, totalBookings: 0 },
    ]);
    setLoading(false);
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Kelola Pelanggan</h1>
        <p className="text-gray-400 text-sm">Verifikasi dokumen KTP dan SIM pelanggan.</p>
      </div>

      <div className="card-premium">
        <div className="p-4 border-b border-white/5">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="text" placeholder="Cari email atau nama pelanggan..." className="form-input !py-2 !pl-10" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Email</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Booking</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Verifikasi</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-white">{customer.name}</td>
                  <td className="py-4 px-6 text-sm text-gray-300">{customer.email}</td>
                  <td className="py-4 px-6 text-sm text-gray-300">{customer.totalBookings}</td>
                  <td className="py-4 px-6">
                    {customer.isVerified ? (
                      <span className="flex items-center gap-1 text-green-400 text-xs font-medium"><Shield size={14} /> Terverifikasi</span>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-400 text-xs font-medium"><ShieldAlert size={14} /> Belum Diverifikasi</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">Lihat Dokumen</button>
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
