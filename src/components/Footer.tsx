import { TabId } from '@/types';
import { KONTAK_DATA } from '@/data';
import { Mail, Phone, MapPin, Instagram, Facebook, Globe, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: TabId) => void;
  onClearUkmDetail?: () => void;
}

export default function Footer({ setActiveTab, onClearUkmDetail }: FooterProps) {
  const handleNav = (tab: TabId) => {
    setActiveTab(tab);
    if (onClearUkmDetail) {
      onClearUkmDetail();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-950 text-gray-300">

      {/* Upper Footer section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Identity column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-amber-400">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-sm font-bold tracking-wider text-white">DIREKTORAT</span>
                <span className="block text-xs font-semibold uppercase text-amber-400 tracking-wider">KEMAHASISWAAN</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-gray-400 max-w-xs">
              Mewadahi pengembangan kreativitas, kepemimpinan, kepribadian, serta kesejahteraan mahasiswa Universitas Pelita Bangsa untuk mencetak pribadi mandiri dan profesional.
            </p>
            <div className="flex space-x-3.5 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/5 p-2 text-gray-400 hover:bg-white/10 hover:text-amber-400 transition">
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/5 p-2 text-gray-400 hover:bg-white/10 hover:text-amber-400 transition">
                <Facebook className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wider uppercase text-white border-l-3 border-amber-500 pl-2.5">
              Tautan Layanan
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('beranda')} className="hover:text-amber-400 transition flex items-center space-x-1.5 focus:outline-none">
                  <span>Beranda</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('alumni')} className="hover:text-amber-400 transition flex items-center space-x-1.5 focus:outline-none">
                  <span>Tracer Study & Alumni</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('prestasi')} className="hover:text-amber-400 transition flex items-center space-x-1.5 focus:outline-none">
                  <span>Prestasi Mahasiswa</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('beasiswa')} className="hover:text-amber-400 transition flex items-center space-x-1.5 focus:outline-none">
                  <span>Beasiswa & Bantuan</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('ukm')} className="hover:text-amber-400 transition flex items-center space-x-1.5 focus:outline-none">
                  <span>UKM & Organisasi</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Partners & Affiliation */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wider uppercase text-white border-l-3 border-amber-500 pl-2.5">
              Portal Universitas
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.pelitabangsa.ac.id" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center space-x-1.5">
                  <ExternalLink className="h-3 w-3 text-gray-500" />
                  <span>Situs Resmi UPB</span>
                </a>
              </li>
              <li>
                <a href="#siakad" className="hover:text-white transition flex items-center space-x-1.5">
                  <ExternalLink className="h-3 w-3 text-gray-500" />
                  <span>SIAKAD UPB</span>
                </a>
              </li>
              <li>
                <a href="#e-learning" className="hover:text-white transition flex items-center space-x-1.5">
                  <ExternalLink className="h-3 w-3 text-gray-500" />
                  <span>E-Learning Pelita Bangsa</span>
                </a>
              </li>
              <li>
                <a href="#admission" className="hover:text-white transition flex items-center space-x-1.5">
                  <ExternalLink className="h-3 w-3 text-gray-500" />
                  <span>Pendaftaran Mahasiswa Baru</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-wider uppercase text-white border-l-3 border-amber-500 pl-2.5">
              Hubungi Kami
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                <span>{KONTAK_DATA.alamat}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4.5 w-4.5 text-amber-500" />
                <span>{KONTAK_DATA.telepon}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4.5 w-4.5 text-amber-500" />
                <span>{KONTAK_DATA.email}</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Lower Copyright section */}
      <div className="border-t border-gray-900 bg-blue-950/80 px-4 py-5 text-center text-xs text-gray-500 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between sm:flex-row space-y-2 sm:space-y-0 text-gray-400">
          <p>© {new Date().getFullYear()} Direktorat Kemahasiswaan Universitas Pelita Bangsa. Hak Cipta Dilindungi.</p>
          <div className="flex items-center space-x-1.5 text-[11px]">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Terakreditasi B - BAN-PT</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
