import React, { useState } from 'react';
import { TabId } from '@/types';
import { Trophy, BookOpen, Users, GraduationCap, Home, Search, Menu, X, Building, Heart, Phone } from 'lucide-react';

interface NavbarProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  onSearchGlobal: (query: string) => void;
  onClearUkmDetail?: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onSearchGlobal, onClearUkmDetail }: NavbarProps) {
  const [searchVal, setSearchVal] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'beranda' as TabId, label: 'Beranda', icon: Home },
    { id: 'alumni' as TabId, label: 'Portal Alumni', icon: GraduationCap },
    { id: 'prestasi' as TabId, label: 'Panggung Prestasi', icon: Trophy },
    { id: 'beasiswa' as TabId, label: 'Portal Beasiswa', icon: BookOpen },
    { id: 'ukm' as TabId, label: 'UKM & Ormawa', icon: Users },
    { id: 'profil' as TabId, label: 'Profil', icon: Building },
    { id: 'layanan' as TabId, label: 'Layanan', icon: Heart },
    { id: 'kontak' as TabId, label: 'Kontak', icon: Phone },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchGlobal(searchVal);
  };

  const handleTabClick = (tabId: TabId) => {
    setActiveTab(tabId);
    setMobileOpen(false);
    if (onClearUkmDetail) {
      onClearUkmDetail();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Title */}
        <div 
          className="flex cursor-pointer items-center space-x-3 transition hover:opacity-90"
          onClick={() => handleTabClick('beranda')}
        >
          {/* Logo representation based on UPB identity */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900 to-blue-750 text-white shadow-md shadow-blue-900/10">
            <GraduationCap className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-blue-950 sm:text-base">
              KEMAHASISWAAN
            </h1>
            <p className="text-[10px] font-bold tracking-wider text-amber-500 uppercase sm:text-[11px]">
              UNIVERSITAS PELITA BANGSA
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`group flex items-center space-x-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-sm shadow-blue-900/15'
                    : 'text-gray-600 hover:bg-gray-100/80 hover:text-blue-950'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-amber-400' : 'text-gray-400 group-hover:text-blue-900'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Global Search Bar (Desktop) */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Cari layanan, berita, UKM..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full rounded-full border border-gray-300 bg-gray-50/50 py-1.5 pl-10 pr-4 text-xs font-medium text-gray-800 transition focus:border-blue-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/10"
          />
          <Search className="absolute left-3.5 top-2 h-4 w-4 text-gray-400" />
          {searchVal && (
            <button 
              type="button" 
              onClick={() => { setSearchVal(''); onSearchGlobal(''); }}
              className="absolute right-3 top-2.5 text-[10px] font-semibold text-gray-400 hover:text-gray-600"
            >
              Hapus
            </button>
          )}
        </form>

        {/* Mobile Menu Buttons */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-3 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative mb-3.5">
            <input
              type="text"
              placeholder="Cari..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-800"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          </form>

          <div className="space-y-1.5 pb-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex w-full items-center space-x-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-blue-900'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-amber-400' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
