# Static Pages Implementation Design

## Overview
Based on the PRD requirements and current frontend analysis, we need to implement three static pages:
1. Profil Direktorat Kemahasiswaan (visi, misi, struktur organisasi)
2. Layanan kemahasiswaan (konseling, karir)
3. Kontak & lokasi

These pages will be accessible from the navbar and provide essential informational content about the directorate.

## Current State Analysis
- Existing views: HomeView, AlumniView, PrestasiView, BeasiswaView, UkmView
- Navigation: Tab-based routing in App.tsx using state management
- Data: Centralized in src/data.ts with TypeScript interfaces in src/types.ts
- Styling: Tailwind CSS with custom components and animations
- Components: Reusable UI patterns using Lucide icons, consistent spacing, and responsive grids

## Design Specifications

### 1. Data Structure Extension
We'll extend the existing data structure in src/data.ts to include static page content:

```typescript
// Add to src/data.ts
export const PROFIL_DATA = {
  visi: "Menjadi Direktorat Kemahasiswaan yang unggul dalam pembentukan soft skills, jaringan karier global, dan kontribusi sosial bagi mahasiswa.",
  misi: [
    "Mengembangkan program dan kegiatan yang mendukung pertumbuhan pribadi dan profesional mahasiswa.",
    "Menyediakan layanan konseling, bimbingan karir, dan pengembangan kepemimpinan.",
    "Mengukuh jaringan kerja sama dengan instansi pihak luar untuk pengalaman industri dan sosial."
  ],
  struktur: [
    { nama: "Direktor", nip: "197505122003121001", jabatan: "Kepala Direktorat Kemahasiswaan" },
    { nama: "Wakil Direktorat I", nip: "198008242005022002", jabatan: "Bidang Kesejahteraan Mahasiswa" },
    { nama: "Wakil Direktorat II", nip: "198211092006033003", jabatan: "Bidang Kerohanan dan Kepribadian" },
    { nama: "Staff Umum", nip: "199003152010044004", jabatan: "Administrasi dan Tata Usaha" }
  ]
};

export const LAYANAN_DATA = [
  {
    id: 'layanan1',
    judul: "Konseling Psikologis",
    deskripsi: "Layanan konseling individu dan kelompok untuk menangani masalah psikososial, akademik, dan personal mahasiswa.",
    ikon: "Heart",
    manfaat: [
      "Meningkatkan kesejahteraan mental dan emosional",
      "Mengatasi stres akademik dan tekanan sosial",
      "Menyesuaikan diri dengan lingkungan kampus"
    ]
  },
  {
    id: 'layanan2',
    judul: "Bimbingan Karir",
    deskripsi: "Program bimbingan karir yang meliputi penyusunan CV, latihan interview, dan informasi lowongan kerja.",
    ikon: "Briefcase",
    manfaat: [
      "Menyiapkan mahasiswa memasuki dunia kerja",
      "Meningkatkan kemampuan bersaing di pasar kerja",
      "Membangun jaringan profesional"
    ]
  },
  {
    id: 'layanan3',
    judul: "Informasi Beasiswa",
    deskripsi: "Layanan informasi dan bantuan administrasi terkait berbagai jenis beasiswa internal dan eksternal.",
    ikon: "Banknote",
    manfaat: [
      "Mudah akses informasi beasiswa terkini",
      "Bantuan proses pendaftaran beasiswa",
      "Monitoring status penerimaan beasiswa"
    ]
  }
];

export const KONTAK_DATA = {
  alamat: "Jalan Raya Pelita Bangsa No. 1, Cikarang Baru, Bekasi 17530",
  telepon: "+62 21 8990 1234",
  fax: "+62 21 8990 1235",
  email: "kemahasiswaan@pelitabangsa.ac.id",
  website: "https://dirmawa.pelitabangsa.ac.id",
  jamBuka: "Senin - Jumat: 08.00 - 16.00 WIB",
  mediaSosial: [
    { platform: "Facebook", url: "https://facebook.com/dirmawa.upb", ikon: "Facebook" },
    { platform: "Twitter", url: "https://twitter.com/dirmawa_upb", ikon: "Twitter" },
    { platform: "Instagram", url: "https://instagram.com/dirmawa_upb", ikon: "Instagram" },
    { platform: "YouTube", url: "https://youtube.com/c/dirmawaupb", ikon: "Youtube" }
  ]
};
```

