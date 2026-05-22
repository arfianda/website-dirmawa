import React, { useState, useMemo } from 'react';
import { Ukm } from '@/types';
import { UKMS } from '@/data';
import { Users, Search, Filter, Phone, Mail, Instagram, ArrowLeft, Calendar, MapPin, Clock, ArrowRight, UserPlus, FilePlus, ShieldCheck, CheckSquare, CheckCircle } from 'lucide-react';

interface UkmViewProps {
  selectedUkmId: string;
  setSelectedUkmId: (id: string) => void;
  globalSearchQuery?: string;
}

export default function UkmView({ selectedUkmId, setSelectedUkmId, globalSearchQuery = '' }: UkmViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEstablishModalOpen, setIsEstablishModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showEstablishToast, setShowEstablishToast] = useState(false);

  // Form states for joining UKM
  const [joinName, setJoinName] = useState('');
  const [joinNim, setJoinNim] = useState('');
  const [joinProdi, setJoinProdi] = useState('Teknik Informatika');
  const [joinReason, setJoinReason] = useState('');

  // Form states for establishing new UKM
  const [estName, setEstName] = useState('');
  const [estCat, setEstCat] = useState('Olahraga');
  const [estDesc, setEstDesc] = useState('');
  const [estSuper, setEstSuper] = useState('');

  const filterCategories = ['Semua', 'Olahraga', 'Seni & Budaya', 'Kerohanian', 'Penelitian & Akademik', 'Sosial Kemanusiaan'];

  // Combine parent global navbar searching + local search state
  const currentSearch = searchQuery || globalSearchQuery;

  // Selected UKM for detail view
  const activeUkm = useMemo(() => {
    return UKMS.find((u) => u.id === selectedUkmId);
  }, [selectedUkmId]);

  // Filtration logic for UKM list
  const filteredUkms = useMemo(() => {
    return UKMS.filter((ukm) => {
      const matchesCategory = selectedCategory === 'Semua' || ukm.category === selectedCategory;
      const matchesSearch = 
        ukm.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
        ukm.shortName.toLowerCase().includes(currentSearch.toLowerCase()) ||
        ukm.description.toLowerCase().includes(currentSearch.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, currentSearch]);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinName || !joinNim || !joinReason) {
      alert('Mohon lengkapi seluruh isian formulir pendaftaran anggota!');
      return;
    }

    setIsJoinModalOpen(false);
    setShowToast(true);

    // reset forms
    setJoinName('');
    setJoinNim('');
    setJoinReason('');

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  const handleEstablishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!estName || !estDesc || !estSuper) {
      alert('Mohon lengkapi seluruh isian proposal pendirian UKM baru!');
      return;
    }

    setIsEstablishModalOpen(false);
    setShowEstablishToast(true);

    // reset forms
    setEstName('');
    setEstDesc('');
    setEstSuper('');

    setTimeout(() => {
      setShowEstablishToast(false);
    }, 4000);
  };

  // RENDER DETAILED VIEW SCREEN IF A UKM IS SELECTED
  if (activeUkm) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12 pb-16 animate-in fade-in duration-200">
        
        {/* Back navigation button row */}
        <button 
          onClick={() => setSelectedUkmId('')}
          className="inline-flex items-center space-x-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-black text-gray-700 hover:bg-gray-50 transition active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
          <span>Kembali ke Direktori</span>
        </button>

        {/* Join Success Alert */}
        {showToast && (
          <div className="flex items-center space-x-3 rounded-xl bg-emerald-55 border border-emerald-250 p-4 text-emerald-900 animate-in slide-in-from-top-4 duration-300">
            <CheckCircle className="h-5.5 w-5.5 shrink-0 text-emerald-600" />
            <div>
              <p className="text-xs font-extrabold">Formulir Pendaftaran Diterima!</p>
              <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">Berkas lamaran magang anggota baru Anda telah diteruskan ke Pengurus Inti {activeUkm.shortName}. Pantau whatsapp konfirmasi.</p>
            </div>
          </div>
        )}

        {/* Hero image header banner of UKM */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white min-h-[280px] sm:min-h-[360px] flex items-end p-6 sm:p-10">
          <div className="absolute inset-0">
            <img 
              src={activeUkm.bannerUrl} 
              alt={activeUkm.name} 
              className="h-full w-full object-cover object-center opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-955 via-gray-950/40 to-transparent"></div>
          </div>

          <div className="relative z-10 space-y-3 max-w-2xl">
            <span className="rounded bg-amber-500 px-3 py-0.5 text-xs font-black uppercase text-blue-950 shadow">
              Rumpun {activeUkm.category}
            </span>
            <h1 className="text-2.5xl sm:text-4xl font-black tracking-tight leading-none text-white">{activeUkm.name}</h1>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-semibold">
              {activeUkm.description}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-black text-amber-300 pt-2">
              <span className="flex items-center space-x-1.5 bg-slate-950/40 px-3 py-1 rounded-full border border-white/5">
                <Users className="h-4 w-4 text-amber-400" />
                <span>{activeUkm.memberCount} Anggota Terdaftar</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-slate-950/40 px-3 py-1 rounded-full border border-white/5">
                <Calendar className="h-4 w-4 text-amber-400" />
                <span>Berdiri sejak {activeUkm.establishedYear}</span>
              </span>
            </div>
          </div>
        </section>

        {/* Contents columns layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* Main info Column (Visi, Misi, Schedule) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Visi Misi Widget block */}
            <div className="rounded-2xl border border-gray-150 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="space-y-2 border-b border-gray-100 pb-4">
                <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider border-l-3 border-amber-500 pl-2.5">Filosofi, Visi & Misi</h3>
                <p className="text-[11px] text-gray-400">Landasan keandalan rintisan kreativitas organ {activeUkm.shortName}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-extrabold text-blue-900 uppercase">Visi Utama:</h4>
                  <p className="text-xs text-gray-650 leading-relaxed mt-1.5 font-semibold">
                    "{activeUkm.vision}"
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold text-blue-900 uppercase">Misi Organisasi:</h4>
                  <ul className="space-y-2 text-xs text-gray-650 font-semibold pl-4 list-disc">
                    {activeUkm.mission.map((mis, idx) => (
                      <li key={idx} className="leading-relaxed">{mis}</li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Routine Activities Schedule Table */}
            <div className="rounded-2xl border border-gray-150 bg-white p-6 sm:p-8 space-y-6 shadow-sm overflow-hidden">
              <div className="space-y-1 border-b border-gray-100 pb-4">
                <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider border-l-3 border-amber-500 pl-2.5">Jadwal Agenda Rutinan</h3>
                <p className="text-[11px] text-gray-400">Jam operasional bimbingan anggota dan tempat latihan mandiri di kampus</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-gray-150 text-[10px] uppercase font-black text-blue-950">
                      <th className="py-3 px-4">Nama Kegiatan</th>
                      <th className="py-3 px-4">Hari Pertemuan</th>
                      <th className="py-3 px-4">Alokasi Waktu</th>
                      <th className="py-3 px-4 text-right">Lokasi Studio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs font-semibold text-gray-650">
                    {activeUkm.schedule.map((sch, sIdx) => (
                      <tr key={sIdx} className="hover:bg-slate-50/50 transition duration-100">
                        <td className="py-3.5 px-4 font-extrabold text-blue-950">{sch.activity}</td>
                        <td className="py-3.5 px-4">
                          <span className="rounded-md bg-blue-50 text-blue-900 text-[10px] font-black px-2 py-0.5">{sch.day}</span>
                        </td>
                        <td className="py-3.5 px-4 flex items-center space-x-1">
                          <Clock className="h-3.5 w-3.5 text-gray-400 mr-1" />
                          <span>{sch.time}</span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-blue-950 flex justify-end">
                          <span className="flex items-center space-x-1">
                            <MapPin className="h-3.5 w-3.5 text-amber-500" />
                            <span className="truncate max-w-[200px]">{sch.location}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            {/* Gallery Showcase Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider border-l-3 border-amber-500 pl-2.5">Galeri Aktivitas Terbaru</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeUkm.gallery.map((img) => (
                  <div key={img.id} className="group relative overflow-hidden rounded-xl bg-gray-150 aspect-[4/3] shadow-sm">
                    <img 
                      src={img.url} 
                      alt={img.caption}
                      className="h-full w-full object-cover transition duration-550 group-hover:scale-104"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 p-4 text-white">
                      <p className="text-[11px] font-extrabold">{img.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar Info Column (Join/Registration and contacts) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* CTA JOIN RECRUITMENT */}
            <div className="rounded-2xl border border-amber-400 bg-amber-500/5 p-6 space-y-4 shadow-sm">
              <div className="flex items-center space-x-1.5 text-amber-600">
                <UserPlus className="h-5 w-5" />
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-600">Pendaftaran Anggota Baru</h4>
              </div>
              <h3 className="text-base font-black text-blue-950 leading-tight">Mulai Kembangkan Potensi Terbaik Dirimu!</h3>
              <p className="text-xs text-gray-650 leading-relaxed font-semibold">
                Pintu registrasi internal {activeUkm.shortName} dibuka sepanjang Semester Ganjil. Selesaikan pendaftaran online duga untuk dihubungi oleh pengurus.
              </p>
              
              <button 
                onClick={() => setIsJoinModalOpen(true)}
                className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-900 border border-blue-900 px-5 py-3.5 text-xs font-black text-white hover:bg-blue-955 transition active:scale-95 focus:outline-none"
              >
                <span>Daftar Anggota {activeUkm.shortName}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* CONTACT ORGANISASI */}
            <div className="rounded-2xl border border-gray-150 bg-white p-6 space-y-4 shadow-sm">
              <h4 className="text-xs font-black uppercase text-blue-950 border-b border-gray-100 pb-3">Hubungi Admin UKM</h4>
              
              <div className="space-y-3.5 text-xs text-gray-650 font-semibold">
                
                <div className="flex items-center space-x-3.5">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase text-gray-400">Email Resmi:</p>
                    <a href={`mailto:${activeUkm.contactEmail}`} className="text-[11px] text-blue-900 hover:underline">{activeUkm.contactEmail}</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase text-gray-400">WhatsApp Hotline:</p>
                    <span className="text-[11px] text-gray-800 font-mono">{activeUkm.contactPhone}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
                    <Instagram className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase text-gray-400">Instagram Resmi:</p>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[11px] text-blue-900 hover:underline">{activeUkm.instagram}</a>
                  </div>
                </div>

              </div>
            </div>

            {/* LEGAL CAMPUS REQUIREMENT info box */}
            <div className="rounded-xl bg-slate-50 p-4 border border-gray-150 flex items-start space-x-2.5">
              <ShieldCheck className="h-5 w-5 text-blue-900 shrink-0 mt-0.5" />
              <div className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                <span className="block font-black text-blue-950 uppercase mb-0.5">Keabsahan Ormawa:</span>
                Organ Unit Kegiatan Mahasiswa ini terdaftar sah di bawah Surat Keputusan Rektor nomor SK/045/UPB/2025 serta beroperasi dibina oleh Direktorat Kemahasiswaan.
              </div>
            </div>

          </div>

        </div>

        {/* RECRUITMENT JOIN FORM MODAL */}
        {isJoinModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
              
              <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider">Formulir Lamaran Anggota Baru</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Kirimkan rincian biodata mendaftar ke {activeUkm.name}</p>
                </div>
                <button 
                  onClick={() => setIsJoinModalOpen(false)}
                  className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
                >
                  Tutup
                </button>
              </div>

              <form onSubmit={handleJoinSubmit} className="space-y-4 py-4 overflow-y-auto">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">Nama Lengkap Mahasiswa</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Ade Permana"
                    value={joinName}
                    onChange={(e) => setJoinName(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">NIM Mahasiswa</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Contoh: 311910655"
                      value={joinNim}
                      onChange={(e) => setJoinNim(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">Program Studi</label>
                    <select 
                      value={joinProdi} 
                      onChange={(e) => setJoinProdi(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-800"
                    >
                      <option value="Teknik Informatika">Teknik Informatika</option>
                      <option value="Manajemen">Manajemen</option>
                      <option value="Teknik Industri">Teknik Industri</option>
                      <option value="PGSD">PGSD</option>
                      <option value="Hukum">Hukum</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">Mengapa Ingin Gabung UKM ini?</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Ceritakan minat Anda, pengalaman di bidang seni/olahraga, atau kontribusi nyata yang ingin Anda berikan..."
                    value={joinReason}
                    onChange={(e) => setJoinReason(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                  />
                </div>

                <div className="bg-slate-50 rounded-xl p-3 border border-gray-150 text-[10px] text-gray-500 leading-relaxed font-semibold">
                  *Setelah data terkirim, Whatsapp hotline Pengurus Inti {activeUkm.shortName} segera mengundang Anda dalam agenda Wawancara Kecocokan internal / uji coba performa rintisan.
                </div>

                <div className="flex justify-end gap-2.5 pt-4 border-t border-gray-100">
                  <button 
                    type="button" 
                    onClick={() => setIsJoinModalOpen(false)}
                    className="rounded-lg border border-gray-250 bg-white px-4 py-2.5 text-xs font-extrabold text-gray-650 hover:bg-gray-50"
                  >
                    Batalkan
                  </button>
                  <button 
                    type="submit" 
                    className="rounded-lg bg-blue-900 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-955 transition shadow"
                  >
                    Kirim Lamaran Anggota
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    );
  }

  // DEFAULT RENDER: MAIN DIRECTORY EXPLORE VIEW LIST SCREEN
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12 pb-16">
      
      {/* Title description bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-gray-150 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 text-blue-900">
            <Users className="h-5 w-5 text-amber-500" />
            <span className="text-xs font-black uppercase tracking-widest text-amber-600">Student Directory</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-blue-950">Direktori UKM & Ormawa</h1>
          <p className="text-sm font-semibold text-gray-500">Daftar organisasi, perkumpulan riset dan olahraga, seni budaya, serta unit kerohanian mahasiswa aktif UPB.</p>
        </div>

        <button 
          onClick={() => setIsEstablishModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-900 px-5 py-3 text-xs font-black text-white hover:bg-blue-950 transition shadow shadow-blue-905/10 active:scale-95 cursor-pointer"
        >
          <FilePlus className="h-4.5 w-4.5" />
          <span>Ajukan Pendirian UKM Baru</span>
        </button>
      </div>

      {/* Proposal Establishment Toast Alerts */}
      {showEstablishToast && (
        <div className="flex items-center space-x-3 rounded-xl bg-emerald-55 border border-emerald-250 p-4 text-emerald-900 animate-in slide-in-from-top-4 duration-300">
          <CheckSquare className="h-5.5 w-5.5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-xs font-extrabold">Proposal Usulan Terkirim!</p>
            <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">Berkas perizinan pendirian UKM baru Anda telah dikirim ke Kabiro Kemahasiswaan. Penguji akan menyurvei kelayakan administrasi Anda.</p>
          </div>
        </div>
      )}

      {/* FILTER BUTTONS & LOCAL SEARCH BAR */}
      <div className="rounded-2xl border border-gray-150 bg-white p-6 space-y-5 shadow-sm">
        
        {/* Search Input bar */}
        <div className="relative max-w-lg">
          <input 
            type="text" 
            placeholder="Cari organisasi (Nama organisasi, kerohanian, basket...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs font-semibold text-gray-800 focus:border-blue-900 focus:bg-white focus:outline-none"
          />
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
        </div>

        {/* Filter Categories Chips */}
        <div className="space-y-1.5 pt-1">
          <span className="block text-[10px] uppercase font-black tracking-wide text-gray-400">Klasifikasi rumpun kesiswaan:</span>
          <div className="flex flex-wrap gap-1.5">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition focus:outline-none ${
                  selectedCategory === cat 
                    ? 'bg-blue-900 text-white shadow-sm' 
                    : 'bg-gray-100 text-gray-650 hover:bg-gray-150'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* UKM LIST CARDS GRID CONTAINER */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredUkms.length > 0 ? (
          filteredUkms.map((ukm) => (
            <div 
              key={ukm.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-gray-150 shadow-sm transition hover:shadow-md hover:border-gray-250"
            >
              
              {/* Picture Banner Overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img 
                  src={ukm.bannerUrl} 
                  alt={ukm.name} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                
                {/* Category Overlay tag */}
                <div className="absolute left-3 top-3">
                  <span className="rounded bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                    {ukm.category}
                  </span>
                </div>

                {/* Member counts badge */}
                <div className="absolute right-3 bottom-3 rounded bg-blue-900/90 text-amber-400 text-[10px] font-black px-2 py-0.5 backdrop-blur shadow flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>{ukm.memberCount} Aktif</span>
                </div>
              </div>

              {/* Descriptive Content box */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                
                <div className="space-y-1.5">
                  <h3 className="text-sm font-black text-blue-950 group-hover:text-blue-900 leading-tight">
                    {ukm.name}
                  </h3>
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase">Est. Tahun {ukm.establishedYear}</p>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold line-clamp-3">
                    {ukm.description}
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedUkmId(ukm.id)}
                  className="w-full inline-flex items-center justify-center space-x-1.5 rounded-xl bg-slate-50 border border-gray-150 py-3 text-xs font-black text-blue-955 hover:bg-blue-900 hover:text-white hover:border-blue-900 transition active:scale-95 cursor-pointer"
                >
                  <span>Selengkapnya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>

            </div>
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 py-16 text-center text-xs font-bold text-gray-400">
            Tidak menemukan nama UKM yang cocok dengan pencarian kriteria filter di atas.
          </div>
        )}
      </div>

      {/* ESTABLISH PROPOSAL DEMAND FORM MODAL */}
      {isEstablishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
            
            <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-blue-955 uppercase tracking-wider">Perizinan / Pendirian UKM Baru</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">Daftarkan proposal inisiasi rumpun anyaran Anda ke Biro Kemahasiswaan.</p>
              </div>
              <button 
                onClick={() => setIsEstablishModalOpen(false)}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleEstablishSubmit} className="space-y-4 py-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Nama Usulan UKM Baru</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: UKM Robotika & Kecerdasan Buatan"
                  value={estName}
                  onChange={(e) => setEstName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Klasifikasi Rumpun Bidang</label>
                <select 
                  value={estCat} 
                  onChange={(e) => setEstCat(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-805"
                >
                  <option value="Olahraga">Olahraga</option>
                  <option value="Seni & Budaya">Seni & Budaya</option>
                  <option value="Kerohanian">Kerohanian</option>
                  <option value="Penelitian & Akademik">Penelitian & Akademik</option>
                  <option value="Sosial Kemanusiaan">Sosial Kemanusiaan</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">Dosen Calon Pembina UKM</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Dr. Ir. Supriyadi, M.T. (disertai gelar)"
                  value={estSuper}
                  onChange={(e) => setEstSuper(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Ulasan / Latar Belakang & Tujuan Organisasi</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Deskripsikan mengapa organisasi ini penting didirikan, rincian kompetisi nasional yang ingin di sasar, serta darmabakti yang akan dihasilkan..."
                  value={estDesc}
                  onChange={(e) => setEstDesc(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border border-gray-150 text-[10px] text-gray-500 leading-relaxed font-semibold">
                *Sesuai Lampiran Regulasi Kampus, usulan sah mandiri mendirikan UKM baru WAJIB dilampirkan salinan sekurangnya: tanda tangan basah 20 inisiator pendiri aktif mahasiswa lintas fakultas.
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsEstablishModalOpen(false)}
                  className="rounded-lg border border-gray-250 bg-white px-4 py-2.5 text-xs font-extrabold text-gray-650 hover:bg-gray-50"
                >
                  Batalkan
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-blue-900 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-950 transition shadow"
                >
                  Ajukan Proposal Keabsahan
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
