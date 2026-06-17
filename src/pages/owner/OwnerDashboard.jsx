import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, TrendingUp, Users, Activity } from 'lucide-react';

const mockData = [
  { name: 'Jan', profit: 4000, revenue: 10000 },
  { name: 'Feb', profit: 3000, revenue: 8000 },
  { name: 'Mar', profit: 5000, revenue: 12000 },
  { name: 'Apr', profit: 2780, revenue: 9000 },
  { name: 'Mei', profit: 6890, revenue: 15000 },
  { name: 'Jun', profit: 8390, revenue: 20000 },
];

export default function OwnerDashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Owner Analytics</h1>
        <p className="text-gray-400 text-sm">Dashboard eksekutif untuk memantau profitabilitas dan arus kas bisnis.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-premium p-5 flex items-start justify-between">
          <div>
            <div className="text-sm text-gray-400 mb-1">Total Pendapatan (YTD)</div>
            <div className="text-2xl font-bold text-white mb-2">Rp 1.45B</div>
            <div className="text-xs text-green-400 flex items-center gap-1"><TrendingUp size={12}/> +12.5% vs tahun lalu</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400"><DollarSign size={20} /></div>
        </div>
        
        <div className="card-premium p-5 flex items-start justify-between">
          <div>
            <div className="text-sm text-gray-400 mb-1">Net Profit</div>
            <div className="text-2xl font-bold text-white mb-2">Rp 480M</div>
            <div className="text-xs text-green-400 flex items-center gap-1"><TrendingUp size={12}/> +8.2% vs tahun lalu</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400"><Activity size={20} /></div>
        </div>

        <div className="card-premium p-5 flex items-start justify-between">
          <div>
            <div className="text-sm text-gray-400 mb-1">Active Customers</div>
            <div className="text-2xl font-bold text-white mb-2">3,240</div>
            <div className="text-xs text-green-400 flex items-center gap-1"><TrendingUp size={12}/> +4.1% bulan ini</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400"><Users size={20} /></div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-premium p-6">
          <h2 className="text-lg font-bold text-white mb-6">Revenue vs Profit</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="profit" stroke="#10b981" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-premium p-6">
          <h2 className="text-lg font-bold text-white mb-6">Mobil Paling Laris</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Avanza', rental: 120 },
                { name: 'Innova', rental: 98 },
                { name: 'Brio', rental: 86 },
                { name: 'Fortuner', rental: 45 },
                { name: 'Alphard', rental: 30 },
              ]} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <XAxis type="number" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} hide />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }} cursor={{fill: '#ffffff05'}} />
                <Bar dataKey="rental" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
