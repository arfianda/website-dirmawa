import React, { useState, useMemo } from 'react';
import { Achievement } from '@/types';
import { ACHIEVEMENTS } from '@/data';
import { Trophy, Filter, Calendar, Award, Star, Search, PlusCircle, CheckCircle } from 'lucide-react';

export default function PrestasiView() {
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('Semua');
  const [selectedLevel, setSelectedLevel] = useState('Semua');
  const [selectedCat, setSelectedCat] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Form states for submitting new achievement
  const [formName, setFormName] = useState('');
  const [formProdi, setFormProdi] = useState('Teknik Informatika');
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCat, setFormCat] = useState('Akademik');
  const [formLevel, setFormLevel] = useState('Nasional');
  const [formYear, setFormYear] = useState('2026');

  const filterYears = ['Semua', '2026', '2025', '2024'];
  const filterLevels = ['Semua', 'Internasional', 'Nasional', 'Provinsi'];
  const filterCategories = ['Semua', 'Akademik', 'Olahraga', 'Seni & Budaya'];

  // Submit Handler for student achievement
  const handleSubmitAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formTitle || !formDesc) {
      alert('Mohon isi semua data yang wajib dilampirkan!');
      return;
    }

    // Assign mock image based on selected category for a beautiful visual
    let mockImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDWiZdr7RMMupZWWOtu_F-EAgZ2XtpGEpF_ckrdoxlaW2WqLB3ufAubiNbZB6R-ULSyg2dke5E7PBwrn-A0AJsvZwXa6He5rOs0EtBZXewVJTFW2oL287uldZ7zhL30vPT4MmvrDwe-DlF9GpY3hUg-Swzs1qhX8JmoDWpggjjtS7woa0HiL1KACskNsVYkSRzpLCMZnk3ZrZz6irMYLO4PncX-rB1CL_TOdLISdxRUcdgktmO2Lp2bfXAuV4DFiYQw3WWb2awWAI';
    if (formCat === 'Olahraga') {
      mockImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN-pfkVy3IKWGY2iSZwKYnAnsXp_FBsHXJrzosltyBbe9eu-mEL-mJ0yX2dK6jp6Q8-jbLXJp0aQqXee_CZ4eSHYb_ubLcyl1WNo-yeR5Zrmx9uJ6v-5H_OIGecyiC-vC7VskzPhhsyRhri8sa65L3LEZgK5KlL_iIugyMS785mn40n4VnsjwGad3flH0ZFzvUjmPYuj3_z-sm6PVUs6iPZNr79ojsB6J-nDnMcI0D6z0qTfdISjYfwR-np9dIr0UzqlAxP1ZPX1A';
    } else if (formCat === 'Seni & Budaya') {
      mockImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9djpF7T_W2a2nzD_pc1SW2EDvT4juTNUwcX-5ZgOGqrmW2ZIG-O1pgnX9GGMMzWTUudfTp8WGBXmoqGgCYwu1IjlLciAIy8UvH16ao0lKwBdd8kSadg3OLei9caW8UW8iYXAJoGxlu4uCA68J_Wv-FMww2ilmYTWA_tL1MDh2TI-7NPHxrbW8BSiGyboVVa_srQ37lUiKVFXWZ5MztXfE71mFqP_gtUE-cVy7Cl3jgwjtxwoi3ZJ2rUUSnCpXGLiHLrZJ83PfzVg';
    }

    const newRecord: Achievement = {
      id: (achievements.length + 1).toString(),
      studentName: formName,
      prodi: formProdi,
      title: formTitle,
      description: formDesc,
      category: formCat as 'Akademik' | 'Olahraga' | 'Seni & Budaya',
      level: formLevel as 'Internasional' | 'Nasional' | 'Provinsi',
      year: parseInt(formYear),
      imageUrl: mockImg
    };

    setAchievements([newRecord, ...achievements]);
    setIsModalOpen(false);
    setShowToast(true);

    // reset forms
    setFormName('');
    setFormTitle('');
    setFormDesc('');

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  // Filtration logic
  const filteredAchievements = useMemo(() => {
    return achievements.filter((ach) => {
      const matchesSearch = 
        ach.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ach.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ach.prodi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ach.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesYear = selectedYear === 'Semua' || ach.year.toString() === selectedYear;
      const matchesLevel = selectedLevel === 'Semua' || ach.level === selectedLevel;
      const matchesCat = selectedCat === 'Semua' || ach.category === selectedCat;

      return matchesSearch && matchesYear && matchesLevel && matchesCat;
    });
  }, [achievements, searchQuery, selectedYear, selectedLevel, selectedCat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Upper Title Description */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-gray-150 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 text-blue-900">
            <Trophy className="h-5 w-5 text-amber-500" />
            <span className="text-xs font-black uppercase tracking-widest text-amber-600">Panggung Mahasiswa</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-blue-950">Panggung Prestasi Mahasiswa</h1>
          <p className="text-sm font-semibold text-gray-500">Arsip kehormatan dan apresiasi resmi pencapaian civitas akademika Universitas Pelita Bangsa.</p>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-black text-blue-950 hover:bg-amber-450 transition shadow shadow-amber-500/10 active:scale-95"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          <span>Klaim Sertifikat Prestasi</span>
        </button>
      </div>

      {/* Submission Success Toast */}
      {showToast && (
        <div className="flex items-center space-x-3 rounded-xl bg-emerald-55 border border-emerald-250 p-4 text-emerald-900 animate-in slide-in-from-top-4 duration-300">
          <CheckCircle className="h-5.5 w-5.5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-xs font-extrabold">Berkas Prestasi Diserahkan!</p>
            <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">Laporan audit prestasi Anda telah tercatat dengan baik. Tunggu validasi verifikatur juri untuk reward insentif.</p>
          </div>
        </div>
      )}

      {/* FILTER BUTTON TILES SECTION */}
      <div className="rounded-2xl border border-gray-150 bg-white p-6 space-y-5 shadow-sm">
        
        {/* Search input field */}
        <div className="relative max-w-lg">
          <input 
            type="text" 
            placeholder="Cari prestasi (Nama, perlombaan, deskripsi judul...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs font-semibold text-gray-800 focus:border-blue-900 focus:bg-white focus:outline-none"
          />
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
        </div>

        {/* Multi-tier filters rows */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 pt-2">
          
          {/* Filter 1: Kategori */}
          <div className="space-y-1.5 animate-in fade-in duration-150">
            <span className="block text-[10px] uppercase font-black tracking-wide text-gray-400">Rumpun Bidang</span>
            <div className="flex flex-wrap gap-1.5">
              {filterCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCat(c)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition focus:outline-none ${
                    selectedCat === c 
                      ? 'bg-blue-900 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-150'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 2: Tingkat Tingkatan */}
          <div className="space-y-1.5 animate-in fade-in duration-150">
            <span className="block text-[10px] uppercase font-black tracking-wide text-gray-400">Tingkat Penyelenggaraan</span>
            <div className="flex flex-wrap gap-1.5">
              {filterLevels.map((l) => (
                <button
                  key={l}
                  onClick={() => setSelectedLevel(l)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition focus:outline-none ${
                    selectedLevel === l 
                      ? 'bg-blue-900 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-150'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 3: Tahun Perolehan */}
          <div className="space-y-1.5 animate-in fade-in duration-150">
            <span className="block text-[10px] uppercase font-black tracking-wide text-gray-400">Tahun Perolehan Medali</span>
            <div className="flex flex-wrap gap-1.5">
              {filterYears.map((y) => (
                <button
                  key={y}
                  onClick={() => setSelectedYear(y)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition focus:outline-none ${
                    selectedYear === y 
                      ? 'bg-blue-900 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-150'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* ACHIEVEMENTS GRID CARDS SHOWCASE */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredAchievements.length > 0 ? (
          filteredAchievements.map((ach) => (
            <div 
              key={ach.id} 
              className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-gray-150 shadow-sm transition hover:shadow-md"
            >
              
              {/* Card visual banner overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img 
                  src={ach.imageUrl} 
                  alt={ach.title} 
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                
                {/* Level Tag Overlay */}
                <div className="absolute left-3 top-3 flex space-x-1.5">
                  <span className="rounded bg-amber-500 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-blue-950 shadow">
                    Tingkat {ach.level}
                  </span>
                  <span className="rounded bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                    {ach.category}
                  </span>
                </div>

                <div className="absolute right-3 bottom-3 rounded-full bg-slate-950/70 p-1.5 text-amber-400 backdrop-blur-md">
                  <Star className="h-4.5 w-4.5 fill-current" />
                </div>
              </div>

              {/* Descriptions & Student name metadata */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                
                <div className="space-y-2.5">
                  <p className="text-[10px] font-extrabold text-blue-900 tracking-wider flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Lapor Terbit Perolehan: {ach.year}</span>
                  </p>
                  
                  <h3 className="text-sm font-black text-blue-950 leading-snug line-clamp-2">
                    {ach.title}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed font-semibold line-clamp-3">
                    {ach.description}
                  </p>
                </div>

                {/* Foot card detailing */}
                <div className="bg-slate-50 rounded-xl p-3 border border-gray-100 flex items-start space-x-2.5 mt-2">
                  <Award className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[10px] font-black uppercase text-blue-950 leading-none">Pebisnis / Delegasi:</h5>
                    <p className="text-[11px] font-bold text-gray-800 tracking-tight mt-1 leading-tight line-clamp-1">{ach.studentName}</p>
                    <p className="text-[10px] text-gray-500 font-bold mt-0.5">{ach.prodi}</p>
                  </div>
                </div>

              </div>

            </div>
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 py-16 text-center text-xs font-bold text-gray-400">
            Tidak menemukan rekaman prestasi yang sesuai dengan kriteria penyaringan filter di atas.
          </div>
        )}
      </div>

      {/* PRESTASI SUBMISSION FORM MODAL PORTAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
            
            <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider">Klaim Sertifikat & Input Prestasi</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">Entri ini akan divalidasi oleh Biro Kemahasiswaan untuk insentif duga.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSubmitAchievement} className="space-y-4 py-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Nama Lengkap Peraih Prestasi</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Siti Rahmawati"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Program Studi</label>
                  <select 
                    value={formProdi} 
                    onChange={(e) => setFormProdi(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-805"
                  >
                    <option value="Teknik Informatika">Teknik Informatika</option>
                    <option value="Manajemen">Manajemen</option>
                    <option value="Teknik Industri">Teknik Industri</option>
                    <option value="PGSD">PGSD</option>
                    <option value="Hukum">Hukum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Tahun Perolehan</label>
                  <select 
                    value={formYear} 
                    onChange={(e) => setFormYear(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-850"
                  >
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Rumpun Bidang</label>
                  <select 
                    value={formCat} 
                    onChange={(e) => setFormCat(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-850"
                  >
                    <option value="Akademik">Akademik</option>
                    <option value="Olahraga">Olahraga</option>
                    <option value="Seni & Budaya">Seni & Budaya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">Tingkat Penyelenggaraan</label>
                  <select 
                    value={formLevel} 
                    onChange={(e) => setFormLevel(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-850"
                  >
                    <option value="Internasional">Internasional</option>
                    <option value="Nasional">Nasional</option>
                    <option value="Provinsi">Provinsi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Nama Lomba / Deskripsi Juara</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Juara 1 Nasional Lomba Esai Ilmiah"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Ulasan / Detail Singkat Pencapaian</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Tuliskan gagasan riset, rincian skor babak penentu, atau andil kontribusi tim Anda..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border border-gray-150 text-[10px] text-gray-500 leading-relaxed font-semibold">
                *Wajib mengunggah berkas salinan Sertifikat Kejuaraan ASLI & Foto Dokumentasi podium fisik untuk verifikasi lanjutan di loket Kemahasiswaan Gedung A.
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-gray-250 bg-white px-4 py-2.5 text-xs font-extrabold text-gray-650 hover:bg-gray-50"
                >
                  Batalkan
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-blue-900 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-950 transition shadow"
                >
                  Klaim & Publikasi
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
