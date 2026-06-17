import { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import api from '../../lib/api';

export default function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const { data } = await api.get('/cars');
      setCars(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Kelola Armada Mobil</h1>
          <p className="text-gray-400 text-sm">Tambah, ubah, atau hapus data kendaraan rental.</p>
        </div>
        
        <button className="btn-primary text-sm flex items-center gap-2">
          <Plus size={18} />
          Tambah Mobil
        </button>
      </div>

      <div className="card-premium">
        <div className="p-4 border-b border-white/5 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Cari nama mobil..." 
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <select className="bg-[#1a1a1a] border border-white/10 rounded-lg py-2 px-4 text-sm text-white focus:border-blue-500 focus:outline-none hidden sm:block">
            <option value="">Semua Kategori</option>
            <option value="MPV">MPV</option>
            <option value="SUV">SUV</option>
            <option value="City Car">City Car</option>
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mobil</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Kategori</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Harga/Hari</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-12 bg-white/5 rounded-lg flex items-center justify-center p-1">
                        <img src={car.images[0]} alt={car.name} className="max-w-full max-h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-medium text-white">{car.name}</div>
                        <div className="text-xs text-gray-500">{car.transmission} • {car.passengers} Kursi</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-300">{car.category}</td>
                  <td className="py-4 px-6 text-sm font-medium text-white">Rp {car.priceDaily.toLocaleString('id-ID')}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                      car.status === 'AVAILABLE' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                      car.status === 'RENTED' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {car.status === 'AVAILABLE' ? 'Tersedia' : car.status === 'RENTED' ? 'Disewa' : 'Maintenance'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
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
