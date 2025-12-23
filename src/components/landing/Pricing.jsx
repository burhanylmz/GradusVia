import React from 'react';
import { Check, Star, Sparkles, Zap, Crown, BookOpen } from 'lucide-react'; // BookOpen (YKS için) eklendi

// Tek bir fiyatlandırma kartı için alt bileşen
const PricingCard = ({ plan, price, period, description, features, isPopular, isPremium, navigateTo }) => {
  
  // İkonları yeni plan adlarına göre güncelle
  const getIcon = () => {
    if (plan === 'Öğrenci') return BookOpen;
    if (plan === 'Free') return Sparkles;
    if (plan === 'Plus') return Zap;
    return Crown; // Varsayılan
  };

  const Icon = getIcon();

  return (
    <div
      className={`relative h-full flex flex-col p-6 rounded-2xl
        transition-all duration-300 hover:scale-105
        ${'' /* DÜZELTME: Tüm kartlar için aynı arka plan stili */}
        bg-white shadow-md border border-gray-200 dark:bg-black/20 dark:backdrop-blur-sm dark:border-white/10 dark:hover:border-purple-500/30 dark:shadow-none
        ${isPopular ? 'border-purple-500' : ''} ${/* Popüler olana sadece border farkı */''}
      `}
    >
      {/* Popüler Rozet */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <span className="flex items-center gap-1.5 px-3 py-1 bg-white text-purple-600 text-xs font-bold rounded-full shadow-md">
            <Star size={12} className="fill-purple-600" />
            ÖĞRENCİ TERCİHİ
          </span>
        </div>
      )}

      {/* İkon (DÜZELTME: Arka plan ve renk normalleştirildi) */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 
        bg-purple-100 dark:bg-purple-500/10
      `}>
        <Icon className={`w-6 h-6 text-purple-600 dark:text-purple-400`} />
      </div>

      {/* Plan Adı (DÜZELTME: Renk normalleştirildi) */}
      <h3 className={`text-2xl font-bold mb-2 text-slate-900 dark:text-white`}>
        {plan}
      </h3>

      {/* Açıklama (DÜZELTME: Renk normalleştirildi) */}
      <p className={`text-sm mb-4 leading-relaxed text-gray-600 dark:text-gray-400`}>
        {description}
      </p>

      {/* Fiyat (DÜZELTME: Renk normalleştirildi) */}
      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className={`text-4xl font-extrabold text-slate-900 dark:text-white`}>
            {price}
          </span>
          {/* Sadece 'price' 0'dan farklıysa '/ay' göster */}
          {price !== 'Ücretsiz' && price !== '₺0' && (
            <span className={`text-lg font-medium text-gray-500 dark:text-gray-400`}>
              {period || '/ay'}
            </span>
          )}
        </div>
      </div>

      {/* Kayıt Ol Butonu (Buton stilleri farklı kalabilir) */}
      <button
        onClick={() => navigateTo('register')}
        className={`w-full px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 hover:scale-105 mb-4
          ${isPopular
            ? 'bg-white text-purple-600 hover:bg-gray-50 shadow-md' // Popüler Buton (Farklı)
            : isPremium
            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg' // Premium (Plus) Buton (Farklı)
            : 'bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600' // Free Buton (Farklı)
          }
        `}
      >
        {plan === 'Free' ? 'Ücretsiz Başla' : 'Hemen Başla'}
      </button>

      {/* Ayırıcı Çizgi (DÜZELTME: Renk normalleştirildi) */}
      <div className={`mb-4 h-px bg-gray-200 dark:bg-purple-500/20`} />

      {/* Özellikler Listesi */}
      <ul className="space-y-2.5 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            {/* Check İkonu BG (DÜZELTME: Renk normalleştirildi) */}
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 
              bg-purple-100 dark:bg-purple-500/10
            `}>
              {/* Check İkonu (DÜZELTME: Renk normalleştirildi) */}
              <Check size={12} className={`text-purple-600 dark:text-purple-400 font-bold`} />
            </div>
            {/* Özellik Metni (DÜZELTME: Renk normalleştirildi) */}
            <span className={`text-sm leading-relaxed text-gray-700 dark:text-gray-300`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Ana Fiyatlandırma Bileşeni
export default function Pricing({ navigateTo }) {
  
  // PLANLAR GÜNCELLENDİ (Öğrenci, Free, Plus ve TL Fiyatlar)
  const plans = [
    {
      plan: "Free",
      price: "Ücretsiz",
      period: "",
      description: "Platformu keşfetmek için harika bir başlangıç.",
      features: [
        "1 Adet Kişisel Yol Haritası (Genel)",
        "Temel Yapay Zeka Analizi (Hafızasız)",
        "Topluluk Erişimi",
      ],
      isPopular: false,
      isPremium: false
    },
    {
      plan: "Öğrenci",
      price: "₺49",
      period: "/ay",
      description: "Sadece YKS hedeflerine odaklananlar için.",
      features: [
        "Sınırsız YKS Yol Haritası",
        "Gelişmiş YZ Koçu (Hafızalı, YKS Odaklı)",
        "Öncelikli Destek",
        "YKS Deneme Takibi",
        "Özel YKS İçerik Kütüphanesi",
      ],
      isPopular: true,
      isPremium: false
    },
    {
      plan: "Plus",
      price: "₺199",
      period: "/ay",
      description: "Tüm hedeflerin (Kariyer, Sınavlar, Projeler) için tam potansiyel.",
      features: [
        "Tüm Öğrenci Özellikleri",
        "Sınırsız Yol Haritası (Tüm Alanlar)",
        "Aylık 1-1 Mentorluk (Opsiyonel)",
        "Mülakat Simülasyonları",
        "Tüm Sertifika Programları",
      ],
      isPopular: false,
      isPremium: true // Plus planını "Premium" (koyu tema) olarak işaretleyelim
    }
  ];

  return (
    <section id="pricing" className="pt-24 pb-16 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-transparent dark:to-transparent relative overflow-hidden">
      {/* Arka Plan Dekorasyon */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 dark:bg-pink-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl">
        {/* Başlık Bölümü */}
        <div className="text-center mb-10">
          <div className="inline-block mb-3 px-4 py-2 bg-purple-100 dark:bg-purple-500/20 rounded-full border border-purple-200 dark:border-purple-500/20">
            <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">
              💎 Fiyatlandırma
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Hedefine Uygun Planı Seç
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            İhtiyaçlarınıza en uygun planı seçin. Ücretsiz planla hemen başlayın.
          </p>
        </div>

        {/* Fiyatlandırma Kartları */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {plans.map((plan, index) => (
            <PricingCard 
              key={index} 
              navigateTo={navigateTo} 
              {...plan} 
            />
          ))}
        </div>

        {/* Alt Bilgi */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <Check size={14} className="text-purple-500" />
              Gizli ücret yok
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-purple-500" />
              İstediğiniz zaman iptal
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-purple-500" />
              7/24 destek
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}