import React, { useState } from 'react';
import { TabId, News } from '@/types';
import { HERO_IMAGE, NEWS_LIST, AGENDA_LIST } from '@/data';
import { BookOpen, Trophy, Users, GraduationCap, ArrowRight, Calendar, MapPin, Clock, Newspaper, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: TabId) => void;
  onSearchGlobal: (query: string) => void;
  setSelectedUkmId: (id: string) => void;
}

export default function HomeView({ setActiveTab, onSearchGlobal, setSelectedUkmId }: HomeViewProps) {
  const [selectedNews, setSelectedNews] = useState<News | null>(null);

  // Loading states for skeleton screens
  const [isHeroLoading, setIsHeroLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [isServicesLoading, setIsServicesLoading] = useState(true);
  const [isNewsLoading, setIsNewsLoading] = useState(true);

  // Simulate loading delays for demo purposes
  // In a real app, these would be set based on actual data fetching
  React.useEffect(() => {
    // Simulate staggered loading times
    const heroTimer = setTimeout(() => setIsHeroLoading(false), 800);
    const statsTimer = setTimeout(() => setIsStatsLoading(false), 1200);
    const servicesTimer = setTimeout(() => setIsServicesLoading(false), 1000);
    const newsTimer = setTimeout(() => setIsNewsLoading(false), 1500);

    return () => {
      clearTimeout(heroTimer);
      clearTimeout(statsTimer);
      clearTimeout(servicesTimer);
      clearTimeout(newsTimer);
    };
  }, []);

  const stats = [
    { label: 'Mahasiswa Aktif', value: '12,450+', desc: 'Inovasi & Pembelajaran', color: 'from-blue-600 to-blue-800' },
    { label: 'Unit Kegiatan Mahasiswa', value: '24 Active', desc: 'Minat, Bakat & Seni', color: 'from-amber-500 to-amber-600' },
    { label: 'Prestasi Nasional/Intl', value: '145+ Rekor', desc: 'Piala Ganesa Ganjil', color: 'from-emerald-500 to-teal-600' },
    { label: 'Alumni Sukses Kerja', value: '8,700+', desc: 'Tersebar di Industri', color: 'from-purple-500 to-indigo-650' },
  ];

  const categoriesUkm = [
    { title: 'Olahraga', desc: 'Basket, Futsal, Voli, Badminton', count: '6 UKM' },
    { title: 'Seni & Budaya', desc: 'Teater, Paduan Suara, Seni Tari, Fotografi', count: '5 UKM' },
    { title: 'Kerohanian', desc: 'LDK Al-Hurriyah, Persekutuan Mahasiswa Kristen', count: '3 UKM' },
    { title: 'Penelitian & Akademik', desc: 'Pusat Riset Mahasiswa, Debat Forum, Robotik', count: '4 UKM' },
    { title: 'Sosial Kemanusiaan', desc: 'KSR PMI, Pramuka, Menwa, Mapala', count: '6 UKM' },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Hero Section */}
      {isHeroLoading ? (
        <section className="relative overflow-hidden bg-slate-900 text-white">
          {/* Decorative background image skeleton */}
          <div className="absolute inset-0">
            <div
              className="h-full w-full bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950 animate-pulse"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
            <div className="max-w-2xl space-y-6">
              {/* Skeleton for logo and title */}
              <div className="space-y-4">
                {/* Logo skeleton */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700/50 animate-pulse" />

                {/* Title skeleton */}
                <div className="space-y-3">
                  <div className="h-4 w-32 bg-slate-700/50 rounded animate-pulse" />
                  <div className="h-4 w-48 bg-slate-700/50 rounded animate-pulse" />
                  <p className="h-6 w-60 bg-slate-700/50 rounded animate-pulse" />
                </div>
              </div>

              {/* Skeleton for quick actions */}
              <div className="flex flex-wrap gap-3.5 pt-4">
                <div className="flex items-center space-x-2 rounded-xl bg-slate-700/50 px-6 py-3.5 text-sm font-bold text-slate-300 animate-pulse">
                  <span className="w-20 h-4 bg-slate-700/50 rounded animate-pulse" />
                  <span className="h-4 w-4 bg-slate-700/50 rounded animate-pulse" />
                </div>
                <div className="flex items-center space-x-2 rounded-xl bg-slate-700/50 px-6 py-3.5 text-sm font-bold text-slate-300 animate-pulse">
                  <span className="w-28 h-4 bg-slate-700/50 rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden bg-slate-900 text-white">

          {/* Decorative background image */}
          <div className="absolute inset-0">
            <img
              src={HERO_IMAGE}
              alt="Universitas Pelita Bangsa Student Hall"
              className="h-full w-full object-cover object-center opacity-30 scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-955 via-blue-950/90 to-transparent"></div>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
            <div className="max-w-2xl space-y-6">

              <div className="inline-flex items-center space-x-2 rounded-full bg-amber-500/10 px-3.5 py-1.5 border border-amber-400/20">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">DIREKTORAT KEMAHASISWAAN</span>
              </div>

              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5.5xl leading-none">
                Membentuk Generasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-200">Unggul & Berkarakter</span>
              </h1>

              <p className="text-base text-gray-300 sm:text-lg leading-relaxed font-medium">
                Selamat datang di portal kemahasiswaan Universitas Pelita Bangsa. Kami berkomitmen dalam mengawal pembinaan soft skills, kesejahteraan beasiswa, prestasi, dan jaringan alumni berdaya saing global.
              </p>

              {/* Quick Actions Router */}
              <div className="flex flex-wrap gap-3.5 pt-4">
                <button
                  onClick={() => setActiveTab('beasiswa')}
                  className="flex items-center space-x-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-blue-950 shadow-lg shadow-amber-500/20 hover:bg-amber-450 transition active:scale-95"
                >
                  <span>Daftar Beasiswa</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
                <button
                  onClick={() => setActiveTab('ukm')}
                  className="flex items-center space-x-2 rounded-xl bg-white/10 backdrop-blur border border-white/15 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition active:scale-95"
                >
                  <span>Eksplor UKM Kampus</span>
                </button>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 2. Headline Statistics Section */}
      {isStatsLoading ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Four statistic card skeletons */}
            <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
            <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
            <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
            <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md border border-gray-150 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                {/* Highlight bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-900 to-amber-500"></div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{stat.label}</p>
                <p className="text-2.5xl font-extrabold tracking-tight text-blue-950 mt-1.5">{stat.value}</p>
                <p className="text-xs font-semibold text-gray-500 mt-1">{stat.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Layanan Utama - Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2.5xl font-black tracking-tight text-blue-950">Layanan & Portal Utama</h2>
          <p className="text-sm font-medium text-gray-500">Beragam loket informasi digital untuk menunjang kebutuhan administratif dan perkuliahan mahasiswa Universitas Pelita Bangsa.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          
          {/* Card 1: Beasiswa Portal (Large Bento) */}
          <div className="md:col-span-8 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 to-sky-950 text-white p-8 flex flex-col justify-between shadow-md border border-blue-950 min-h-[300px]">
            <div className="space-y-3.5 max-w-md">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                <BookOpen className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-xl font-extrabold tracking-tight">Portal Pengajuan Beasiswa Ganjil</h3>
              <p className="text-xs text-blue-100 leading-relaxed font-medium">
                Pendaftaran KIP-Kuliah, Beasiswa Berprestasi Yayasan, serta Bantuan Dana Belajar Tanggap Bekasi sekarang dikelola satu pintu online. Pantau saringan verifikasi administrasi Anda secara realtime.
              </p>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-6">
              <span className="text-xs font-bold text-amber-300">2 Beasiswa Utama Sedang Dibuka</span>
              <button 
                onClick={() => setActiveTab('beasiswa')}
                className="flex items-center space-x-1.5 text-xs font-extrabold uppercase tracking-wider text-white hover:text-amber-300 transition focus:outline-none"
              >
                <span>Situs Beasiswa</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Panggung Prestasi (Small Bento) */}
          <div className="md:col-span-4 rounded-2xl bg-white p-8 flex flex-col justify-between shadow-md border border-gray-150 transition hover:shadow-lg min-h-[300px]">
            <div className="space-y-3.5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                <Trophy className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-lg font-extrabold tracking-tight text-blue-950">Database Karya & Prestasi</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Klaim penghargaan ilmiah, seni, maupun medali rintisan olahraga Anda demi mendapatkan pencatatan sertifikat resmi kemahasiswaan & reward dana motivasi.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('prestasi')}
              className="flex items-center justify-between text-xs font-bold text-blue-950 group pt-4 focus:outline-none"
            >
              <span className="group-hover:text-blue-800">Pelaporan Prestasi</span>
              <div className="rounded-full bg-blue-50 p-1.5 transition group-hover:bg-blue-150">
                <ArrowUpRight className="h-4 w-4 text-blue-950" />
              </div>
            </button>
          </div>

          {/* Card 3: Alumni Database (Small Bento) */}
          <div className="md:col-span-4 rounded-2xl bg-white p-8 flex flex-col justify-between shadow-md border border-gray-150 transition hover:shadow-lg min-h-[300px]">
            <div className="space-y-3.5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <GraduationCap className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-lg font-extrabold tracking-tight text-blue-950">Tracer Study & Alumni</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Lacak sebaran lulusan kami dan daftarkan diri dalam database karir nasional. Mempermudah korelasi relasi industri dan mahasiswa magang tingkat akhir.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('alumni')}
              className="flex items-center justify-between text-xs font-bold text-blue-950 group pt-4 focus:outline-none"
            >
              <span className="group-hover:text-blue-800">Eksplor Tracer Study</span>
              <div className="rounded-full bg-blue-50 p-1.5 transition group-hover:bg-blue-150">
                <ArrowUpRight className="h-4 w-4 text-blue-950" />
              </div>
            </button>
          </div>

          {/* Card 4: UKM Directory (Large Bento) */}
          <div className="md:col-span-8 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-amber-650 text-slate-950 p-8 flex flex-col justify-between shadow-md min-h-[300px]">
            <div className="space-y-3.5 max-w-lg">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-amber-400">
                <Users className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-xl font-black tracking-tight text-blue-950">Direktori UKM, Seni & Kreativitas</h3>
              <p className="text-xs text-blue-955 leading-relaxed font-semibold opacity-90">
                Terdapat 24 Unit Kegiatan Mahasiswa yang aktif membimbing minat di bidang olahraga basket, teater seni tradisional, riset penulisan debat, robotik pintar, hingga aksi kesukarelawanan sosial. Bergabunglah dan bangun relasi pertemanan luar biasa di luar ruang kelas!
              </p>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-blue-950/10 mt-6">
              <span className="text-xs font-bold text-blue-950">Gedung Student Center Lt. 1-3</span>
              <button 
                onClick={() => setActiveTab('ukm')}
                className="flex items-center space-x-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-950 hover:underline transition focus:outline-none"
              >
                <span>Halaman Ormawa</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Berita Terbaru & Pengumuman */}
      {isNewsLoading ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main News Columns skeleton */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="h-5 w-5 bg-slate-700/50 rounded animate-pulse" />
                  <h2 className="text-xl font-bold tracking-tight text-slate-700/50 animate-pulse" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* News card skeletons */}
                <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
                <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
                <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
                <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
              </div>
            </div>

            {/* Agenda & Event Column skeleton */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center space-x-2.5">
                <div className="h-5 w-5 bg-slate-700/50 rounded animate-pulse" />
                <h2 className="text-xl font-bold tracking-tight text-slate-700/50 animate-pulse" />
              </div>

              <div className="rounded-2xl border-none bg-slate-700/50 p-6 space-y-5 shadow-none">
                {/* Agenda item skeletons */}
                <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
                <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
                <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
                <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
              </div>

              {/* Quick Informative Banner skeleton */}
              <div className="rounded-xl bg-slate-700/50 p-5 border-none space-y-3 animate-pulse" />
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">

            {/* Main News Columns */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Newspaper className="h-5 w-5 text-blue-900" />
                  <h2 className="text-xl font-bold tracking-tight text-blue-950">Kabar & Pengumuman Terbaru</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {NEWS_LIST.map((news) => (
                  <div
                    key={news.id}
                    onClick={() => setSelectedNews(news)}
                    className="group cursor-pointer rounded-xl bg-white-50 border border-gray-150 overflow-hidden shadow-sm transition hover:shadow-md hover:border-gray-300"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                      <img
                        src={news.imageUrl}
                        alt={news.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute left-3 top-3 rounded bg-blue-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {news.category}
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <p className="text-[11px] font-bold text-gray-400">{news.date}</p>
                      <h3 className="text-sm font-bold text-blue-950 group-hover:text-blue-900 leading-snug line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                        {news.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Agenda & Event Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center space-x-2.5">
                <Calendar className="h-5 w-5 text-blue-900" />
                <h2 className="text-xl font-bold tracking-tight text-blue-950">Agenda Mendatang</h2>
              </div>

              <div className="rounded-2xl border border-gray-150 bg-white p-6 space-y-5 shadow-sm">
                {AGENDA_LIST.map((agenda) => (
                  <div key={agenda.id} className="relative flex items-start space-x-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-col items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 text-blue-950 h-14 w-14 shrink-0 font-extrabold text-sm px-1 text-center">
                      <Calendar className="h-4.5 w-4.5 text-amber-600 mb-0.5" />
                      <span className="text-[10px] uppercase font-black">{agenda.date.split(' ')[0]} {agenda.date.split(' ')[1].substring(0,3)}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="inline-block text-[9px] font-extrabod uppercase tracking-widest text-blue-900 bg-blue-50 px-1.5 py-0.5 rounded">
                        {agenda.category}
                      </span>
                      <h4 className="text-xs font-extrabold text-blue-950 leading-tight">
                        {agenda.title}
                      </h4>
                      <div className="flex flex-col text-[10px] text-gray-500 space-y-0.5 pt-1">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3 text-gray-400" />
                          <span>{agenda.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span>{agenda.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Informative Banner */}
              <div className="rounded-xl bg-blue-50 p-5 border border-blue-150 space-y-3">
                <h4 className="text-xs font-black text-blue-950 uppercase tracking-wider">Layanan Pengaduan Mahasiswa</h4>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Menemukan kendala finansial mendesak atau permasalahan kode akademik? Ajukan bantuan konseling privasi bersama jajaran psikolog mahasiswa bebas biaya.
                </p>
                <a href="mailto:kemahasiswaan@pelitabangsa.ac.id" className="inline-flex items-center space-x-1 text-xs font-extrabold text-blue-900 hover:underline">
                  <span>Hubungi Konselor Kampus</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* 5. UKM Categories Breakdown Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col justify-between items-start md:flex-row md:items-end gap-4 border-b border-gray-150 pb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-blue-950">Eksplorasi Cabang Organisasi</h2>
            <p className="text-xs font-semibold text-gray-500 mt-1">Struktur pembinaan minat bakat terbagi dalam 5 rumpun besar organisasi.</p>
          </div>
          <button 
            onClick={() => setActiveTab('ukm')}
            className="flex items-center space-x-1.5 text-xs font-bold text-blue-900 hover:text-blue-950 focus:outline-none"
          >
            <span>Lihat Semua Daftar UKM</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categoriesUkm.map((cat, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveTab('ukm')}
              className="group cursor-pointer rounded-xl bg-white border border-gray-150 p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-200 hover:-translate-y-0.5"
            >
              <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide">{cat.count}</span>
              <h3 className="text-sm font-extrabold text-blue-950 mt-1">{cat.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed mt-2 line-clamp-3">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Comprehensive Info Reader Modal (News detail popup) */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="sticky top-0 right-0 left-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <span className="rounded bg-blue-100 px-2.5 py-0.5 text-xs font-black uppercase text-blue-900">
                Kabar Ganjil - {selectedNews.category}
              </span>
              <button 
                onClick={() => setSelectedNews(null)}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                Tutup
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-5">
              <img 
                src={selectedNews.imageUrl} 
                alt={selectedNews.title} 
                className="w-full aspect-[16/9] object-cover rounded-xl bg-gray-100"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-400 flex items-center space-x-1">
                  <span>Diterbitkan pada {selectedNews.date}</span>
                </span>
                <h3 className="text-lg font-black text-blue-950 leading-tight">
                  {selectedNews.title}
                </h3>
              </div>
              <p className="text-xs font-bold text-slate-700 bg-slate-50 border-l-3 border-amber-500 p-3 rounded-r-lg">
                {selectedNews.summary}
              </p>
              <div className="text-sm text-gray-600 leading-relaxed space-y-3 font-medium">
                <p>
                  {selectedNews.content || 'Detail rincian artikel akan terus diperbaharui oleh jajaran jurnalis pers mahasiswa. Silahkan hubungi pusat administrasi student affairs untuk informasi resmi lanjutan terkait kepengurusan administrasi.'}
                </p>
              </div>
            </div>
            <div className="sticky bottom-0 bg-slate-50 px-6 py-4 flex justify-end border-t border-gray-100">
              <button 
                onClick={() => {
                  setSelectedNews(null);
                  if (selectedNews.category === 'Pengumuman' || selectedNews.category === 'Akademik') {
                    setActiveTab('beasiswa');
                  } else {
                    setActiveTab('prestasi');
                  }
                }}
                className="flex items-center space-x-2 rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-blue-950 transition"
              >
                <span>Halaman Terkait</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
