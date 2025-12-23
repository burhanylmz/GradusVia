import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ChevronDown, UserCheck, LogOut, User, Settings, Brain, Home, Sparkles, MessageSquare, DollarSign, LogIn, Star } from 'lucide-react'; 
// UseAuth hook'unu doğru yoldan import ediyoruz
import useAuth from '../auth/useAuth'; 
// Kullanıcı Dropdown'ı (AdminResourceManagement'ın yanında yer alıyordu)
import UserDropdownMenu from './UserDropdownMenu'; 

// Dikkat: theme, toggleTheme ve navigateTo App'ten gelmeye devam etmeli
export default function Header({ navigateTo, activeSection, theme, toggleTheme }) {
  // 🎯 KRİTİK GÜNCELLEME: Yetkilendirme durumunu doğrudan useAuth'tan çekiyoruz
  const { isAuthenticated, auth } = useAuth();
  
  // userData artık doğrudan auth objesinden türetilebilir (Header'da sadeleştirildi)
  const userData = {
      name: auth?.userName || '',
      soyad: auth?.userSoyad || '',
      plan: auth?.subscriptionPlan || 'Free',
      isAdmin: auth?.isAdmin || false,
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mobil menü açıkken body'nin kaymasını engelle
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Component kaldırıldığında stilin sıfırlandığından emin ol
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [mobileMenuOpen]);
  
  const handleNavClick = (target) => {
    navigateTo(target);
    setMobileMenuOpen(false); // Mobil menüde linke tıklayınca menüyü kapat
  };

  return (
    <header className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg z-40 border-b border-purple-500/10 dark:border-purple-500/20">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo ve Marka */}
          <button onClick={() => handleNavClick('home')} className="flex items-center space-x-2 z-50">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent leading-none">
                GradusVia
              </span>
              <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold tracking-wider">ALPHA v1.0.0</span>
            </div>
          </button>

          {/* Orta Navigasyon (Masaüstü) */}
          <div className="hidden md:flex items-center gap-1 md:gap-3 lg:gap-5">
            {/* Ana Sayfa Linki */}
            <button
              onClick={() => handleNavClick('home')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300
                ${activeSection === 'home' 
                  ? 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50' 
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700/50'
                }`}
            >
              <Home size={16} />
              Ana Sayfa
            </button>
            
            {/* Özellikler Linki */}
            <button
              onClick={() => handleNavClick('#features')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300
                ${activeSection === 'features' 
                  ? 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50' 
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700/50'
                }`}
            >
              <Sparkles size={16} />
              Özellikler
            </button>
            
            {/* SSS Linki */}
            <button
              onClick={() => handleNavClick('#faq')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300
                ${activeSection === 'faq' 
                  ? 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50' 
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700/50'
                }`}
            >
              <MessageSquare size={16} />
              SSS
            </button>

            {/* YORUMLAR LİNKİ */}
            <button
              onClick={() => handleNavClick('#testimonials')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300
                ${activeSection === 'testimonials' 
                  ? 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50' 
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700/50'
                }`}
            >
              <Star size={16} />
              Yorumlar
            </button>
            
            {/* Fiyatlandırma Linki */}
            <button
              onClick={() => handleNavClick('#pricing')}
              className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full text-sm lg:text-base font-medium transition-all duration-300
                ${activeSection === 'pricing' 
                  ? 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/50' 
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700/50'
                }`}
            >
              <DollarSign size={16} />
              Fiyatlandırma
            </button>
          </div>

          {/* Sağ Taraf: Tema, Giriş/Avatar ve Mobil Menü Butonu */}
          <div className="flex items-center gap-3">
            {/* Tema Değiştirme Butonu */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Giriş Butonu veya Kullanıcı Avatarı */}
            <div className="hidden md:block">
              {/* isLoggedIn yerine isAuthenticated kullanıldı */}
              {isAuthenticated ? (
                <UserDropdownMenu 
                  userData={userData} 
                  navigateTo={handleNavClick} 
                />
              ) : (
                <button
                  onClick={() => handleNavClick('login')}
                  className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white hover:shadow-lg hover:shadow-purple-500/50 transition font-semibold text-sm lg:text-base whitespace-nowrap"
                >
                  <span className="flex items-center gap-2">
                    <LogIn size={16} />
                    Giriş Yap
                  </span>
                </button>
              )}
            </div>

            {/* Mobil Menü Butonu */}
            <button
              className="md:hidden p-2 text-slate-600 dark:text-gray-300 z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobil Menü Paneli */}
      <div 
        className={`md:hidden fixed inset-0 bg-white dark:bg-slate-900 w-full h-full transition-transform duration-300 ease-in-out z-40
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="container mx-auto px-6 pt-32 pb-12 flex flex-col h-full">
          {/* Mobil Navigasyon Linkleri */}
          <nav className="flex flex-col gap-6">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-2xl font-semibold text-slate-700 dark:text-gray-200"
            >
              <Home size={24} /> Ana Sayfa
            </button>
            <button
              onClick={() => handleNavClick('#features')}
              className="flex items-center gap-3 text-2xl font-semibold text-slate-700 dark:text-gray-200"
            >
              <Sparkles size={24} /> Özellikler
            </button>
            <button
              onClick={() => handleNavClick('#faq')}
              className="flex items-center gap-3 text-2xl font-semibold text-slate-700 dark:text-gray-200"
            >
              <MessageSquare size={24} /> S.S.S.
            </button>
            {/* YORUMLAR (MOBİL YENİ) */}
            <button
              onClick={() => handleNavClick('#testimonials')}
              className="flex items-center gap-3 text-2xl font-semibold text-slate-700 dark:text-gray-200"
            >
              <Star size={24} /> Yorumlar
            </button>
            <button
              onClick={() => handleNavClick('#pricing')}
              className="flex items-center gap-3 text-2xl font-semibold text-slate-700 dark:text-gray-200"
            >
              <DollarSign size={24} /> Fiyatlandırma
            </button>
          </nav>
          
          {/* Mobil Giriş Butonu (En altta) */}
          <div className="mt-auto">
            {/* isLoggedIn yerine isAuthenticated kullanıldı */}
            {isAuthenticated ? (
              <UserDropdownMenu 
                userData={userData} 
                navigateTo={handleNavClick} 
              />
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold text-lg"
              >
                <span className="flex items-center justify-center gap-2">
                  <LogIn size={20} />
                  Giriş Yap
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}