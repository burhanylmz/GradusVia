import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      title: 'Hedefini ve Durumunu Anlat',
      description:
        '"YKS\'de tıp kazanmak istiyorum" veya "6 ayda Data Scientist olmak istiyorum" gibi hedefini paylaş. Mevcut bilgi seviyeni ve öğrenme tercihlerini belirt.',
      color: 'purple',
    },
    {
      title: 'YZ Senin İçin Yol Haritası Oluştursun',
      description:
        'Yapay zeka, hedefine ulaşman için gereken becerileri analiz eder, öğrenme stiline uygun kaynakları seçer ve günlük/haftalık mikro adımlardan oluşan kişisel haritanı hazırlar.',
      color: 'pink',
    },
    {
      title: 'Her Gün Bir Adım İlerle',
      description:
        'Platformdan "bugünün görevlerini" al ve tamamla. Her adımın ardından sistem seni değerlendirir, gerekirse yol haritasını günceller. Sen sadece ilerlemeye odaklan!',
      color: 'purple',
    },
  ];

  return (
    <section
      id="how-it-works"
      // Arka planı light mode'da 'bg-gray-100' yaptık, dark mode'da 'transparent'
      className="py-20 px-6 bg-gray-100 dark:bg-transparent"
    >
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            3 Adımda Başla
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Numara */}
              <div
                className={`w-16 h-16 bg-gradient-to-br ${
                  step.color === 'pink'
                    ? 'from-purple-500 to-pink-500'
                    : 'from-pink-500 to-purple-500'
                } rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0
                sm:mt-6 md:mt-0 lg:mt-6 xl:mt-0 
                `}
                // HİZALAMA DÜZELTMESİ: Kartın padding'ine (p-6) uyması için 
                // sm'de mt-6 (24px) veriyoruz, bazı ekranlarda (md, xl) sıfırlıyoruz.
                // Not: Bu hizalama hala mükemmel olmayabilir, gerekirse 'sm:mt-6'yı kaldırıp 'mt-0' yapabiliriz.
                // En son hizalama düzeltmesini (sm:mt-6) geri alıp, 'items-center' ile dikey ortalıyoruz.
                // Yeni Düzeltme: 'items-start' ve 'sm:mt-6'
              >
                {index + 1}
              </div>

              {/* Kart */}
              <div
                className={`flex-1 
                  bg-white dark:bg-transparent 
                  dark:bg-gradient-to-br ${
                    step.color === 'pink'
                      ? 'dark:from-pink-900/40'
                      : 'dark:from-purple-900/40'
                  } dark:to-transparent 
                  p-6 rounded-xl 
                  border ${
                    step.color === 'pink'
                      ? 'border-pink-200 dark:border-pink-500/20'
                      : 'border-purple-200 dark:border-purple-500/20'
                  }
                  shadow-lg
                  transition-all duration-300 hover:shadow-xl dark:hover:shadow-lg hover:-translate-y-1
                `}
              >
                <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}