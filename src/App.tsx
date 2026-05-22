/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TabId } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AlumniView from './components/AlumniView';
import PrestasiView from './components/PrestasiView';
import BeasiswaView from './components/BeasiswaView';
import UkmView from './components/UkmView';
import ProfilView from './components/ProfilView';
import LayananView from './components/LayananView';
import KontakView from './components/KontakView';

export default function App() {
  const [activeTab, setActiveTabState] = useState<TabId>('beranda');
  const [selectedUkmId, setSelectedUkmId] = useState<string>('');
  const [globalSearch, setGlobalSearch] = useState<string>('');

  const setActiveTab = (tab: TabId) => {
    setActiveTabState(tab);
    setGlobalSearch(''); // Clear search on tab switch for pristine UX
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleGlobalSearch = (query: string) => {
    setGlobalSearch(query);
    // If the search query starts while in Beranda, let's route to Ormawa directories or search in corresponding views
    if (activeTab === 'beranda' && query) {
      setActiveTabState('ukm');
    }
  };

  const handleClearUkmDetail = () => {
    setSelectedUkmId('');
  };

  const handleSetSelectedUkmId = (id: string) => {
    setSelectedUkmId(id);
    setActiveTabState('ukm');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50 text-gray-800 font-sans selection:bg-amber-500/30">
      
      {/* 1. Header Navigation Container */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSearchGlobal={handleGlobalSearch}
        onClearUkmDetail={handleClearUkmDetail}
      />

      {/* 2. Dynamic Content Switch Board */}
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

      {/* 3. Universal Footer Container */}
      <Footer 
        setActiveTab={setActiveTab} 
        onClearUkmDetail={handleClearUkmDetail}
      />

    </div>
  );
}
