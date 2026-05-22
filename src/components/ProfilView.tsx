import React from 'react';
import { ProfilData } from '@/types';
import { PROFIL_DATA } from '@/data';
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
          <p className="mt-4 text-sm text-gray-500">
            Data struktur organisasi terkini berdasarkan Surat Keputusan Rektor Nomor SK/045/UPB/2025
          </p>
        </div>
      </section>
    </div>
  );
}