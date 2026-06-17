import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { toast } from 'react-hot-toast';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get('/auth/me');
      setProfile(data);
    } catch (err) {
      toast.error('Gagal memuat profil');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/auth/profile', { name: profile.name, phone: profile.phone });
      toast.success('Profil berhasil diperbarui');
    } catch (err) {
      toast.error('Gagal memperbarui profil');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    const uploadToast = toast.loading('Mengunggah foto...');
    try {
      const { data } = await api.post('/auth/upload-avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProfile({ ...profile, avatar: data.avatarUrl });
      toast.success('Foto profil diperbarui', { id: uploadToast });
    } catch (err) {
      toast.error('Gagal mengunggah foto', { id: uploadToast });
    }
  };

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="loader" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Pengaturan Profil</h1>
        <p className="text-gray-400 text-sm">Kelola informasi pribadi dan dokumen verifikasi Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          {/* Avatar Card */}
          <div className="card-premium p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-3xl mb-4 overflow-hidden border-2 border-blue-500/30">
              {profile.avatar ? <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" /> : profile.name.charAt(0)}
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{profile.name}</h3>
            <p className="text-sm text-gray-400 mb-6">{profile.role}</p>
            
            <label className="btn-outline w-full justify-center text-sm cursor-pointer">
              Ubah Foto
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </label>
          </div>

          {/* Verification Status */}
          <div className="card-premium p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Status Verifikasi</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Email</span>
                <span className="text-xs font-medium bg-green-500/20 text-green-400 px-2 py-1 rounded">Terverifikasi</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Dokumen</span>
                {profile.isVerified ? (
                  <span className="text-xs font-medium bg-green-500/20 text-green-400 px-2 py-1 rounded">Terverifikasi</span>
                ) : (
                  <span className="text-xs font-medium bg-amber-500/20 text-amber-400 px-2 py-1 rounded">Belum Lengkap</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          {/* Basic Info Form */}
          <div className="card-premium p-6">
            <h3 className="text-lg font-bold text-white mb-6">Informasi Pribadi</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Nama Lengkap</label>
                  <input type="text" name="name" value={profile.name} onChange={handleChange} className="form-input" required />
                </div>
                <div>
                  <label className="form-label">Email (Tidak dapat diubah)</label>
                  <input type="email" value={profile.email} className="form-input opacity-50" readOnly />
                </div>
                <div>
                  <label className="form-label">Nomor Telepon/WA</label>
                  <input type="tel" name="phone" value={profile.phone || ''} onChange={handleChange} className="form-input" />
                </div>
              </div>
              
              <div className="pt-4 flex justify-end">
                <button type="submit" className="btn-primary text-sm" disabled={saving}>
                  {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </form>
          </div>

          {/* Document Upload */}
          <div className="card-premium p-6">
            <h3 className="text-lg font-bold text-white mb-2">Unggah Dokumen</h3>
            <p className="text-sm text-gray-400 mb-6">Dokumen KTP dan SIM diperlukan untuk melakukan penyewaan mobil lepas kunci.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border border-dashed border-white/20 rounded-xl p-6 text-center hover:border-blue-500/50 transition-colors">
                <svg className="w-8 h-8 text-gray-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                <h4 className="text-sm font-medium text-white mb-1">Upload KTP</h4>
                <p className="text-xs text-gray-500 mb-4">Format: JPG, PNG max 5MB</p>
                <button className="btn-outline text-xs !py-1.5 px-4">Pilih File</button>
              </div>
              
              <div className="border border-dashed border-white/20 rounded-xl p-6 text-center hover:border-blue-500/50 transition-colors">
                <svg className="w-8 h-8 text-gray-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                <h4 className="text-sm font-medium text-white mb-1">Upload SIM</h4>
                <p className="text-xs text-gray-500 mb-4">Format: JPG, PNG max 5MB</p>
                <button className="btn-outline text-xs !py-1.5 px-4">Pilih File</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
