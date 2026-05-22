import React from 'react';
import { KontakData } from '@/types';
import { KONTAK_DATA } from '@/data';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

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
                    {/* Simple emoji icons for social media - sufficient for demonstration */}
                    <span role="img" aria-label={media.platform} className="h-5 w-5 text-blue-600">
                      {media.platform === 'Facebook' ? '📘' :
                       media.platform === 'Twitter' ? '🐦' :
                       media.platform === 'Instagram' ? '📷' :
                       media.platform === 'YouTube' ? '📺' : '🔗'}
                    </span>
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