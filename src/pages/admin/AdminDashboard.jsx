import { useEffect, useState } from 'react';
import { Users, Car, Calendar, DollarSign, ArrowUpRight } from 'lucide-react';
import api from '../../lib/api';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'Senin', total: 4000000 },
  { name: 'Selasa', total: 3000000 },
  { name: 'Rabu', total: 5000000 },
  { name: 'Kamis', total: 2780000 },
  { name: 'Jumat', total: 6890000 },
  { name: 'Sabtu', total: 8390000 },
  { name: 'Minggu', total: 7490000 },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, cars: 0, bookings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd fetch this from /api/admin/dashboard
    setStats({ users: 156, cars: 42, bookings: 892 });
    setLoading(false);
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Admin Dashboard</h1>
        <p className="text-gray-400 text-sm">Overview performa bisnis rental mobil.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <Users size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{stats.users}</div>
            <div className="text-sm text-gray-400">Total Pelanggan</div>
          </div>
        </div>
        
        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <Car size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{stats.cars}</div>
            <div className="text-sm text-gray-400">Total Armada Mobil</div>
          </div>
        </div>

        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Calendar size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{stats.bookings}</div>
            <div className="text-sm text-gray-400">Total Transaksi</div>
          </div>
        </div>

        <div className="card-premium p-5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
            <DollarSign size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1 pt-1">Rp 128.5M</div>
            <div className="text-sm text-gray-400">Pendapatan Bulan Ini</div>
          </div>
        </div>
      </div>

      {/* Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="card-premium p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Grafik Pendapatan (Minggu Ini)</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `Rp${value / 1000000}M`} />
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value) => [`Rp ${value.toLocaleString()}`, 'Pendapatan']}
                />
                <Area type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Items */}
        <div className="card-premium p-6">
          <h2 className="text-lg font-bold text-white mb-6">Tugas Menunggu</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <div>
                <h4 className="text-amber-400 font-medium">Verifikasi Dokumen</h4>
                <p className="text-xs text-amber-500 mt-1">12 Pelanggan baru</p>
              </div>
              <button className="p-2 bg-amber-500/20 text-amber-400 rounded-lg hover:bg-amber-500/30">
                <ArrowUpRight size={18} />
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
              <div>
                <h4 className="text-blue-400 font-medium">Booking Baru</h4>
                <p className="text-xs text-blue-500 mt-1">5 Menunggu konfirmasi</p>
              </div>
              <button className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30">
                <ArrowUpRight size={18} />
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div>
                <h4 className="text-emerald-400 font-medium">Verifikasi Pembayaran</h4>
                <p className="text-xs text-emerald-500 mt-1">8 Bukti transfer diunggah</p>
              </div>
              <button className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/30">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
