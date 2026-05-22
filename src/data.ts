import { Alumni, Achievement, Scholarship, Ukm, FAQ, News, AgendaEvent } from './types';

export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7aWU2F5blFJVxjpZcMCqvZK4h6wVn7RQIsea0E56zrAed3yWygFhaYakWHJLjhU4qIBPePYvot3h3ElNShdEXXE2kHtplYZ0GvDkyPB4HH8BVDydHmIpIiPWMm1HOkmhNyYujeUiIWRT7GeYewPt2vaWljMaMVWj5s7w8zKi1cPkY6L76cK_qBESZ7pUCxhCsB639DLIcDgsWUvP1l5orHYn3KnvxuNcnhlGfQomnYcH7pomVV7TrwoQyOXUaJ7rRF4O_2JnE_Lg';

export const SCHOLARSHIP_HERO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjB3iDbZ9vv1rebe4p26uVHMil7_aaz_8zAk7FwVEIlxksc8U0jDxNqhmZkmayH6OTpnXmJFGa5IDkWEWBnFQAivbQE11yK_IUvgan79gF-aMUaoKgDyqZtcKjGCe_C3j19RiqgDprYC3-WaRYe9lhNvD3KiRWt-y9lyqxL6g-caXCS5lzb2mO_ytLMjHp4ugWd8MJ8IaYCWhF1kqS0vPHEntECb_w4f6uyyAGhWNSCxRKWgFKn0ZN3ckZ7c7_xWuqiLDrCQ6JYpg';