### 2. Type Definitions Extension
Add TypeScript interfaces for the new data structures in src/types.ts:

```typescript
// Add to src/types.ts
export interface ProfilData {
  visi: string;
  misi: string[];
  struktur: Array<{
    nama: string;
    nip: string;
    jabatan: string;
  }>;
}

export interface LayananItem {
  id: string;
  judul: string;
  deskripsi: string;
  ikon: keyof typeof import('lucide-react'); // Reference to Lucide icon types
  manfaat: string[];
}

export interface KontakData {
  alamat: string;
  telepon: string;
  fax: string;
  email: string;
  website: string;
  jamBuka: string;
  mediaSosial: Array<{
    platform: string;
    url: string;
    ikon: keyof typeof import('lucide-react');
  }>;
}
```

### 3. Component Implementation
Create three new component files in src/components/:

#### ProfilView.tsx
```typescript
import React from 'react';
import { ProfilData } from '../types';
import { PROFIL_DATA } from '../data';
import { Building, BookOpen, Users, GraduationCap } from 'lucide-react';

export default function ProfilView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-blue-950 mb-4">
          Profil Direktorat Kemahasiswaan
        </h1>
        <p className="text-lg text-gray-600">
          {PROFIL_DATA.visi}
        </p>
      </div>

      {/* Visi & Misi Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold tracking-tight text-blue-950 mb-4">
          Visi & Misi
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Visi */}
          <div className="p-6 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-start space-x-3">
              <Building className="h-6 w-6 text-blue-500 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900">Visi</h3>
                <p className="text-gray-700">{PROFIL_DATA.visi}</p>
              </div>
            </div>
          </div>
          
          {/* Misi */}
          <div className="p-6 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-start space-x-3">
              <BookOpen className="h-6 w-6 text-green-500 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-900">Misi</h3>
                <ul className="list-disc list-inside mt-2 space-y-2 text-gray-700">
                  {PROFIL_DATA.misi.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold tracking-tight text-blue-950 mb-4">
          Struktur Organisasi
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200">
            <thead>
              <tr className="bg-blue-50">
                <th className="p-4 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                  Nama
                </th>
                <th className="p-4 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                  NIP
                </th>
                <th className="p-4 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                  Jabatan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {PROFIL_DATA.struktur.map((staff, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-4 text-left text-sm font-medium text-gray-800">{staff.nama}</td>
                  <td className="p-4 text-left text-sm font-mono text-gray-600">{staff.nip}</td>
                  <td className="p-4 text-left text-sm font-medium text-gray-700">{staff.jabatan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
```

