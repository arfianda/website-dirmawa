import React from 'react';
import { LayananItem } from '@/types';
import { LAYANAN_DATA } from '@/data';
import { Heart, Briefcase, Banknote, Calendar, MessageSquare, Shield } from 'lucide-react';

export default function LayananView() {
  // Helper function to get icon component with props
  const getIcon = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Heart: Heart,
      Briefcase: Briefcase,
      Banknote: Banknote,
      Calendar: Calendar,
      MessageSquare: MessageSquare,
      Shield: Shield
    };
    const Icon = iconMap[iconName] || Heart;
    return <Icon className="h-5 w-5 text-blue-600" />;
  };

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
                {getIcon(layanan.ikon)}
              </div>
              <div>
                <h3 className="font-bold text-blue-900">{layanan.judul}</h3>
                <p className="text-gray-700">{layanan.deskripsi}</p>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold text-gray-800 mb-2">Manfaat:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {layanan.manfaat.map((manfaat, index) => (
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