export const ALUMNI_LIST: Alumni[] = [
  { id: '1', name: 'Prastyo Wibowo', nim: '311910245', prodi: 'Teknik Informatika', tahunLulus: 2023, pekerjaan: 'Senior Software Engineer', perusahaan: 'Tokopedia' },
  { id: '2', name: 'Rani Safitri', nim: '111910402', prodi: 'Manajemen', tahunLulus: 2023, pekerjaan: 'HR Business Partner', perusahaan: 'Bank Mandiri' },
  { id: '3', name: 'Aditya Hermawan', nim: '311910012', prodi: 'Teknik Informatika', tahunLulus: 2022, pekerjaan: 'Fullstack Developer', perusahaan: 'Shopee Indonesia' },
  { id: '4', name: 'Siti Aminah', nim: '211910515', prodi: 'PGSD', tahunLulus: 2022, pekerjaan: 'Guru Kelas Utama', perusahaan: 'SD N Cikarang Pusat' },
  { id: '5', name: 'Muhammad Farhan', nim: '411910891', prodi: 'Teknik Industri', tahunLulus: 2023, pekerjaan: 'Quality Control Supervisor', perusahaan: 'PT Toyota Motor Manufacturing' },
  { id: '6', name: 'Dina Lestari', nim: '511910123', prodi: 'Hukum', tahunLulus: 2021, pekerjaan: 'Legal Counsel', perusahaan: 'Pertamina' },
  { id: '7', name: 'Achmad Fauzi', nim: '311810450', prodi: 'Teknik Informatika', tahunLulus: 2022, pekerjaan: 'Cloud Engineer', perusahaan: 'Google Cloud Indonesia' },
  { id: '8', name: 'Indah Cahyani', nim: '111810142', prodi: 'Manajemen', tahunLulus: 2022, pekerjaan: 'Brand Manager', perusahaan: 'Unilever Indonesia' },
  { id: '9', name: 'Rian Hidayat', nim: '411810751', prodi: 'Teknik Industri', tahunLulus: 2021, pekerjaan: 'Supply Chain Analyst', perusahaan: 'Astra Honda Motor' },
  { id: '10', name: 'Kurnia Sari', nim: '211810555', prodi: 'PGSD', tahunLulus: 2021, pekerjaan: 'Wakil Kepala Sekolah', perusahaan: 'SD IT Pelita Bangsa' },
  { id: '11', name: 'Bambang Pamungkas', nim: '511810991', prodi: 'Hukum', tahunLulus: 2022, pekerjaan: 'Associate Advocate', perusahaan: 'HHP Law Firm' },
  { id: '12', name: 'Fitri Handayani', nim: '311710201', prodi: 'Teknik Informatika', tahunLulus: 2021, pekerjaan: 'Cybersecurity Analyst', perusahaan: 'Badan Siber dan Sandi Negara' },
  { id: '13', name: 'Rizky Ramadhan', nim: '111720199', prodi: 'Manajemen', tahunLulus: 2020, pekerjaan: 'Business Analyst', perusahaan: 'PricewaterhouseCoopers (PwC)' },
  { id: '14', name: 'Dewi Lestari', nim: '411710115', prodi: 'Teknik Industri', tahunLulus: 2020, pekerjaan: 'Process Engineer', perusahaan: 'PT Unilever Indonesia' },
  { id: '15', name: 'Hendra Wijaya', nim: '511710882', prodi: 'Hukum', tahunLulus: 2020, pekerjaan: 'Public Relations Officer', perusahaan: 'Kementerian Hukum dan HAM' },
  { id: '16', name: 'Sandro Pangaribuan', nim: '311610421', prodi: 'Teknik Informatika', tahunLulus: 2019, pekerjaan: 'Software Architect', perusahaan: 'Gojek' },
  { id: '17', name: 'Mega Utami', nim: '111610992', prodi: 'Manajemen', tahunLulus: 2019, pekerjaan: 'Senior Financial Auditor', perusahaan: 'KPMG Indonesia' }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: '1',
    title: 'Juara 1 Lomba Karya Tulis Ilmiah Nasional (LKTIN)',
    studentName: 'Siti Rahmawati, Dani Ramdhani, Agus Salim',
    prodi: 'Teknik Informatika / Teknik Industri',
    level: 'Nasional',
    category: 'Akademik',
    year: 2026,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDWiZdr7RMMupZWWOtu_F-EAgZ2XtpGEpF_ckrdoxlaW2WqLB3ufAubiNbZB6R-ULSyg2dke5E7PBwrn-A0AJsvZwXa6He5rOs0EtBZXewVJTFW2oL287uldZ7zhL30vPT4MmvrDwe-DlF9GpY3hUg-Swzs1qhX8JmoDWpggjjtS7woa0HiL1KACskNsVYkSRzpLCMZnk3ZrZz6irMYLO4PncX-rB1CL_TOdLISdxRUcdgktmO2Lp2bfXAuV4DFiYQw3WWb2awWAI',
    description: 'Mengembangkan prototipe aplikasi IoT "EcoSort" untuk pengelolaan sampah pintar di kawasan industri Cikarang dan memenangkan juara pertama dari 45 universitas se-Indonesia.'
  },
  {
    id: '2',
    title: 'Medali Emas Kejuaraan Atletik Ganesha Cup',
    studentName: 'Rendy Pangalila',
    prodi: 'Manajemen',
    level: 'Nasional',
    category: 'Olahraga',
    year: 2026,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN-pfkVy3IKWGY2iSZwKYnAnsXp_FBsHXJrzosltyBbe9eu-mEL-mJ0yX2dK6jp6Q8-jbLXJp0aQqXee_CZ4eSHYb_ubLcyl1WNo-yeR5Zrmx9uJ6v-5H_OIGecyiC-vC7VskzPhhsyRhri8sa65L3LEZgK5KlL_iIugyMS785mn40n4VnsjwGad3flH0ZFzvUjmPYuj3_z-sm6PVUs6iPZNr79ojsB6J-nDnMcI0D6z0qTfdISjYfwR-np9dIr0UzqlAxP1ZPX1A',
    description: 'Meraih medali emas lari estafet putra dan lari 100m di ajang pekan olahraga mahasiswa nasional ganesha cup tingkat nasional.'
  },
  {
    id: '3',
    title: 'Juara Terfavorit Pameran Lukis Kontemporer Internasional Jakarta',
    studentName: 'Amara Safira',
    prodi: 'PGSD',
    level: 'Internasional',
    category: 'Seni & Budaya',
    year: 2025,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9djpF7T_W2a2nzD_pc1SW2EDvT4juTNUwcX-5ZgOGqrmW2ZIG-O1pgnX9GGMMzWTUudfTp8WGBXmoqGgCYwu1IjlLciAIy8UvH16ao0lKwBdd8kSadg3OLei9caW8UW8iYXAJoGxlu4uCA68J_Wv-FMww2ilmYTWA_tL1MDh2TI-7NPHxrbW8BSiGyboVVa_srQ37lUiKVFXWZ5MztXfE71mFqP_gtUE-cVy7Cl3jgwjtxwoi3ZJ2rUUSnCpXGLiHLrZJ83PfzVg',
    description: 'Menampilkan lukisan bermakna filosofis "Harmoni Nusantara" dalam forum pameran lukis pemuda internasional yang didatangi 12 perwakilan negara Asia Pasifik.'
  },
  {
    id: '4',
    title: 'Best Presentation Award - ASEAN Student Leadership Forum',
    studentName: 'Arseto Nugroho',
    prodi: 'Hukum',
    level: 'Internasional',
    category: 'Akademik',
    year: 2025,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2bgD0H4quYYr2aicrwRrSpSXmz9NDZESyr8-KYL1hC1jVNiN3RXoZivW5x_a_Y10n06oKKIbWGgp7-Ew6yfkoZbDU2TbLR9RuCJ7Zu42Lm-NuzF3mbUozTZioPr89FED7OnA0NL4E8foPZQr3ieEPUiIdt7vOWQQ6CfQsruzZLw7FQo0ohSsiovkxMa4q82caVtv7y9HD-4jsGXSNBcSdylrh_7fk-I-fXqTJsC46UW-Zvu3DMJlUC5T0r7yYX5yovBjcNVomHIs',
    description: 'Mewakili delegasi kampus memaparkan makalah bertajuk "Digital Equity for Underprivileged Family Students" di forum universitas se-ASEAN di Thailand.'
  },
  {
    id: '5',
    title: 'Juara 2 Lomba Debat Konstitusi Tingkat Regional Jawa Barat',
    studentName: 'Tim Debat Hukum (Hendra, Shanti, Bobi)',
    prodi: 'Hukum',
    level: 'Provinsi',
    category: 'Akademik',
    year: 2025,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBne0B_7IsUjMi3lb2tquFjlGVQMaJ9VZZaJrr5qwxW7sPTuedUbVR_2Vy9Ap2BgBtcU5YFrVq6E46_ff-IOpJE7pgbaUMURhSTw608SGCHE6dQZ3Cd7KMHZayL3XSYQ8e9uOzV2d9eK_x_vTZ4vNPv34HG8c-MfYYcW_hXO89l23mgaRXjfT76u9dAkdNeqIHz1rj-XZ52TTv_xs6pbOdK62q9r0i7F4HQ9DqSSyh0RPrhuosMWOqD_PRrOt3CfecUaW4AG03AiJo',
    description: 'Berhasil membawa nama UPB di podium perak perdebatan hukum tata negara yang diselenggarakan asosiasi akademisi hukum se-Jawa Barat.'
  }
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: '1',
    title: 'Beasiswa KIP-Kuliah Ganjil 2026/2027',
    provider: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    sourceType: 'Pemerintah',
    status: 'Pendaftaran Dibuka',
    deadline: '30 Juni 2026',
    requirements: [
      'Memiliki Kartu KIP-Kuliah atau terdaftar dalam DTKS Kemensos',
      'Lulusan SMA/SMK sederajat tahun 2024, 2025, atau 2026',
      'Lolos seleksi masuk Universitas Pelita Bangsa',
      'IPK Ganjil minimal 3.00 bagi mahasiswa On-going',
      'Tidak menerima bantuan beasiswa lain dari APBN/APBD'
    ],
    description: 'Program bantuan pendidikan terpadu dari pemerintah untuk calon mahasiswa dan mahasiswa berprestasi yang memiliki keterbatasan ekonomi demi melangkah ke masa depan cerah.',
    coverage: 'Biaya Kuliah Full (UKT) + Uang Saku Bulanan Rp 950.000,-'
  },
  {
    id: '2',
    title: 'Beasiswa Prestasi Akademik UPB (Internal)',
    provider: 'Yayasan Pelita Bangsa',
    sourceType: 'Internal UPB',
    status: 'Pendaftaran Dibuka',
    deadline: '15 Agustus 2026',
    requirements: [
      'Mahasiswa aktif UPB minimal semester 2',
      'Indeks Prestasi Kumulatif (IPK) minimal 3.75',
      'Aktif berorganisasi atau memiliki prestasi tingkat Nasional/Provinsi',
      'Melampirkan surat rekomendasi dari Dekan Fakultas',
      'Melampirkan transkrip nilai resmi'
    ],
    description: 'Apresiasi khusus tingkat universitas yang diberikan untuk mahasiswa berprestasi akademik luar biasa demi mendorong persaingan positif di lingkungan ilmiah kampus.',
    coverage: 'Potongan Uang Kuliah Tunggal (UKT) sebesar 50%'
  },
  {
    id: '3',
    title: 'Djarum Beasiswa Plus Kelas 2026',
    provider: 'Djarum Foundation',
    sourceType: 'Swasta / CSR',
    status: 'Akan Dibuka',
    deadline: '01 September 2026',
    requirements: [
      'Sedang menempuh pendidikan strata 1 (S1) pada semester 4',
      'IPK minimum 3.20 pada semester 3',
      'Aktif mengikuti organisasi kampus / ekstra kurikuler',
      'Tidak sedang menerima beasiswa dari pihak lain',
      'Lolos tahapan tes tertulis dan wawancara dari panitia Djarum'
    ],
    description: 'Beasiswa bergengsi dari swasta nasional yang berfokus melatih mahasiswa terpilih dalam pengembangan soft skills, kepemimpinan, dan kompetensi global.',
    coverage: 'Bantuan Dana Belajar Rp 1.000.000,- per bulan selama 1 tahun + Pelatihan Karakter'
  },
  {
    id: '4',
    title: 'Beasiswa Bantuan Belajar Mahasiswa (BBM)',
    provider: 'Pemerintah Kabupaten Bekasi',
    sourceType: 'Pemerintah',
    status: 'Ditutup',
    deadline: '12 April 2026',
    requirements: [
      'Memiliki KTP dan berdomisili di Kabupaten Bekasi',
      'Mahasiswa aktif di perguruan tinggi Bekasi',
      'IPK minimal 3.00 untuk rumpun eksakta atau non-eksakta',
      'Melampirkan Surat Keterangan Tidak Mampu (SKTM) dari Desa'
    ],
    description: 'Intervensi kesejahteraan dari pemerintah kabupaten Bekasi untuk pemuda-pemudi daerah yang berprestasi agar terus menyelesaikan perkuliahan dengan baik.',
    coverage: 'Bantuan Tunai Pendidikan Rp 6.000.000,- per tahun'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'f1',
    category: 'Umum',
    question: 'Siapa saja yang berhak mengajukan beasiswa di Universitas Pelita Bangsa?',
    answer: 'Setiap mahasiswa aktif Universitas Pelita Bangsa berhak mengajukan beasiswa asalkan memenuhi kriteria spesifik masing-masing skema beasiswa (seperti syarat IPK, kepemilikan KIP, domisili, atau prestasi non-akademik).'
  },
  {
    id: 'f2',
    category: 'Prosedur',
    question: 'Bagaimana alur pendaftaran beasiswa KIP-Kuliah?',
    answer: 'Alur pendaftaran diawali dengan mendaftar pada portal Kemendikbud KIP-Kuliah, memilih Universitas Pelita Bangsa, lalu mengumpulkan berkas verifikasi fisik ke loket Direktorat Kemahasiswaan (Gedung A Lantai 2) untuk disurvei laporannya.'
  },
  {
    id: 'f3',
    category: 'IPK',
    question: 'Apakah beasiswa bisa dihentikan sementara?',
    answer: 'Beasiswa dapat dicabut atau dinonaktifkan jika mahasiswa penerima melakukan pelanggaran kode etik akademik berat, mendapat sanksi disipliner dari kampus, atau IPK jatuh di bawah batas minimum yang ditetapkan selama dua semester berturut-turut.'
  },
  {
    id: 'f4',
    category: 'Lainnya',
    question: 'Bolehkah saya mendaftar dua beasiswa sekaligus?',
    answer: 'Secara umum, penerima bantuan APBN seperti KIP-Kuliah tidak diperbolehkan menerima beasiswa pemerintah lain (double funding). Namun, penggabungan dengan beasiswa swasta/prestasi non-tunai terkadang diperbolehkan tergantung kebijakan masing-masing provider beasiswa.'
  }
];

