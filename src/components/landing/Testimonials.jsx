import React from 'react';
import { Star } from 'lucide-react';

const TestimonialCard = ({ quote, name, title, avatar }) => (
  <div className="
    h-full p-6 rounded-2xl 
    bg-white dark:bg-transparent 
    dark:bg-gradient-to-br from-purple-900/40 to-transparent 
    border border-gray-200 dark:border-purple-500/20
    hover:border-purple-400 dark:hover:border-purple-500/40
    transition-all duration-300 hover:shadow-xl hover:-translate-y-1
  ">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <p className="text-gray-600 dark:text-gray-300 mb-4 text-base">
      {quote}
    </p>
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-white">
        {avatar}
      </div>
      <div>
        <div className="font-semibold text-slate-800 dark:text-white">{name}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
      </div>
    </div>
  </div>
);

export default function Testimonials() {
  return (
    // ID="testimonials" EKLENDİ ve dark:bg-transparent EKLENDİ
    <section id="testimonials" className="py-20 px-6 dark:bg-transparent">
      <div className="container mx-auto">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Onlar Hedeflerine Ulaştı
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Kullanıcılarımızın GradusVia deneyimleri.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <TestimonialCard
            quote="Matematik'te çok zorlanıyordum. GradusVia her gün küçük adımlarla ilerlememi sağladı. 3 ayda deneme sınavlarımda 30 net arttı!"
            name="Ayşe Y."
            title="YKS Öğrencisi"
            avatar="AY"
          />
          <TestimonialCard
            quote="Sıfırdan yazılım öğrendim. Platform hangi videoları izleyeceğimi, hangi projeleri yapacağımı söyledi. 5 ayda ilk işimi buldum!"
            name="Mehmet K."
            title="Frontend Developer"
            avatar="MK"
          />
          <TestimonialCard
            quote="En sevdiğim özellik günlük bildirimler. Her sabah ne yapacağımı biliyorum. Artık 'boğulmuş' hissetmiyorum!"
            name="Zeynep A."
            title="Üniversite Öğrencisi"
            avatar="ZA"
          />
        </div>
      </div>
    </section>
  );
}