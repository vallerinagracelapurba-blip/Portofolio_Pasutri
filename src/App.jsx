import React from 'react';
import './index.css';

// Data dummy untuk masing-masing profil/branch
const profiles = [
  { id: 1, name: 'Ketua Departemen', role: 'Head of PSDM', link: '/profil-1' },
  { id: 2, name: 'Anggota 1', role: 'Staff PSDM', link: '/profil-2' },
  { id: 3, name: 'Anggota 2', role: 'Staff PSDM', link: '/profil-3' },
  { id: 4, name: 'Anggota 3', role: 'Staff PSDM', link: '/profil-4' },
];

export default function App() {
  return (
    <div className="app-container">
      {/* Bagian Header / Judul Utama */}
      <header className="header">
        <h1 className="title">
          Departemen PSDM
        </h1>
        <p className="subtitle">
          HMPSTI Kabinet Innovara
        </p>
      </header>

      {/* Bagian Konten Utama - Grid Profil */}
      <main className="main-content">
        <div className="grid-container">
          {profiles.map((profile) => (
            <div key={profile.id} className="card">
              {/* Tempat untuk foto profil */}
              <div className="avatar-placeholder"></div>
              
              <h3 className="card-name">{profile.name}</h3>
              <p className="card-role">{profile.role}</p>
              
              {/* Tombol yang nanti bisa dihubungkan pakai React Router (<Link>) */}
              <button 
                className="btn-profile"
                onClick={() => window.location.href = profile.link}
              >
                Lihat Profil
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}