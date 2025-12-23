import {
  Brain,
  Zap,
  TrendingUp,
  BookOpen,
  Users,
  CheckCircle,
} from 'lucide-react';

const featureList = [
// ... (featureList içeriği aynı kalıyor) ...
  {
    icon: Brain,
    title: 'YZ Destekli Kişiselleştirme',
    description:
      'Öğrenme stilini, hızını ve hedeflerini analiz eden akıllı algoritma, sana özel yol haritası oluşturur',
    color: 'purple',
  },
  {
    icon: Zap,
    title: 'Mikro Aksiyonlar',
    description:
      '"Python öğren" değil, "Bu videonun 2. modülünü izle (15dk)" gibi somut, küçük adımlarla ilerleme kaydet',
    color: 'pink',
  },
  {
    icon: TrendingUp,
    title: 'Dinamik Güncelleme',
    description:
      'Hızlı ilerliyorsan hızlanır, zorlanıyorsan alternatif kaynaklar önerir. Yol haritası seninle birlikte evrimleşir',
    color: 'purple',
  },
  {
    icon: BookOpen,
    title: 'Küratörlü İçerik',
    description:
      'YouTube, Udemy, Khan Academy ve daha fazlasından en kaliteli kaynakları toplar, sana en uygun olanları sunar',
    color: 'pink',
  },
  {
    icon: Users,
    title: 'Sosyal Motivasyon',
    description:
      'Aynı hedeflere sahip arkadaşlar bul, ilerleme paylaş, birlikte başarıya ulaş',
    color: 'purple',
  },
  {
    icon: CheckCircle,
    title: 'İlerleme Takibi',
    description:
      'Tamamladığın her adımı gör, motivasyonunu koru, başarı anlarını kutla',
    color: 'pink',
  },
];

// Bu, kartları oluşturan alt bileşen
const FeatureCard = ({ icon: Icon, title, description, color }) => {
  const colorClasses = {
    purple: {
      // DÜZELTME: Koyu gradient'i sildik, onun yerine hoverShadow ekledik
      // gradient: 'dark:from-purple-900/60 dark:to-purple-950/40',
      border: 'border-purple-300 dark:border-purple-500/30',
      hoverBorder: 'hover:border-purple-400 dark:hover:border-purple-500/50',
      iconBg: 'bg-purple-100 dark:bg-purple-500/20',
      iconText: 'text-purple-600 dark:text-purple-400',
      hoverShadow: 'dark:hover:shadow-purple-500/10' // Hero'daki gibi hafif bir gölge
    },
    pink: {
      // DÜZELTME: Koyu gradient'i sildik, onun yerine hoverShadow ekledik
      // gradient: 'dark:from-pink-900/60 dark:to-pink-950/40',
      border: 'border-pink-300 dark:border-pink-500/30',
      hoverBorder: 'hover:border-pink-400 dark:hover:border-pink-500/50',
      iconBg: 'bg-pink-100 dark:bg-pink-500/20',
      iconText: 'text-pink-600 dark:text-pink-400',
      hoverShadow: 'dark:hover:shadow-pink-500/10' // Hero'daki gibi hafif bir gölge
    },
  };

  const c = colorClasses[color] || colorClasses.purple;

  return (
    <div
      className={`
        {/* DÜZELTME: Arka plan Hero ile aynı yapıldı */}
        bg-white dark:bg-black/20 backdrop-blur-md
        
        {/* DÜZELTME: Koyu gradient kaldırıldı */}
        {/* ${c.gradient} */} 
        
        p-8 rounded-2xl border ${c.border} ${c.hoverBorder}
        
        {/* DÜZELTME: Koyu gölgeler kaldırıldı, Hero'daki gibi 'hover:shadow-xl' eklendi */}
        transition-all duration-300 
        hover:shadow-xl ${c.hoverShadow}
        hover:-translate-y-1 hover:scale-105
      `}
    >
      <div
        className={`w-16 h-16 ${c.iconBg} rounded-xl flex items-center justify-center mb-6`}
      >
        <Icon className={`w-8 h-8 ${c.iconText}`} />
      </div>
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
};

// Bu, ana "Neden GradusVia?" bölümü
export default function Features() {
  return (
    <section
      id="features"
      className="py-20 px-6 bg-gray-50 dark:bg-transparent"
    >
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Neden GradusVia?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Geleneksel kurs platformlarından farklı olarak, hedefine ulaşman
            için gereken tam olarak neyi, ne zaman, nasıl yapman gerektiğini
            söyleriz
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featureList.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}