export const UKMS: Ukm[] = [
  {
    id: 'ukm1',
    name: 'UKM Seni Tradisional & Teater Pelita',
    shortName: 'Teater Pelita',
    category: 'Seni & Budaya',
    description: 'Seni Tari, Musik Tradisional, Seni Peran/Teater, dan kreasi kebudayaan nusantara dalam naungan kreativitas mahasiswa Universitas Pelita Bangsa.',
    memberCount: 82,
    establishedYear: 2017,
    vision: 'Menjadi wadah ekspresi seni pertunjukan tradisional terkemuka yang melestarikan kebudayaan luhur berkolaborasi dengan inovasi modern modis.',
    mission: [
      'Menyediakan media belajar seni peran, tari daerah, dan olah vokal tradisional berkualitas.',
      'Melakukan pentas berkala bernilai edukasi tinggi untuk memotivasi rasa cinta kebudayaan nusantara.',
      'Mewakili Universitas Pelita Bangsa dalam festival seni dan teater tingkat nasional maupun internasional.'
    ],
    schedule: [
      { activity: 'Latihan Tari Tradisional', day: 'Rabu', time: '15:30 - 18:00', location: 'Pendopo Kampus (Gedung B Belakang)' },
      { activity: 'Latihan Olah Peran & Teater', day: 'Jumat', time: '16:00 - 19:00', location: 'Aula Serbaguna Gedung C' },
      { activity: 'Kelas Musik Gamelan Gendang', day: 'Sabtu', time: '10:00 - 13:00', location: 'Musik Studio Lantai Dasar Gedung D' }
    ],
    gallery: [
      { id: 'g11', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApt2ZbfS5X7iZXy8q-4C6bJEmf0TLfJSDCFP2eUstasvtpYz-2_qVb0Zr4E2FBI9ijeOcM1DvCDNXHqFc9gtBkkDzVcu1QUwTO5oocOIngIpI8YH9pKSrHz1uDtehmjm9edUdS7OlArR3wilvqhhv-aVFjNoZKce2AnRAXpx4ayZBiELc7vizQ_I4Qc-pOkMgIrxl_KxbTasm3UCgR-7RIIIYBfhPrBK6Z-SKL-8mWZsC2tNKJjEFrlGj14l7VZDniPgtqrTgGXKg', caption: 'Pentas Akbar Dies Natalis UPB ke-10' },
      { id: 'g12', url: 'https://lh3.googleusercontent.com/aida/ADBb0uiak9KRFY_XUnW2cBPg7PWZ80AduIR9FsHt1mvtmWyt5SZDlB21xj9B8sD2qBahxbDWGgeTQrRPnc2C5OQTnWweTqwerdBDl8j-4WsqiqPE6m7N4dXc5DoOujrD-IjMXm2nxyJSohvbIZicIF0HxE3_Ik5NgDzZ95eDvo0RDDDid15HdFZ_8PMcaweUk6aFQli6mjZAOlkHYLTM5YlyBK2FrcVUpF-5a_gWfdRIwazJnAOH8C7_ouKRLYc', caption: 'Latihan Rutin Pentas Teater Kolosal Semesta' }
    ],
    bannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApt2ZbfS5X7iZXy8q-4C6bJEmf0TLfJSDCFP2eUstasvtpYz-2_qVb0Zr4E2FBI9ijeOcM1DvCDNXHqFc9gtBkkDzVcu1QUwTO5oocOIngIpI8YH9pKSrHz1uDtehmjm9edUdS7OlArR3wilvqhhv-aVFjNoZKce2AnRAXpx4ayZBiELc7vizQ_I4Qc-pOkMgIrxl_KxbTasm3UCgR-7RIIIYBfhPrBK6Z-SKL-8mWZsC2tNKJjEFrlGj14l7VZDniPgtqrTgGXKg',
    contactEmail: 'teaterpelita@pelitabangsa.ac.id',
    contactPhone: '+62 856-9482-1011',
    instagram: '@teaterpelita_upb'
  },
  {
    id: 'ukm2',
    name: 'UKM Olahraga Basket Satria Pelita',
    shortName: 'Basketball UPB',
    category: 'Olahraga',
    description: 'Pengembangan talenta cabang olahraga bola basket putra-putri serta wadah kompetisi sehat mahasiswa Pelita Bangsa.',
    memberCount: 56,
    establishedYear: 2016,
    vision: 'Melahirkan skuad basket universitas yang kompetitif, sportif, bermental pemenang, dan disegani di kancah Liga Mahasiswa Nasional.',
    mission: [
      'Menyelenggarakan latihan terjadwal yang mengutamakan disiplin, taktik modern, Fisik prima.',
      'Berpartisipasi aktif dalam turnamen regional dan nasional antar perguruan tinggi.',
      'Mengadakan turnamen persahabatan tingkat sekolah menengah atas demi mempererat reputasi kampus.'
    ],
    schedule: [
      { activity: 'Latihan Rutin Tim Putra', day: 'Senin', time: '17:00 - 20:00', location: 'Sport Hall Outdoor Lapangan Utama' },
      { activity: 'Latihan Rutin Tim Putri', day: 'Rabu', time: '17:00 - 20:00', location: 'Sport Hall Outdoor Lapangan Utama' },
      { activity: 'Sparing & Taktik Bersama', day: 'Sabtu', time: '08:00 - 11:00', location: 'Sport Hall Outdoor Lapangan Utama' }
    ],
    gallery: [
      { id: 'g21', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN-pfkVy3IKWGY2iSZwKYnAnsXp_FBsHXJrzosltyBbe9eu-mEL-mJ0yX2dK6jp6Q8-jbLXJp0aQqXee_CZ4eSHYb_ubLcyl1WNo-yeR5Zrmx9uJ6v-5H_OIGecyiC-vC7VskzPhhsyRhri8sa65L3LEZgK5KlL_iIugyMS785mn40n4VnsjwGad3flH0ZFzvUjmPYuj3_z-sm6PVUs6iPZNr79ojsB6J-nDnMcI0D6z0qTfdISjYfwR-np9dIr0UzqlAxP1ZPX1A', caption: 'Kemenangan Skuad UPB Basket di Regional Bekasi' }
    ],
    bannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN-pfkVy3IKWGY2iSZwKYnAnsXp_FBsHXJrzosltyBbe9eu-mEL-mJ0yX2dK6jp6Q8-jbLXJp0aQqXee_CZ4eSHYb_ubLcyl1WNo-yeR5Zrmx9uJ6v-5H_OIGecyiC-vC7VskzPhhsyRhri8sa65L3LEZgK5KlL_iIugyMS785mn40n4VnsjwGad3flH0ZFzvUjmPYuj3_z-sm6PVUs6iPZNr79ojsB6J-nDnMcI0D6z0qTfdISjYfwR-np9dIr0UzqlAxP1ZPX1A',
    contactEmail: 'basketball@pelitabangsa.ac.id',
    contactPhone: '+62 821-4566-7889',
    instagram: '@basketball_upb'
  },
  {
    id: 'ukm3',
    name: 'Pusat Riset & Debat Mahasiswa (PRISM)',
    shortName: 'PRISM Akademik',
    category: 'Penelitian & Akademik',
    description: 'Unit penalaran ilmiah, penelitian berbasis riset sosial-teknologi, serta pembinaan mahasiswa berdebat konstitusi tingkat nasional.',
    memberCount: 45,
    establishedYear: 2019,
    vision: 'Mencetak generasi ilmuwan muda yang berjiwa solutif terhadap problematika industri melalui riset aplikatif cerdas.',
    mission: [
      'Membina skill menulis jurnal, karya tulis ilmiah populer, dan metodologi riset terapan.',
      'Melakukan pembinaan debat bahasa Indonesia dan bahasa Inggris berbasis mosi global.',
      'Mengikuti kompetisi gagasan tertulis dan konferensi ilmiah bergengsi tingkat nasional.'
    ],
    schedule: [
      { activity: 'Klinik Metodologi Riset', day: 'Selasa', time: '14:00 - 16:00', location: 'Lab Komputer 3 Gedung Rektorat' },
      { activity: 'Simulasi Debat Konstitusi', day: 'Kamis', time: '14:00 - 17:00', location: 'Ruang Seminar Sayap Utara' }
    ],
    gallery: [
      { id: 'g31', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2bgD0H4quYYr2aicrwRrSpSXmz9NDZESyr8-KYL1hC1jVNiN3RXoZivW5x_a_Y10n06oKKIbWGgp7-Ew6yfkoZbDU2TbLR9RuCJ7Zu42Lm-NuzF3mbUozTZioPr89FED7OnA0NL4E8foPZQr3ieEPUiIdt7vOWQQ6CfQsruzZLw7FQo0ohSsiovkxMa4q82caVtv7y9HD-4jsGXSNBcSdylrh_7fk-I-fXqTJsC46UW-Zvu3DMJlUC5T0r7yYX5yovBjcNVomHIs', caption: 'Diskusi Riset Interdisipliner Mahasiswa' }
    ],
    bannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2bgD0H4quYYr2aicrwRrSpSXmz9NDZESyr8-KYL1hC1jVNiN3RXoZivW5x_a_Y10n06oKKIbWGgp7-Ew6yfkoZbDU2TbLR9RuCJ7Zu42Lm-NuzF3mbUozTZioPr89FED7OnA0NL4E8foPZQr3ieEPUiIdt7vOWQQ6CfQsruzZLw7FQo0ohSsiovkxMa4q82caVtv7y9HD-4jsGXSNBcSdylrh_7fk-I-fXqTJsC46UW-Zvu3DMJlUC5T0r7yYX5yovBjcNVomHIs',
    contactEmail: 'prism@pelitabangsa.ac.id',
    contactPhone: '+62 812-3211-1256',
    instagram: '@prism.upb'
  },
  {
    id: 'ukm4',
    name: 'Korps Sukarela Palang Merah (KSR PMI Unit UPB)',
    shortName: 'KSR PMI UPB',
    category: 'Sosial Kemanusiaan',
    description: 'Pelopor kesehatan garis depan kampus Pelita Bangsa, penanggulangan bencana, serta kegiatan kepalangmerahan kemanusiaan.',
    memberCount: 68,
    establishedYear: 2015,
    vision: 'Membentuk relawan kemanusiaan yang berkarakter sigap, tangguh, ikhlas, dan peduli sesama di kancah bencana maupun pertolongan pertama.',
    mission: [
      'Menyediakan pelatihan pertolongan pertama pada kecelakaan (P3K) bersertifikat PMI.',
      'Mengaktifkan Satgas Siaga Bencana Kampus yang sigap merespon keadaan darurat.',
      'Menyelenggarakan bakti sosial, donor darah terjadwal, dan edukasi kesehatan publik kampus.'
    ],
    schedule: [
      { activity: 'Latihan Pertolongan Pertama', day: 'Selasa', time: '16:00 - 18:00', location: 'Markas KSR (Gedung Student Center Lt 2)' },
      { activity: 'Simulasi Tanggap Darurat Bencana', day: 'Sabtu', time: '09:00 - 12:00', location: 'Halaman Gedung Olahraga UPB' }
    ],
    gallery: [
      { id: 'g41', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsU-6WEAImZtD2w4O4fA8Y6GjrPYxDoafXq_HoAD6sxKYk_ASUuRSUuTAZuhkp1GViq0CmuZtlpF0499lvzRRdnetzLXrJWt5-Gfmholjjpp7T9aSSKAKjw03zUDkZ6sgBYokQd1c8UizRTOrcFUKJhsq0Bm-fp2OFTwLYSEUpBbhkfvYljYFPq3wJJQuPrjCZQMLOyJuDd4mqpLrlW4SE_6LhtXY0AMSlwBoRtdM5OVBlJnaoj_ror65nF96oiWWnKmkwVvw-hTM', caption: 'Simulasi Evakuasi dan Rescue Medis' }
    ],
    bannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsU-6WEAImZtD2w4O4fA8Y6GjrPYxDoafXq_HoAD6sxKYk_ASUuRSUuTAZuhkp1GViq0CmuZtlpF0499lvzRRdnetzLXrJWt5-Gfmholjjpp7T9aSSKAKjw03zUDkZ6sgBYokQd1c8UizRTOrcFUKJhsq0Bm-fp2OFTwLYSEUpBbhkfvYljYFPq3wJJQuPrjCZQMLOyJuDd4mqpLrlW4SE_6LhtXY0AMSlwBoRtdM5OVBlJnaoj_ror65nF96oiWWnKmkwVvw-hTM',
    contactEmail: 'ksrpmi@pelitabangsa.ac.id',
    contactPhone: '+62 899-2321-4321',
    instagram: '@ksr_pmi_upb'
  },
  {
    id: 'ukm5',
    name: 'Lembaga Dakwah Kampus Al-Hurriyah',
    shortName: 'LDK Al-Hurriyah',
    category: 'Kerohanian',
    description: 'Pembinaan kepribadian Islami yang moderat, santun, ilmiah, berkarakter, serta harmonis menggalang silaturahmi mahasiswa muslim.',
    memberCount: 110,
    establishedYear: 2014,
    vision: 'Menjadi wadah sinergi pemuda muslim kampus yang melayani, menginspirasi ilmiah, berakhlak mulia, dan rahmatan lil alamin.',
    mission: [
      'Menyelenggarakan kajian berkala bertema sains islami, kepemudaan, dan kebangsaan.',
      'Melaksanakan program bimbingan membaca Al-Quran (BBQ) bagi mahasiswa ganjil genap.',
      'Menyalurkan aksi kepedulian sosial kemasyarakatan di lingkar pemukiman Cikarang.'
    ],
    schedule: [
      { activity: 'Kajian Kebangsaan & Islam', day: 'Kamis', time: '16:00 - 18:00', location: 'Masjid Al-Hurriyah Lantai 2 Kampus UPB' },
      { activity: 'Mentoring Karakter Pemuda', day: 'Jumat', time: '13:30 - 15:30', location: 'Selasar Terbuka Gedung Pascasarjana' }
    ],
    gallery: [
      { id: 'g51', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf5BU2LLZpct60_2qMHCTmMBJcr_nkaaEqE4NfmdwgXa2_T39DFqVR4UTXgcdZ-PE8NrxMwy5kJAZ0G3oj4itAiykiqXXuKZfJ2wCGhcaNlncWR1uUbrHTs6dp7amqGYTK4BMuUQgkjslrhteuuXM0HeMNU8Kk8qqGm3APZBwJD6Yw_0XBg0QsGfGyrW3JcENrwfcNNT_LpgVR0HGNeL0MHe_PElmJE8nPMF_uV0Rv_TbXpOzlpYJf17pmsJoy9DDG06xGVoewxkc', caption: 'Festival Syiar Seni Ramadhan Milenial' }
    ],
    bannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf5BU2LLZpct60_2qMHCTmMBJcr_nkaaEqE4NfmdwgXa2_T39DFqVR4UTXgcdZ-PE8NrxMwy5kJAZ0G3oj4itAiykiqXXuKZfJ2wCGhcaNlncWR1uUbrHTs6dp7amqGYTK4BMuUQgkjslrhteuuXM0HeMNU8Kk8qqGm3APZBwJD6Yw_0XBg0QsGfGyrW3JcENrwfcNNT_LpgVR0HGNeL0MHe_PElmJE8nPMF_uV0Rv_TbXpOzlpYJf17pmsJoy9DDG06xGVoewxkc',
    contactEmail: 'alhurriyah@pelitabangsa.ac.id',
    contactPhone: '+62 813-2221-3455',
    instagram: '@ldkah_upb'
  }
];

export const NEWS_LIST: News[] = [
  {
    id: 'n1',
    title: 'Pendaftaran Seleksi Beasiswa KIP-Kuliah Semester Ganjil 2026 Telah Dibuka Resmi',
    category: 'Pengumuman',
    date: '18 Mei 2026',
    summary: 'Universitas Pelita Bangsa membuka loket fisik ganjil bagi pelamar baru penerima beasiswa KIP-K yang ingin mendaftar. Simak alur lengkap dan kelengkapan administrasinya.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzOdNl_P6NrVY9GhJeHvxch1eE4gT7F7DdF-bFLtkXSMt8fb4ebSzesJZQ2lGi0ajIYjjyhYRt5vMDyfbFV_bYoMjuHbWYBvCIlp2EXWYYXnZ8-zoAWxGHuCIouxYA-7dq9X79zGYaNQezjhJBY3WyKhAWn_pYDG7xM1oyRIb97SCpsDjzkedErfPsz3HbNCtb97QhUji2IGzUd1gHfWfS4Zly0SnSGCCLyVx2VXbvrW_ua1ZQ8Qt2YgQpb9wWZKsBTE__OjB2q4g',
    content: 'Pendaftaran program Kartu Indonesia Pintar Kuliah (KIP-K) untuk tahun akademik Semester Ganjil 2026/2027 telah dibuka secara resmi di Universitas Pelita Bangsa. Mahasiswa disarankan segera mengakses situs resmi seleksi Kementerian, memilih program studi Universitas Pelita Bangsa, lalu menyerahkan dokumen fisik portofolio ke kantor Biro Student Affairs Gedung Rektorat. Persyaratan mencakup Kepemilikan Kartu KIP, bukti DTKS Terpadu, slip gaji gabungan orang tua wali, foto kondisi tempat tinggal, serta transkrip hasil belajar terkini.'
  },
  {
    id: 'n2',
    title: 'Lembaga Pendidikan UPB Meraih Gelar Juara Umum Sayembara Debat Nasional',
    category: 'Prestasi',
    date: '12 Mei 2026',
    summary: 'Tim Debat Hukum Universitas Pelita Bangsa menyabet tropi Juara 1 dan predikat Pembicara Terbaik dalam debat hukum Tata Negara Regional Jawa Barat.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9wYPIMIc_qiYU3C-15688jeMdfVlK87B4asI0M18sz3yWNVrHMEyVxjcQJnqzvms0c63JOEXxYFASsT7VgJBvG1AhvtsBAZ4Xnh4p9DjK0RI32SDqDdy775CL9xQAflWipUD3UTEXnJPHtnAP4e5bqKQFuVZ_j_3RJmz5qAkoF5YQYmj2JHgFbyAg8aREBaRRiov1yMkI-y8RBT9bGb6ZzexoWUwQmPqe3U1qT-PgrOJKsFskLHOFiZ12JmiiDQn3LZbbGdgf02E',
    content: 'Kabar membanggakan datang dari panggung akademik bertajuk Sayembara Debat Hukum Tata Negara Pemuda Ganesha. Setelah bertarung sengit melewati babak penyisihan ganjil melawan 32 tim perwakilan lintas universitas terbaik, squad debat UPB akhirnya mengunci status Juara Umum dan menyabet Best Speaker. Prestasi ini membuktikan iklim literasi penalaran mahasiswa UPB semakin kokoh dan berkembang luar biasa.'
  },
  {
    id: 'n3',
    title: 'Bakti Sosial & Penyuluhan Tanggap Gempa oleh Korps Sukarela Mahasiswa KSR',
    category: 'Kegiatan',
    date: '04 Mei 2026',
    summary: 'Rangkaian aksi kemanusiaan di helat di desa lingkar industri pembekalan pertolongan pertama pasca bencana struktural alamiah.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsU-6WEAImZtD2w4O4fA8Y6GjrPYxDoafXq_HoAD6sxKYk_ASUuRSUuTAZuhkp1GViq0CmuZtlpF0499lvzRRdnetzLXrJWt5-Gfmholjjpp7T9aSSKAKjw03zUDkZ6sgBYokQd1c8UizRTOrcFUKJhsq0Bm-fp2OFTwLYSEUpBbhkfvYljYFPq3wJJQuPrjCZQMLOyJuDd4mqpLrlW4SE_6LhtXY0AMSlwBoRtdM5OVBlJnaoj_ror65nF96oiWWnKmkwVvw-hTM',
    content: 'Korps Sukarela Palang Merah (KSR PMI) Universitas Pelita Bangsa berkolaborasi dengan jajaran kepemudaan desa menghelat bakti sosial intensif. Aksi kemanusiaan tidak hanya berupa cek fisik tekanan darah, melainkan juga penyuluhan edukatif "Living in Disaster-Prone Area" dan simulasi evakuasi darurat mandiri jika sewaktu-waktu terjadi patahan gempa tektonik.'
  },
  {
    id: 'n4',
    title: 'Career Coaching & Counseling Persiapan menghadapi Era Artificial Intelligence',
    category: 'Akademik',
    date: '28 April 2026',
    summary: 'Bimbingan intensif dari praktisi rekrutmen nasional untuk membekali calon wisudawan keterampilan bertahan hidup industri digital.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpqazPVbPBtcdNokRE_Io84mKJQ3xncyQFaN3_G-JRJBPpYpkpw4Ke88XqA9F5vMxhGP8Rb2VnS6iDdYuKyYJw1Gx1ucEDRMS8mP3FGHD-1vFfzFbYeVrAunKEmnZ-xJZDVEmO6SboNXl4U1ky_cMWdHh57MGLpStlZT-q6bdnqA9xdBrRS902Lht7UH6kIw_VxirWxPEzAP8ubKQpbGDpD9p-YF4tEbIA-QkyBZCJzFyeDcBsZaQV9ChCTiujAQcdK_7Wd8JD6K4',
    content: 'Pusat Karir UPB (Career Center) mengadakan seminar bimbingan intensif bagi mahasiswa tingkat akhir menyikapi penetrasi masif teknologi kecerdasan buatan. Mengundang Head of Talent dari marketplace digital ternama, kegiatan mendiskusikan portfolio penyusunan kurikulum vitae berstandard interasional dan pemanfaatan AI secara etis dan produktif.'
  }
];

export const AGENDA_LIST: AgendaEvent[] = [
  { id: 'a1', title: 'Sosialisasi PKM Ganjil-Genap Ristekdikti 2026', date: '25 Mei 2026', time: '13:00 - 15:30 WIB', location: 'Hall Rektorat Lantai V', category: 'Akademik' },
  { id: 'a2', title: 'Turnamen Rektor Cup Futsal & Basket Antar Jurusan', date: '02 Juni 2026', time: '08:00 WIB - Selesai', location: 'Gelanggang Olahraga UPB', category: 'Olahraga' },
  { id: 'a3', title: 'Dies Natalis Pelita Bangsa Festival Musik Budaya', date: '18 Juni 2026', time: '15:00 - 22:00 WIB', location: 'Selasar Utama Kampus', category: 'Seni & Budaya' },
  { id: 'a4', title: 'Pelita Bangsa Job Fair & Career Expo 2026', date: '05 Juli 2026', time: '09:00 - 16:30 WIB', location: 'Sport Hall Serbaguna', category: 'Karir' }
];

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
      "Meningkat kesejahteraan mental dan emosional",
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
