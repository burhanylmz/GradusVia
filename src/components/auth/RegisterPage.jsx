// src/components/auth/RegisterPage.jsx

import { useState } from 'react';
import { User, UserPlus, Mail, Lock, AlertCircle, Check, X } from 'lucide-react';
// Yeni hook'u içe aktar
import useAuth from './useAuth'; 

// --- Yardımcı Fonksiyonlar (Aynı Kalıyor) ---

// Şifre karmaşıklığını kontrol eden yardımcı fonksiyon
const validatePassword = (password) => {
  // ... (validatePassword mantığı aynı kalıyor) ...
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (password.length < minLength) return `Şifre en az ${minLength} karakter uzunluğunda olmalıdır.`;
  if (!hasUpperCase) return 'Şifre en az bir büyük harf içermelidir.';
  if (!hasSpecialChar) return 'Şifre en az bir özel karakter (!@#$%...) içermelidir.';
  if (!hasLowerCase) return 'Şifre en az bir küçük harf içermelidir.';
  if (!hasNumber) return 'Şifre en az bir rakam içermelidir.';
  
  return null; // Başarılı
};

// Şifre kurallarını listelemek için yardımcı bir component
const PasswordRequirements = ({ password }) => {
    const rules = [
        { check: password.length >= 8, text: 'En az 8 karakter' },
        { check: /[A-Z]/.test(password), text: 'En az 1 büyük harf (A-Z)' },
        { check: /[0-9]/.test(password), text: 'En az 1 rakam (0-9)' },
        { check: /[!@#$%^&*(),.?":{}|<>]/.test(password), text: 'En az 1 özel karakter' },
    ];

    return (
        <div className="space-y-1.5 p-3 rounded-lg bg-gray-50 dark:bg-slate-700/50 border border-gray-200 dark:border-slate-700">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Şifre Güvenliği Kuralları:</p>
            {rules.map((rule, index) => (
                <div key={index} className={`flex items-center text-xs gap-2 ${rule.check ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {rule.check ? <Check size={12} /> : <X size={12} />}
                    {rule.text}
                </div>
            ))}
        </div>
    );
};
// --- Yardımcı Fonksiyonlar Bitişi ---

export default function RegisterPage({ navigateTo }) {
  const { setAuthData } = useAuth(); // setAuthData'yı useAuth'tan al

  const [ad, setAd] = useState('');
  const [soyad, setSoyad] = useState('');
  const [email, setEmail] = useState('');
  const [sifre, setSifre] = useState('');
  const [sifreTekrar, setSifreTekrar] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // --- ÖN DOĞRULAMA KONTROLLERİ ---
    const nameRegex = /^[A-Za-zÇçĞğİıÖöŞşÜü\s]+$/;
    if (!nameRegex.test(ad.trim()) || !nameRegex.test(soyad.trim())) {
      setError('Ad ve Soyad alanları sadece harf içerebilir.');
      return;
    }

    if (sifre !== sifreTekrar) {
      setError('Şifreler uyuşmuyor.');
      return;
    }

    const passwordError = validatePassword(sifre);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'icloud.com'];
    const domain = email.toLowerCase().split('@').pop();

    if (!emailRegex.test(email) || !allowedDomains.includes(domain)) {
      setError('Lütfen geçerli bir e-posta adresi girin (örn: gmail.com, hotmail.com).');
      return;
    }
    // --- ÖN DOĞRULAMA BİTİŞİ ---

    setLoading(true);

    try {
      const uppercaseAd = ad.trim().toUpperCase();
      const uppercaseSoyad = soyad.trim().toUpperCase();

      // API Adresi
      const response = await fetch('http://localhost:3001/api/register', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ad: uppercaseAd, soyad: uppercaseSoyad, email, password: sifre }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Bir hata oluştu.');
      }
      
      // 🎯 MERKEZİ GÜNCELLEME: Kayıt sonrası otomatik giriş için setAuthData'yı çağır
      // Kayıt olduğu için default olarak "Beni Hatırla" (localStorage) kullanıyoruz
      setAuthData({
        token: data.token || 'simulated_registration_token', // Backend'den geleni kullan
        userName: data.userName || uppercaseAd, 
        userSoyad: data.userSoyad || uppercaseSoyad,
        subscriptionPlan: data.subscriptionPlan || 'Free', 
        rememberMe: true, // Kayıtta varsayılan olarak localStorage'a kaydet (Beni Hatırla)
        email: email,
      });
        
      setSuccess('Başarıyla kayıt oldunuz.');
        
      // 2 saniye sonra direkt dashboard'a yönlendir
      setTimeout(() => {
        navigateTo('dashboard');
      }, 2000); 
        
    } catch (err) {
      // Hata Yönetimi
      const displayError = err.message.includes('Failed to fetch')
        ? 'Sunucuya bağlanılamıyor. Ağınızı kontrol edin.'
        : err.message.includes('Unexpected token') 
        ? 'Sunucu hatası: Backend loglarını kontrol edin (geçersiz JSON dönüyor).'
        : err.message;
      setError(displayError);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen pt-24 pb-10 px-4">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-200 dark:border-purple-500/20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Hesap Oluştur
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Yeni bir hesap oluşturmak için bilgileri doldurun
          </p>
        </div>

        {error && (
          <div className="flex items-center p-4 text-sm text-red-800 rounded-lg bg-red-100 dark:bg-gray-800 dark:text-red-400 border border-red-200 dark:border-red-500/50">
            <AlertCircle className="flex-shrink-0 inline w-4 h-4 me-3" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center p-4 text-sm text-green-800 rounded-lg bg-green-100 dark:bg-gray-800 dark:text-green-400 border border-green-200 dark:border-green-500/50">
            <AlertCircle className="flex-shrink-0 inline w-4 h-4 me-3" />
            <span className="font-medium">{success}</span>
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Ad */}
            <div className="relative w-full">
              <input
                placeholder="Adınız"
                className="w-full pl-12 pr-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                id="ad"
                name="ad"
                type="text"
                required
                value={ad}
                onChange={(e) => setAd(e.target.value)}
              />
              <User className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
            {/* Soyad */}
            <div className="relative w-full">
              <input
                placeholder="Soyadınız"
                className="w-full pl-12 pr-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                id="soyad"
                name="soyad"
                type="text"
                required
                value={soyad}
                onChange={(e) => setSoyad(e.target.value)}
              />
              <UserPlus className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              placeholder="Email adresi"
              className="w-full pl-12 pr-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Mail className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* Şifre */}
          <div className="relative">
            <input
              placeholder="Şifre"
              className="w-full pl-12 pr-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={sifre}
              onChange={(e) => setSifre(e.target.value)}
            />
            <Lock className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* Şifre Kuralları */}
          <PasswordRequirements password={sifre} />

          {/* Şifre Tekrar */}
          <div className="relative">
            <input
              placeholder="Şifre Tekrar"
              className="w-full pl-12 pr-4 py-3 text-gray-900 dark:text-white bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              id="password-confirm"
              name="password-confirm"
              type="password"
              autoComplete="new-password"
              required
              value={sifreTekrar}
              onChange={(e) => setSifreTekrar(e.target.value)}
            />
            <Lock className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-3 px-4 font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Kayıt olunuyor...' : 'Hesap Oluştur'}
            </button>
          </div>
        </form>

        <p className="text-sm text-center text-gray-600 dark:text-gray-400">
          Zaten bir hesabın var mı?{' '}
          <button
            onClick={() => navigateTo('login')}
            className="font-medium text-purple-600 dark:text-purple-400 hover:underline"
          >
            Giriş yap
          </button>
        </p>
      </div>
    </div>
  );
}