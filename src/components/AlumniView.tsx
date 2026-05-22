import React, { useState, useMemo } from 'react';
import { Alumni } from '@/types';
import { ALUMNI_LIST } from '@/data';
import { GraduationCap, Search, Filter, RefreshCw, Send, CheckCircle, BarChart3, Database } from 'lucide-react';

export default function AlumniView() {
  const [alumniData, setAlumniData] = useState<Alumni[]>(ALUMNI_LIST);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProdi, setSelectedProdi] = useState('Semua');
  const [selectedTahun, setSelectedTahun] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);

  // Form states for adding tracer report
  const [formName, setFormName] = useState('');
  const [formNim, setFormNim] = useState('');
  const [formProdi, setFormProdi] = useState('Teknik Informatika');
  const [formTahun, setFormTahun] = useState('2023');
  const [formPekerjaan, setFormPekerjaan] = useState('');
  const [formPerusahaan, setFormPerusahaan] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const entriesPerPage = 6;

  // Program Studi options
  const prodis = ['Semua', 'Teknik Informatika', 'Manajemen', 'Teknik Industri', 'PGSD', 'Hukum'];
  // Graduation Year Options
  const tahunLulusOptions = ['Semua', '2023', '2022', '2021', '2020', '2019'];

  // Handle Form Submission
  const handleSubmitTracer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formNim || !formPekerjaan || !formPerusahaan) {
      alert('Semua kolom wajib diisi demi kelengkapan portal tracer study.');
      return;
    }

    const newAlumni: Alumni = {
      id: (alumniData.length + 1).toString(),
      name: formName,
      nim: formNim,
      prodi: formProdi,
      tahunLulus: parseInt(formTahun),
      pekerjaan: formPekerjaan,
      perusahaan: formPerusahaan
    };

    setAlumniData([newAlumni, ...alumniData]);
    setIsModalOpen(false);
    setShowSuccessToast(true);
    
    // reset form fields
    setFormName('');
    setFormNim('');
    setFormPekerjaan('');
    setFormPerusahaan('');

    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4000);
  };

  // Filter & Search Logic
  const filteredAndSearchedAlumni = useMemo(() => {
    return alumniData.filter((alumni) => {
      const matchesSearch = 
        alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.nim.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.pekerjaan.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.perusahaan.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesProdi = selectedProdi === 'Semua' || alumni.prodi === selectedProdi;
      const matchesTahun = selectedTahun === 'Semua' || alumni.tahunLulus === parseInt(selectedTahun);

      return matchesSearch && matchesProdi && matchesTahun;
    });
  }, [alumniData, searchQuery, selectedProdi, selectedTahun]);

  // Pagination calculations
  const totalEntries = filteredAndSearchedAlumni.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  
  const paginatedAlumni = useMemo(() => {
    const startIndex = (currentPage - 1) * entriesPerPage;
    return filteredAndSearchedAlumni.slice(startIndex, startIndex + entriesPerPage);
  }, [filteredAndSearchedAlumni, currentPage]);

  const handlePageChange = (pageNum: number) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  // 1. Data Chart 1: Jumlah Lulusan Per Tahun (Bar Chart Data)
  // 2019: 1100, 2020: 1350, 2021: 1540, 2022: 1720, 2023: 1980
  const barChartData = [
    { year: 2019, count: 1100, color: '#3B82F6' },
    { year: 2020, count: 1350, color: '#2563EB' },
    { year: 2021, count: 1540, color: '#1D4ED8' },
    { year: 2022, count: 1720, color: '#1E40AF' },
    { year: 2023, count: 1980, color: '#1E3A8A' }
  ];

  // 2. Data Chart 2: Distribusi Prodi Donut Chart (2023)
  // Informatika 32%, Manajemen 25%, Hukum 15%, PGSD 12%, Industri 16%
  const donutChartData = [
    { name: 'Informatika', pct: 32, value: 633, color: '#1E3A8A', angleStart: 0, angleEnd: 115.2 },
    { name: 'Manajemen', pct: 25, value: 495, color: '#E5A93B', angleStart: 115.2, angleEnd: 205.2 },
    { name: 'Hukum', pct: 15, value: 297, color: '#10B981', angleStart: 205.2, angleEnd: 259.2 },
    { name: 'PGSD', pct: 12, value: 238, color: '#8B5CF6', angleStart: 259.2, angleEnd: 302.4 },
    { name: 'Industri', pct: 16, value: 317, color: '#EC4899', angleStart: 302.4, angleEnd: 360 }
  ];

  // SVG calculations for donut path segments
  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Page Title & Intro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-gray-150 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 text-blue-900">
            <GraduationCap className="h-5 w-5 text-amber-500" />
            <span className="text-xs font-black uppercase tracking-widest text-amber-600">Alumni Relations</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-blue-950">Portal Tracer Study & Alumni</h1>
          <p className="text-sm font-semibold text-gray-500">Pemetaan sebaran statistik lulusan Universitas Pelita Bangsa di jajaran industri nasional.</p>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-900 px-5 py-3 text-xs font-black text-white hover:bg-blue-950 transition shadow shadow-blue-900/10 active:scale-95"
        >
          <Send className="h-4 w-4" />
          <span>Update Data Tracer</span>
        </button>
      </div>

      {/* Success Notification Alert */}
      {showSuccessToast && (
        <div className="flex items-center space-x-3 rounded-xl bg-emerald-55 border border-emerald-200 p-4 text-emerald-900 animate-in slide-in-from-top-4 duration-305">
          <CheckCircle className="h-5.5 w-5.5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-xs font-extrabold">Data Profil Alumni Terkirim!</p>
            <p className="text-[11px] text-emerald-800 font-medium mt-0.5">Terima kasih telah berkontribusi memperbaharui data Tracer Study Universitas Pelita Bangsa.</p>
          </div>
        </div>
      )}

      {/* CHARTS METRIC CARDS (Using high precision interactive Custom SVG graphs) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* Chart 1: Bar Chart */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-sm flex flex-col justify-between min-h-[360px]">
          <div className="border-b border-gray-100 pb-3">
            <div className="flex items-center space-x-2 text-blue-950">
              <BarChart3 className="h-4.5 w-4.5 text-blue-900" />
              <h3 className="text-sm font-extrabold">Statistik Jumlah Lulusan Per Tahun</h3>
            </div>
            <p className="text-[11px] text-gray-400 mt-0.5">Laju pertumbuhan kuantitas alumni 5 tahun terakhir (2019 - 2023)</p>
          </div>

          <div className="flex items-end justify-between h-48 pt-6 relative px-4">
            {/* Guide Gridlines */}
            <div className="absolute inset-x-0 top-6 bottom-0 flex flex-col justify-between pointer-events-none">
              <div className="border-t border-gray-100 w-full text-[10px] text-gray-300 pt-0.5">2000</div>
              <div className="border-t border-gray-100 w-full text-[10px] text-gray-300 pt-0.5">1500</div>
              <div className="border-t border-gray-100 w-full text-[10px] text-gray-300 pt-0.5">1000</div>
              <div className="border-t border-gray-100 w-full text-[10px] text-gray-300 pt-0.5">500</div>
            </div>

            {/* Bars Column List */}
            {barChartData.map((data, index) => {
              const barHeightPct = `${(data.count / 2100) * 100}%`;
              const isHovered = hoveredBar === index;
              return (
                <div 
                  key={index} 
                  className="flex flex-col items-center flex-1 group z-10"
                  onMouseEnter={() => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <div className="relative w-12 sm:w-16 flex items-end h-32">
                    {/* Hover tooltip widget */}
                    {isHovered && (
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-blue-950 text-white text-[10px] font-black rounded px-2 py-0.5 shadow z-20 pointer-events-none whitespace-nowrap">
                        {data.count} Lulusan
                      </div>
                    )}
                    <div 
                      style={{ height: barHeightPct }}
                      className={`w-full rounded-t-lg transition-all duration-300 cursor-pointer ${
                        isHovered ? 'bg-amber-500 scale-x-105 shadow-md shadow-amber-500/10' : 'bg-blue-900'
                      }`}
                    ></div>
                  </div>
                  <span className="text-xs font-extrabold text-blue-950 tracking-tight mt-2.5">{data.year}</span>
                </div>
              );
            })}
          </div>
          <div className="bg-slate-50 border-t border-gray-100 px-4 py-2 text-center rounded-lg mt-4">
            <span className="text-[10px] font-bold text-gray-400">Total Alumni On-going terdaftar sistem: <strong className="text-blue-950 font-extrabold">8,700 Mahasiswa</strong></span>
          </div>
        </div>

        {/* Chart 2: Donut Chart */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-sm flex flex-col justify-between min-h-[360px]">
          <div className="border-b border-gray-100 pb-3">
            <div className="flex items-center space-x-2 text-blue-950">
              <Database className="h-4.5 w-4.5 text-blue-900" />
              <h3 className="text-sm font-extrabold">Distribusi Lulusan Per Program Studi (2023)</h3>
            </div>
            <p className="text-[11px] text-gray-400 mt-0.5">Pembagian alumni berdasarkan persentase lulusan sarjana angkatan 2023</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around py-4 gap-6">
            
            {/* Interactive Donut SVG */}
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg className="h-full w-full rotate-[-95deg]" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#F3F4F6" strokeWidth="4"></circle>
                
                {/* 1. Informatika 32% */}
                <circle 
                  cx="21" cy="21" r="15.915" fill="transparent" stroke="#1E3A8A" strokeWidth="5.5"
                  strokeDasharray="32 68" strokeDashoffset="0"
                  className="transition-all duration-300 cursor-pointer hover:stroke-[7]"
                  onMouseEnter={() => setHoveredSlice('Informatika (32%)')}
                  onMouseLeave={() => setHoveredSlice(null)}
                ></circle>

                {/* 2. Industri 16% */}
                <circle 
                  cx="21" cy="21" r="15.915" fill="transparent" stroke="#EC4899" strokeWidth="5.5"
                  strokeDasharray="16 84" strokeDashoffset="-32"
                  className="transition-all duration-300 cursor-pointer hover:stroke-[7]"
                  onMouseEnter={() => setHoveredSlice('Industri (16%)')}
                  onMouseLeave={() => setHoveredSlice(null)}
                ></circle>

                {/* 3. Manajemen 25% */}
                <circle 
                  cx="21" cy="21" r="15.915" fill="transparent" stroke="#E5A93B" strokeWidth="5.5"
                  strokeDasharray="25 75" strokeDashoffset="-48"
                  className="transition-all duration-300 cursor-pointer hover:stroke-[7]"
                  onMouseEnter={() => setHoveredSlice('Manajemen (25%)')}
                  onMouseLeave={() => setHoveredSlice(null)}
                ></circle>

                {/* 4. Hukum 15% */}
                <circle 
                  cx="21" cy="21" r="15.915" fill="transparent" stroke="#10B981" strokeWidth="5.5"
                  strokeDasharray="15 85" strokeDashoffset="-73"
                  className="transition-all duration-300 cursor-pointer hover:stroke-[7]"
                  onMouseEnter={() => setHoveredSlice('Hukum (15%)')}
                  onMouseLeave={() => setHoveredSlice(null)}
                ></circle>

                {/* 5. PGSD 12% */}
                <circle 
                  cx="21" cy="21" r="15.915" fill="transparent" stroke="#8B5CF6" strokeWidth="5.5"
                  strokeDasharray="12 88" strokeDashoffset="-88"
                  className="transition-all duration-300 cursor-pointer hover:stroke-[7]"
                  onMouseEnter={() => setHoveredSlice('PGSD (12%)')}
                  onMouseLeave={() => setHoveredSlice(null)}
                ></circle>
              </svg>

              {/* Central text for Donut */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sektor</span>
                <span className="text-xs font-black text-blue-950 mt-0.5 truncate max-w-[100px]">
                  {hoveredSlice ? hoveredSlice.split(' ')[0] : 'UPB 2023'}
                </span>
                <span className="text-[9px] text-gray-500 font-bold">{hoveredSlice ? hoveredSlice.split(' ')[1] : '1,980 Lulus'}</span>
              </div>
            </div>

            {/* Side Legends list */}
            <div className="space-y-2 max-w-[160px] w-full text-xs">
              {donutChartData.map((legend, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="h-2.5 w-2.5 rounded shrink-0" style={{ backgroundColor: legend.color }}></span>
                    <span className="font-semibold text-gray-600 text-[11px] truncate max-w-[90px]">{legend.name}</span>
                  </div>
                  <span className="font-extrabold text-blue-950 text-[11px]">{legend.pct}%</span>
                </div>
              ))}
            </div>

          </div>
          
          <div className="text-[10px] text-gray-400 text-center pb-1">
            *Arahkan kursor pada lingkaran donut untuk rincian program studi
          </div>

        </div>

      </div>

      {/* SEARCHABLE DATA TABLE PORTLET */}
      <div className="rounded-2xl border border-gray-150 bg-white shadow-sm overflow-hidden">
        
        {/* Table Filters Header row */}
        <div className="p-6 border-b border-gray-150 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider">Direktori & Tracer Temuan Alumni</h3>
            <div className="flex items-center space-x-1.5 text-[9px] font-bold bg-amber-500/10 text-amber-700 px-2.5 py-1 rounded">
              <span>Terbukti Lolos Saringan Audit</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            
            {/* Search inputs */}
            <div className="md:col-span-6 relative">
              <input 
                type="text" 
                placeholder="Cari Alumni (Nama, NIM, Pekerjaan, Perusahaan...)"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs font-semibold text-gray-800 focus:border-blue-900 focus:bg-white focus:outline-none"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
            </div>

            {/* Filter Prodi */}
            <div className="md:col-span-3 flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400 shrink-0" />
              <select 
                value={selectedProdi} 
                onChange={(e) => { setSelectedProdi(e.target.value); setCurrentPage(1); }}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-xs font-bold text-gray-700 focus:border-blue-900"
              >
                {prodis.map((prod, idx) => (
                  <option key={idx} value={prod}>{prod === 'Semua' ? 'Semua Prodi' : prod}</option>
                ))}
              </select>
            </div>

            {/* Filter Angkatan/Tahun */}
            <div className="md:col-span-3 flex items-center space-x-2">
              <RefreshCw className="h-4 w-4 text-gray-400 shrink-0" />
              <select 
                value={selectedTahun} 
                onChange={(e) => { setSelectedTahun(e.target.value); setCurrentPage(1); }}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-xs font-bold text-gray-700 focus:border-blue-900"
              >
                {tahunLulusOptions.map((thn, idx) => (
                  <option key={idx} value={thn}>{thn === 'Semua' ? 'Semua Angkatan' : `Lulusan ${thn}`}</option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Dense Responsive Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-150 text-[10px] uppercase font-black tracking-wider text-blue-950">
                <th className="py-4.5 px-6">Nama Alumni</th>
                <th className="py-4.5 px-6">NIM / Prodi</th>
                <th className="py-4.5 px-6">Tahun Lulus</th>
                <th className="py-4.5 px-6">Pekerjaan Saat Ini</th>
                <th className="py-4.5 px-6 text-right">Perusahaan / Instansi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
              {paginatedAlumni.length > 0 ? (
                paginatedAlumni.map((alumni) => (
                  <tr key={alumni.id} className="hover:bg-slate-50/55 transition duration-150">
                    <td className="py-4 px-6">
                      <p className="font-extrabold text-blue-950">{alumni.name}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-mono text-[10px] text-gray-400">{alumni.nim}</p>
                      <p className="text-[10px] text-blue-900 font-bold">{alumni.prodi}</p>
                    </td>
                    <td className="py-4 px-6 text-slate-900 font-extrabold">
                      {alumni.tahunLulus}
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-800">
                      {alumni.pekerjaan}
                    </td>
                    <td className="py-4 px-6 text-right font-extrabold text-blue-950">
                      {alumni.perusahaan}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs font-bold text-gray-400">
                    Tidak menemukan nama alumni yang cocok dengan pencarian atau kriteria saringan di atas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-150 bg-slate-50/50 px-6 py-4">
            <span className="text-xs text-gray-400">
              Menampilkan <strong className="text-gray-700">{(currentPage - 1) * entriesPerPage + 1}-{Math.min(currentPage * entriesPerPage, totalEntries)}</strong> dari <strong className="text-gray-700">{totalEntries}</strong> data alumni.
            </span>
            <div className="flex items-center space-x-1">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-extrabold text-gray-650 hover:bg-gray-50 focus:outline-none disabled:opacity-40"
              >
                Kembali
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold focus:outline-none ${
                    currentPage === page
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'border border-gray-200 bg-white text-gray-650 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-extrabold text-gray-650 hover:bg-gray-50 focus:outline-none disabled:opacity-40"
              >
                Lanjut
              </button>
            </div>
          </div>
        )}

      </div>

      {/* DETAILED MODAL: UPDATE TRACER FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl overflow-hidden max-h-[95vh] flex flex-col animate-in zoom-in-95 duration-200">
            
            <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider">Perbaharui Data Tracer Study</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">Berikan sumbangsih data karir Anda untuk kemandirian info kampus.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleSubmitTracer} className="space-y-4 py-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Nama Lengkap Alumni</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Prastyo Wibowo, S.Kom."
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Nomor Induk Mahasiswa (NIM)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: 311910245"
                    value={formNim}
                    onChange={(e) => setFormNim(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Tahun Kelulusan</label>
                  <select 
                    value={formTahun}
                    onChange={(e) => setFormTahun(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-805"
                  >
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                    <option value="2020">2020</option>
                    <option value="2019">2019</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Program Studi Kelulusan</label>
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
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Pekerjaan / Jabatan Saat Ini</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Senior Fullstack Developer / HR Specialist"
                  value={formPekerjaan}
                  onChange={(e) => setFormPekerjaan(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Perusahaan / Instansi Lokasi Kerja</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: PT Tokopedia Indonesia / SD N Cikarang"
                  value={formPerusahaan}
                  onChange={(e) => setFormPerusahaan(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border border-gray-150 text-[10px] text-gray-500 leading-relaxed font-semibold">
                *Data yang Anda kirimkan akan di verifikasi secara manual berkala oleh Humas Hubungan Alumni untuk menjamin orisinalitas riset tracer study.
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-gray-250 bg-white px-4 py-2.5 text-xs font-extrabold text-gray-600 hover:bg-gray-50"
                >
                  Batalkan
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-blue-900 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-950 transition shadow"
                >
                  Simpan Laporan
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
