import React, { useState } from 'react';
import { Target, Brain, Zap, School, Briefcase, ArrowRight } from 'lucide-react';

// Bu bileşen, Hero'nun içindeki YKS ve Kariyer kartlarını yönetecek
const InfoCard = ({ icon, title, description, details }) => {
  const IconComponent = icon;

  return (
    <div
      className={`
        bg-white/5 dark:bg-black/20 backdrop-blur-md 
        p-8 rounded-2xl border border-white/10 
        h-full flex flex-col
        transition-all duration-300 
        hover:border-white/30 hover:shadow-2xl 
        hover:-translate-y-1 hover:shadow-purple-500/20 
      `}
    >
      <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-5 bg-purple-500/20`}>
        <IconComponent className={`w-7 h-7 text-purple-300`} />
      </div>
      <h3 className="text-2xl font-semibold mb-3 text-slate-800 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 text-base mb-6">{description}</p>
      
      <div className="space-y-5 border-t border-white/10 pt-6">
        {details.map((detail, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-purple-500/20">
              <detail.icon className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-slate-800 dark:text-white mb-1">{detail.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">{detail.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Bu, Hero'nun ana bileşeni
export default function Hero({ navigateTo }) {
  const yksDetails = [
    {
      icon: Target,
      title: "Hedefini Belirle",
      description: "YKS Sayısal'da 80K sıralama istiyorum, ama Matematik temelim zayıf"
    },
    {
      icon: Brain,
      title: "YZ Analizi",
      description: "Öğrenme stilini tespit edip, mevcut seviyeni analiz eder"
    },
    {
      icon: Zap,
      title: "Günlük Mikro Adımlar",
      description: "Bugün: Fonksiyonlar konusundan 5 soru çöz, şu videoyu izle (12 dk)"
    }
  ];

  const careerDetails = [
    {
      icon: Target,
      title: "Kariyer Hedefini Gir",
      description: "6 ayda Frontend Developer olmak istiyorum, programlama bilgim yok"
    },
    {
      icon: Brain,
      title: "Yetenek Boşluğu Analizi",
      description: "Hedefin için gereken beceriler vs mevcut becerilerin arasındaki farkı belirler"
    },
    {
      icon: Zap,
      title: "Haftalık Proje Tabanlı Öğrenme",
      description: "Bu hafta: HTML/CSS ile basit bir portfolio sitesi yap, şu 3 kaynağı incele"
    }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center py-24 px-6 overflow-hidden dark:bg-transparent" // <-- DÜZELTME BURADA
    >
      {/* Arka Plandaki Kavisli SVG Ok (YKS'den Kariyere) */}
      <div className="absolute inset-0 w-full h-full hidden lg:flex items-center justify-center z-0">
        <svg
          width="1200"
          height="600"
          viewBox="0 0 1200 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-10 dark:opacity-20"
        >
          {/* Soldan sağa akan ok yolu */}
          <path
            d="M 100 300 Q 350 100, 600 300 Q 850 500, 1100 300"
            stroke="url(#paint0_linear_hero_arrow)"
            strokeWidth="40"
            strokeLinecap="round"
            fill="none"
          />
          {/* Ok başı */}
          <path
            d="M 1100 300 L 1060 270 M 1100 300 L 1060 330"
            stroke="url(#paint0_linear_hero_arrow)"
            strokeWidth="40"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="paint0_linear_hero_arrow"
              x1="100"
              y1="300"
              x2="1100"
              y2="300"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#A855F7" />
              <stop offset="0.5" stopColor="#EC4899" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Ana İçerik Konteyneri */}
      <div className="container mx-auto max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* SOL: YKS Öğrencisi Kartı (4 kolon) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <InfoCard
              icon={School}
              title="YKS Öğrencisi"
              description="YKS'ye mi hazırlanıyorsun? Hedeflediğin sıralama için sana özel, adım adım ilerleyen yol haritası al."
              details={yksDetails}
            />
          </div>

          {/* ORTA: Ana Başlık ve CTA (4 kolon) */}
          <div className="lg:col-span-4 text-center flex flex-col justify-center">
            <div className="inline-block mb-6 px-6 py-3 bg-purple-500/20 rounded-full border border-purple-500/30 mx-auto">
              <span className="text-base font-semibold text-purple-700 dark:text-purple-300">
                🚀 Yapay Zeka Destekli Öğrenme Koçu
              </span>
            </div>

            {/* Başlık */}
            <h1 className="text-4xl md:text-6xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight text-slate-900 dark:text-white">
              Hedefine Giden Yolu
              <br />
              Adım Adım Keşfet
            </h1>

            {/* Açıklama */}
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">
              YKS'den kariyer değişimine, hedeflerine ulaşmak için kişiselleştirilmiş, mikro aksiyonlu yol haritası al.
            </p>

            {/* İstatistikler */}
            <div className="grid grid-cols-3 gap-6 mb-8 text-slate-800 dark:text-white">
              <div>
                <div className="text-2xl md:text-3xl font-bold">10K+</div>
                <div className="text-xs md:text-sm opacity-70">Aktif Öğrenci</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold">95%</div>
                <div className="text-xs md:text-sm opacity-70">Memnuniyet</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold">50K+</div>
                <div className="text-xs md:text-sm opacity-70">Tamamlanan Adım</div>
              </div>
            </div>

            {/* Hemen Başla Butonu */}
            <div className="flex justify-center">
              <button
                onClick={() => navigateTo('register')}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  Hemen Başla
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>
          
          {/* SAĞ: Kariyer Değişimi Kartı (4 kolon) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <InfoCard
              icon={Briefcase}
              title="Kariyer Değişimi"
              description="Yeni bir kariyere mi geçiyorsun? Sıfırdan 'Frontend Developer' veya 'Data Scientist' ol, yol haritan hazır."
              details={careerDetails}
            />
          </div>

        </div>
      </div>
    </section>
  );
}