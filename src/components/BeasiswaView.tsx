import React, { useState, useMemo } from 'react';
import { Scholarship, FAQ } from '@/types';
import { SCHOLARSHIPS, FAQS, SCHOLARSHIP_HERO } from '@/data';
import { BookOpen, Calendar, HelpCircle, ChevronDown, BellRing, PhoneCall, Check, Sparkles, CheckCircle } from 'lucide-react';

export default function BeasiswaView() {
  const [selectedType, setSelectedType] = useState('Semua');
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Form states for Counselor Appointment
  const [consName, setConsName] = useState('');
  const [consNim, setConsNim] = useState('');
  const [consEmail, setConsEmail] = useState('');
  const [consDate, setConsDate] = useState('');
  const [consSlot, setConsSlot] = useState('09:00 - 10:30 WIB');
  const [consLecturer, setConsLecturer] = useState('Drs. Anwar Sanusi, M.Si. (KIP-K Advisor)');

  const typeChips = ['Semua', 'Internal UPB', 'Pemerintah', 'Swasta / CSR'];

  const filterScholarships = useMemo(() => {
    if (selectedType === 'Semua') return SCHOLARSHIPS;
    return SCHOLARSHIPS.filter((s) => s.sourceType === selectedType);
  }, [selectedType]);

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consName || !consNim || !consEmail || !consDate) {
      alert('Mohon isi semua data formulir janji temu!');
      return;
    }

    setIsConsultModalOpen(false);
    setShowToast(true);

    // Reset forms
    setConsName('');
    setConsNim('');
    setConsEmail('');
    setConsDate('');

    setTimeout(() => {
      setShowToast(false);
    }, 4050);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16 pb-16">
      
      {/* Visual Header Banner Widget */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white min-h-[220px] flex items-center p-8">
        <div className="absolute inset-0">
          <img 
            src={SCHOLARSHIP_HERO} 
            alt="Scholarships Banner" 
            className="h-full w-full object-cover object-center opacity-30" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-955 via-blue-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-xl space-y-3">
          <div className="inline-flex items-center space-x-1.5 rounded-full bg-amber-500/15 px-3 py-1 border border-amber-400/20">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">Subsidi & Kesejahteraan</span>
          </div>
          <h1 className="text-2.5xl font-black tracking-tight leading-tight">Portal Layanan & Konsultasi Beasiswa</h1>
          <p className="text-xs text-gray-300 leading-relaxed font-semibold">
            Universitas Pelita Bangsa mendukung pembiayaan kuliah bagi siswa dari keluarga tidak mampu maupun mahasiswa berprestasi nasional melalui skema kemitraan yayasan dan kementerian.
          </p>
        </div>
      </section>

      {/* Booking Succes Toast Alerts */}
      {showToast && (
        <div className="flex items-center space-x-3 rounded-xl bg-gradient-to-r from-teal-50 to-emerald-50 border border-emerald-200 p-4 text-emerald-900 animate-in slide-in-from-top-4 duration-300 shadow-sm">
          <CheckCircle className="h-5.5 w-5.5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-xs font-extrabold font-sans">Konsultasi Terjadwal!</p>
            <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">Tiket janji temu Konseling berhasil disimpan. Cek email info Anda untuk link Zoom / lokasi ruangan loket.</p>
          </div>
        </div>
      )}

      {/* GRID INTERACTIVE CARDS */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-150 pb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-blue-950">Informasi Skema Beasiswa</h2>
            <p className="text-xs font-semibold text-gray-500 mt-1">Saring beasiswa berdasarkan sumber pemberi dana yang sesuai.</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {typeChips.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition focus:outline-none ${
                  selectedType === type
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Scholarships Grid List */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filterScholarships.map((sch) => {
            const isOpen = sch.status === 'Pendaftaran Dibuka';
            const isSoon = sch.status === 'Akan Dibuka';
            
            return (
              <div 
                key={sch.id}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-gray-150 p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="space-y-4">
                  
                  {/* Status Badging Row */}
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{sch.provider}</span>
                    <span className={`rounded-full px-3 py-0.5 text-[9px] font-black uppercase tracking-wider shadow-sm ${
                      isOpen ? 'bg-emerald-50 text-emerald-600' :
                      isSoon ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-500'
                    }`}>
                      {sch.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-black text-blue-950 leading-tight group-hover:text-blue-900">{sch.title}</h3>
                    <p className="text-[11px] font-extrabold text-blue-800 uppercase tracking-widest">{sch.sourceType}</p>
                  </div>

                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                    {sch.description}
                  </p>

                  {/* Coverage Banner panel */}
                  <div className="bg-slate-50 border-l-3 border-amber-500 rounded-r-xl p-3 text-xs">
                    <p className="text-[9px] font-black uppercase tracking-wider text-gray-400">Pemberian Cakupan Beasiswa:</p>
                    <p className="text-blue-950 font-black mt-0.5 leading-snug">{sch.coverage}</p>
                  </div>

                  {/* Requirements point Checklist */}
                  <div className="space-y-2 pt-1 border-t border-gray-100">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-gray-400">Kriteria Persyaratan Adm:</p>
                    <ul className="space-y-1.5 text-xs text-gray-650 font-medium">
                      {sch.requirements.map((req, rIdx) => (
                        <li key={rIdx} className="flex items-start space-x-2">
                          <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Footer apply & Deadline indicators */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-6">
                  <div className="flex items-center space-x-1 text-[10px] text-gray-400 font-bold">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>Batas Akhir Saringan: {sch.deadline}</span>
                  </div>

                  {isOpen ? (
                    <a 
                      href="https://kip-kuliah.kemdikbud.go.id" 
                      target="_blank" 
                      rel="noreferrer"
                      className="rounded-lg bg-blue-900 hover:bg-blue-955 text-white text-xs font-black px-4 py-2 shadow-sm transition"
                    >
                      Daftar Online
                    </a>
                  ) : (
                    <button 
                      disabled
                      className="rounded-lg bg-gray-100 text-gray-400 text-xs font-bold px-4 py-2 cursor-not-allowed"
                    >
                      Saringan Tutup
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* LAYANAN KONSULTASI CALL TO ACTION BANNER */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-950 to-blue-900 border border-blue-950 p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 md:max-w-xl">
          <div className="flex items-center space-x-2 text-amber-400">
            <BellRing className="h-5 w-5 text-amber-400 animate-bounce" />
            <h3 className="text-sm font-black uppercase tracking-wider">Layanan Booking Konseling</h3>
          </div>
          <h2 className="text-xl font-bold">Bingung Memilih Skema Beasiswa yang Cocok?</h2>
          <p className="text-xs text-blue-105 font-medium leading-relaxed">
            Jadwalkan konsultasi offline maupun bimbingan online tatap muka gratis bersama konselor beasiswa (PIK-M) untuk membantu menyempurnakan kesiapan slip KIP dan portofolio Anda.
          </p>
        </div>

        <button 
          onClick={() => setIsConsultModalOpen(true)}
          className="flex items-center space-x-2 rounded-xl bg-amber-500 text-blue-950 font-black px-6 py-4 text-xs tracking-wider shadow-lg shadow-amber-500/10 hover:bg-amber-450 active:scale-95 transition whitespace-nowrap focus:outline-none"
        >
          <PhoneCall className="h-4.5 w-4.5" />
          <span>Atur Jadwal Konsultasi</span>
        </button>
      </section>

      {/* DYNAMIC ACCORDION FAQ */}
      <section className="space-y-6">
        <div className="text-center max-w-md mx-auto space-y-2">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-900">
            <HelpCircle className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-blue-950">Tanya Jawab Seputar Beasiswa (FAQ)</h2>
          <p className="text-xs font-semibold text-gray-500">Kumpulan pertanyaan yang paling sering diajukan mengenai seleksi administrasi beasiswa.</p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((faq) => {
            const isOpen = activeFaqId === faq.id;
            return (
              <div 
                key={faq.id}
                className="rounded-xl border border-gray-150 bg-white shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between text-left p-5 text-xs font-extrabold text-blue-950 hover:bg-slate-50 transition focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-900' : ''}`} />
                </button>
                
                {isOpen && (
                  <div className="border-t border-gray-100 bg-slate-50/50 p-5 text-xs text-gray-600 leading-relaxed font-semibold animate-in slide-in-from-top-2 duration-150">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* KONSULTASI APPOINTMENT INTERACTIVE MODAL */}
      {isConsultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
            
            <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider">Reservasi Jadwal Konseling Beasiswa</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">Atur bimbingan personal intensif tatap muka gratis.</p>
              </div>
              <button 
                onClick={() => setIsConsultModalOpen(false)}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
              >
                Tutup
              </button>
            </div>

            <form onSubmit={handleConsultSubmit} className="space-y-4 py-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Nama Lengkap Mahasiswa</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: Muhammad Farhan"
                  value={consName}
                  onChange={(e) => setConsName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">NIM Mahasiswa</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: 311910891"
                    value={consNim}
                    onChange={(e) => setConsNim(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Alamat Email Aktif</label>
                  <input 
                    type="email" 
                    required
                    placeholder="farhan@student.pelitabangsa.ac.id"
                    value={consEmail}
                    onChange={(e) => setConsEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Pilih Konselor / Advisor Beasiswa</label>
                <select 
                  value={consLecturer} 
                  onChange={(e) => setConsLecturer(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-800"
                >
                  <option value="Drs. Anwar Sanusi, M.Si. (KIP-K Advisor)">Drs. Anwar Sanusi, M.Si. (KIP-K Advisor)</option>
                  <option value="Siti Rokayah, S.Pd., M.A. (Bantuan Yayasan/Internal)">Siti Rokayah, S.Pd., M.A. (Bantuan Yayasan/Internal)</option>
                  <option value="Hatta Rajasa, M.Kom. (Djarum & Swasta Advisor)">Hatta Rajasa, M.Kom. (Djarum & Swasta Advisor)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-955 mb-1">Tanggal Konseling</label>
                  <input 
                    type="date" 
                    required
                    value={consDate}
                    onChange={(e) => setConsDate(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-750"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-blue-950 mb-1">Sesi / Slot Jam Pertemuan</label>
                  <select 
                    value={consSlot} 
                    onChange={(e) => setConsSlot(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs font-bold text-gray-800"
                  >
                    <option value="09:00 - 10:30 WIB">09:00 - 10:30 WIB (Pagi)</option>
                    <option value="11:00 - 12:30 WIB">11:00 - 12:30 WIB (Siang)</option>
                    <option value="14:00 - 15:30 WIB">14:00 - 15:30 WIB (Sore)</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border border-gray-150 text-[10px] text-gray-500 leading-relaxed font-semibold">
                *Adanya kemungkinan pengalihan sesi tatap muka (offline di Gedung Rektorat Lt. 2) secara online via Zoom / Meet jika advisor mendadak memiliki Rapat Senat. Info dikirim H-1 melalui e-mail.
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsConsultModalOpen(false)}
                  className="rounded-lg border border-gray-250 bg-white px-4 py-2.5 text-xs font-extrabold text-gray-605 hover:bg-gray-50"
                >
                  Batalkan
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-blue-900 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-950 transition shadow"
                >
                  Konfirmasi Janji Temu
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