#### LayananView.tsx
```typescript
import React from 'react';
import { LayananItem } from '../types';
import { LAYANAN_DATA } from '../data';
import { Heart, Briefcase, Banknote, Calendar, MessageSquare, Shield } from 'lucide-react';

const iconMap: Record<string, any> = {
  Heart: Heart,
  Briefcase: Briefcase,
  Banknote: Banknote,
  Calendar: Calendar,
  MessageSquare: MessageSquare,
  Shield: Shield
};

export default function LayananView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-blue-950 mb-4">
          Layanan Kemahasiswaan
        </h1>
        <p className="text-lg text-gray-600">
          Direktorat Kemahasiswaan menyediakan berbagai layanan untuk mendukung 
          kesejahteraan, pengembangan, dan keberhasilan mahasiswa Universitas Pelita Bangsa.
        </p>
      </div>

      {/* Layanan Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {LAYANAN_DATA.map((layanan) => (
          <div 
            key={layanan.id} 
            className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="p-3 rounded-lg bg-blue-50">
                <iconMap[layanan.ikon as keyof typeof iconMap] 
                  className="h-5 w-5 text-blue-600" 
                />
              </div>
              <div>
                <h3 className="font-bold text-blue-900">{layanan.judul}</h3>
                <p className="text-gray-700">{layanan.deskripsi}</p>
              </div>
            </div>
            
            <div className="mt-4">
              <h4 className="font-semibold text-gray-800 mb-2">Manfaat:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {layan.manfaat.map((manfaat, index) => (
                  <li key={index}>{manfaat}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

#### KontakView.tsx
```typescript
import React from 'react';
import { KontakData } from '../types';
import { KONTAK_DATA } from '../data';
import { MapPin, Phone, Mail, Globe, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const socialIconMap: Record<string, any> = {
  Facebook: Facebook,
  Twitter: Twitter,
  Instagram: Instagram,
  Youtube: Youtube
};

export default function KontakView() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-blue-950 mb-4">
          Kontak & Lokasi
        </h1>
        <p className="text-lg text-gray-600">
          Hubungi Direktorat Kemahasiswaan untuk informasi, konsultasi, atau 
          pertanyaan layanan kemahasiswaan.
        </p>
      </div>

      {/* Informasi Kontak */}
      <div className="grid gap-8 md:grid-cols-2">
        {/* Kolom Kiri: Informasi Dasar */}
        <div className="space-y-6">
          <div className="p-6 rounded-lg border border-gray-200 bg-white">
            <h2 className="text-xl font-bold tracking-tight text-blue-950 mb-4">
              Informasi Kontak
            </h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Alamat</p>
                  <p className="text-gray-700">{KONTAK_DATA.alamat}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Telepon</p>
                  <p className="text-gray-700">{KONTAK_DATA.telepon}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-gray-700">{KONTAK_DATA.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Globe className="h-5 w-5 text-indigo-500 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Website</p>
                  <p className="text-gray-700">
                    <a href={KONTAK_DATA.website} className="underline hover:text-blue-600" 
                      target="_blank" rel="noreferrer">
                      {KONTAK_DATA.website}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-yellow-500 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Jam Buka</p>
                  <p className="text-gray-700">{KONTAK_DATA.jamBuka}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Kolom Kanan: Media Sosial */}
        <div className="space-y-6">
          <div className="p-6 rounded-lg border border-gray-200 bg-white">
            <h2 className="text-xl font-bold tracking-tight text-blue-950 mb-4">
              Media Sosial Resmi
            </h2>
            <div className="space-y-4">
              {KONTAK_DATA.mediaSosial.map((media, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 p-4 rounded-lg border border-gray-100 bg-white hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="p-2 rounded-lg bg-blue-50">
                    <socialIconMap[media.ikon as keyof typeof socialIconMap] 
                      className="h-5 w-5 text-white" 
                    />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{media.platform}</p>
                    <p className="text-gray-700">
                      <a href={media.url} className="underline hover:text-blue-600" 
                        target="_blank" rel="noreferrer">
                        {media.url}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 4. Routing Integration
Update App.tsx to include the new static pages in the tab navigation:

```typescript
// Update TabId type in src/types.ts
export type TabId = 'beranda' | 'alumni' | 'prestasi' | 'beasiswa' | 'ukm' | 'profil' | 'layanan' | 'kontak';

// Update App.tsx state and navigation
export default function App() {
  const [activeTab, setActiveTabState] = useState<TabId>('beranda');
  // ... existing state variables

  const setActiveTab = (tab: TabId) => {
    setActiveTabState(tab);
    setGlobalSearch(''); // Clear search on tab switch for pristine UX
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // ... existing handlers

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50 text-gray-800 font-sans selection:bg-amber-500/30">
      {/* Navbar with updated tabs */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSearchGlobal={handleGlobalSearch}
        onClearUkmDetail={handleClearUkmDetail}
      />

      {/* Main content area with new pages */}
      <main className="flex-grow">
        {activeTab === 'beranda' && (
          <HomeView 
            setActiveTab={setActiveTab} 
            onSearchGlobal={handleGlobalSearch}
            setSelectedUkmId={handleSetSelectedUkmId}
          />
        )}
        {activeTab === 'alumni' && (
          <AlumniView />
        )}
        {activeTab === 'prestasi' && (
          <PrestasiView />
        )}
        {activeTab === 'beasiswa' && (
          <BeasiswaView />
        )}
        {activeTab === 'ukm' && (
          <UkmView 
            selectedUkmId={selectedUkmId} 
            setSelectedUkmId={setSelectedUkmId}
            globalSearchQuery={globalSearch}
          />
        )}
        {/* NEW STATIC PAGES */}
        {activeTab === 'profil' && <ProfilView />}
        {activeTab === 'layanan' && <LayananView />}
        {activeTab === 'kontak' && <KontakView />}
      </main>

      {/* Updated Footer */}
      <Footer 
        setActiveTab={setActiveTab} 
        onClearUkmDetail={handleClearUkmDetail}
      />
    </div>
  );
}
```

### 5. Navbar Integration
Update Navbar.tsx to include links to the new static pages:

```typescript
// Update Navbar.tsx navigation items
const navItems = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'alumni', label: 'Alumni', icon: GraduationCap },
  { id: 'prestasi', label: 'Prestasi', icon: Trophy },
  { id: 'beasiswa', label: 'Beasiswa', icon: Banknote },
  { id: 'ukm', label: 'UKM & Ormawa', icon: Users },
  { id: 'profil', label: 'Profil', icon: Building },
  { id: 'layanan', label: 'Layanan', icon: Heart },
  { id: 'kontak', label: 'Kontak', icon: Phone }
];
```

### 6. Styling Consistency
All new components will follow the existing styling patterns:
- Use Tailwind CSS utility classes consistently
- Apply the same spacing system (px-4 py-8 sm:px-6 lg:px-8 container pattern)
- Use consistent typography (text-3xl for headers, text-lg for body text)
- Apply the same color scheme (blue-900 for primary text, gray-700/600 for secondary)
- Use consistent card styles (p-6 rounded-lg border border-gray-200 bg-white hover:shadow-lg)
- Apply the same interactive states (hover:shadow-lg transition-shadow duration-300)
- Use Lucide icons consistently throughout
- Implement responsive design using the same grid patterns (md:grid-cols-2 lg:grid-cols-3)

## Implementation Summary

### Files to Create/Modify:
1. **src/data.ts** - Add PROFIL_DATA, LAYANAN_DATA, KONTAK_DATA constants
2. **src/types.ts** - Add ProfilData, LayananItem, KontakData interfaces; update TabId type
3. **src/components/ProfilView.tsx** - New component for directorate profile
4. **src/components/LayananView.tsx** - New component for services
5. **src/components/KontakView.tsx** - New component for contact information
6. **src/App.tsx** - Add new tab routes and update state/types
7. **src/components/Navbar.tsx** - Add navigation items for new pages

### Key Features Implemented:
- Complete Profil Direktorat Kemahasiswaan with visi, misi, and struktur organisasi
- Layanan kemahasiswaan with konseling, bimbingan karir, and informasi beasiswa
- Kontak & lokasi with alamat, telepon, email, website, jam buka, and media sosial
- Responsive design following existing patterns
- Consistent UI/UX with current implementation
- Proper TypeScript typing for all new data structures
- Integration with existing tab-based navigation system

This implementation satisfies the PRD requirements for static pages while maintaining consistency with the existing codebase architecture and design patterns.