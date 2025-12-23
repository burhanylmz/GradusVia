// src/components/auth/LoginPage.jsx

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
// Yeni hook'u içe aktar
import useAuth from './useAuth'; 

export default function LoginPage({ navigateTo }) {
  const { setAuthData } = useAuth(); // setAuthData'yı useAuth'tan al
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true); 
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(''); 
  const [isLoading, setIsLoading] = useState(false);

  // NOT: Eski storeAuthData fonksiyonu artık burada değil, useAuth.jsx içinde!

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Bir hata oluştu.');
      }

      // Başarılı giriş
      
      // 🎯 MERKEZİ GÜNCELLEME: Auth verilerini kaydetmek için setAuthData'yı çağır
      setAuthData({
        token: data.token,
        userName: data.userName,
        userSoyad: data.userSoyad,
        subscriptionPlan: data.subscriptionPlan,
        rememberMe: rememberMe, // Hangi storage'a yazılacağını belirler
        email: email, // Admin kontrolü için email'i gönder
      });
      
      setSuccess('Giriş başarılı! Panele yönlendiriliyorsunuz...');
      
      setTimeout(() => {
        navigateTo('dashboard'); 
      }, 2000); 

    } catch (err) {
      if (err.message === 'Failed to fetch') {
        setError('Sunucuya bağlanılamıyor. Lütfen daha sonra tekrar deneyin.');
      } else {
        setError(err.message || 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.');
      }
    } finally {
      if (!success) {
          setIsLoading(false); 
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-6 dark:bg-transparent">
      <div className="max-w-md w-full p-8 bg-white dark:bg-slate-900/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 dark:border-purple-500/20">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Giriş Yap
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Hesabınıza erişmek için giriş yapın
          </p>
        </div>

        {/* Hata Mesajı */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 text-red-500 dark:text-red-400 rounded-lg flex items-center gap-3">
            <AlertCircle size={20} />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {/* BAŞARI Mesajı */}
        {success && (
          <div className="mb-4 p-4 bg-green-500/10 border border-green-500/30 text-green-700 dark:text-green-400 rounded-lg flex items-center gap-3">
            <AlertCircle size={20} />
            <span className="text-sm font-medium">{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Girişi */}
          <div className="relative">
            <Mail
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3.5 bg-gray-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Şifre Girişi */}
          <div className="relative">
            <Lock
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Şifre"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-12 pr-12 py-3.5 bg-gray-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-purple-500 dark:hover:text-purple-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Beni Hatırla Checkbox'ı */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 dark:bg-slate-700 dark:border-slate-600"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                Beni Hatırla
              </label>
            </div>
            {/* Şifremi Unuttum linki (opsiyonel) */}
            <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300">
              Şifremi unuttum
            </a>
          </div>

          {/* Giriş Butonu */}
          <div>
            <button
              type="submit"
              disabled={isLoading || success} 
              className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex justify-center items-center">
                  <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></div>
                  Giriş Yapılıyor...
                </div>
              ) : (
                'Giriş Yap'
              )}
            </button>
          </div>
        </form>

        {/* Kayıt Ol Linki */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Hesabın yok mu?{' '}
            <button
              onClick={() => navigateTo('register')}
              className="font-semibold text-purple-600 dark:text-purple-400 hover:underline"
            >
              Hemen hesap oluştur
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}