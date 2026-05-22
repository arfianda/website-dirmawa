export type TabId = 'beranda' | 'alumni' | 'prestasi' | 'beasiswa' | 'ukm' | 'profil' | 'layanan' | 'kontak';

export interface Alumni {
  id: string;
  name: string;
  nim: string;
  prodi: string;
  tahunLulus: number;
  pekerjaan: string;
  perusahaan: string;
}

export interface Achievement {
  id: string;
  title: string;
  studentName: string;
  prodi: string;
  level: 'Internasional' | 'Nasional' | 'Provinsi';
  category: 'Akademik' | 'Olahraga' | 'Seni & Budaya';
  year: number;
  imageUrl: string;
  description: string;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  sourceType: 'Internal UPB' | 'Pemerintah' | 'Swasta / CSR';
  status: 'Pendaftaran Dibuka' | 'Akan Dibuka' | 'Ditutup';
  deadline: string;
  requirements: string[];
  description: string;
  coverage: string;
}

export interface Ukm {
  id: string;
  name: string;
  shortName: string;
  category: 'Olahraga' | 'Seni & Budaya' | 'Kerohanian' | 'Penelitian & Akademik' | 'Sosial Kemanusiaan';
  description: string;
  memberCount: number;
  establishedYear: number;
  vision: string;
  mission: string[];
  schedule: {
    activity: string;
    day: string;
    time: string;
    location: string;
  }[];
  gallery: {
    id: string;
    url: string;
    caption: string;
  }[];
  bannerUrl: string;
  contactEmail: string;
  contactPhone: string;
  instagram: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface News {
  id: string;
  title: string;
  category: 'Pengumuman' | 'Kegiatan' | 'Prestasi' | 'Akademik';
  date: string;
  summary: string;
  imageUrl: string;
  content?: string;
}

export interface AgendaEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
}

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
  ikon: string;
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
    ikon: string;
  }>;
}
