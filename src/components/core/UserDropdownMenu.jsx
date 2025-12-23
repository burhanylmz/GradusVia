import React, { useState, useEffect, useRef } from 'react';
import {
  LogOut,
  ChevronDown,
  User,
  Settings,
  LayoutDashboard, // Dashboard (Panel) ikonu eklendi
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function UserDropdownMenu({ userData, navigateTo }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const initials = (userData?.name?.[0] || '') + (userData?.soyad?.[0] || '');

  const handleLogout = () => {
    Swal.fire({
      title: 'Çıkış Yap',
      text: "Çıkış yapmak istediğinize emin misiniz?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Evet, Çıkış Yap',
      cancelButtonText: 'İptal',
      background: '#1e293b',
      customClass: {
        popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
        title: 'text-slate-900 dark:text-white',
        htmlContainer: 'text-slate-600 dark:text-gray-400',
        confirmButton: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
        cancelButton: 'bg-gray-200 dark:bg-gray-700 text-slate-900 dark:text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
        actions: 'gap-4',
        icon: 'text-purple-400',
      },
      buttonsStyling: false,
    }).then((result) => {
      if (result.isConfirmed) {
        navigateTo('logout');
      }
    });
  };

  // Dropdown menü dışına tıklandığında kapatma
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // --- DÜZELTME: Menü linkleri yeni Dashboard yapısına göre güncellendi ---
  const menuItems = [
    { name: 'Ana Panel', icon: LayoutDashboard, page: 'dashboard', enabled: true },
    { name: 'Profilim', icon: User, page: 'profile', enabled: true }, // 'dashboard' içindeki bir sayfaya yönlendirebilir
    { name: 'Ayarlar', icon: Settings, page: 'settings', enabled: true }, // 'dashboard' içindeki bir sayfaya yönlendirebilir
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Avatar Butonu */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-white/80 hover:text-white transition"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-white">
          {initials}
        </div>
        <div className="text-left hidden md:block">
          <div className="text-sm font-medium text-slate-900 dark:text-white">
            {userData.name} {userData.soyad}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
             {/* "Kullanıcı -" metni kaldırıldı, sadece plan adı */}
            <span className="capitalize font-medium">{userData.plan || 'Free'} Planı</span>
          </div>
        </div>
        <ChevronDown size={20} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* AÇILIR MENÜ (YENİ SIRA İLE) */}
      {isOpen && (
        <div className="absolute top-14 right-0 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-2xl border border-gray-200 dark:border-purple-500/10 z-50 overflow-hidden">
          <div className="p-2">
            
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    if (item.enabled) {
                      // 'navigateTo' App.jsx'te 'dashboard' sayfasını açacak
                      // 'profile' ve 'settings' için de 'dashboard' açılabilir
                      // ve dashboard bu sayfaları içerebilir.
                      // Şimdilik hepsi 'dashboard'a gitsin (veya kendi sayfalarına)
                      navigateTo(item.page); 
                      setIsOpen(false);
                    }
                  }}
                  disabled={!item.enabled}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-colors
                    ${item.enabled
                      ? 'text-slate-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-purple-900/50'
                      : 'text-slate-400 dark:text-gray-600 cursor-not-allowed'
                    }
                  `}
                >
                  <Icon size={18} />
                  {item.name}
                  {!item.enabled && <span className="text-xs text-purple-400 dark:text-purple-600">(Yakında)</span>}
                </button>
              );
            })}

            {/* Ayırıcı Çizgi */}
            <div className="border-t border-gray-200 dark:border-gray-700/50 my-2"></div>

            {/* Çıkış Yap Butonu */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
            >
              <LogOut size={18} />
              Çıkış Yap
            </button>
          </div>
        </div>
      )}
    </div>
  );
}