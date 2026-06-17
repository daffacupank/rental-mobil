export default function AdminReports() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Laporan</h1>
        <p className="text-gray-400 text-sm">Cetak dan unduh laporan transaksi rental mobil.</p>
      </div>
      <div className="card-premium p-10 text-center">
        <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Sistem Laporan Sedang Dalam Pengembangan</h2>
        <p className="text-gray-400 max-w-md mx-auto">Fitur export PDF, Excel, dan analitik lengkap akan tersedia pada Fase 4. Saat ini data transaksi masih dicatat di database dengan aman.</p>
      </div>
    </div>
  );
}
