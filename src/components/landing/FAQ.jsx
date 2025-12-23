import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Tek bir S.S.S. öğesi için alt bileşen
const AccordionItem = ({ title, children, isOpen, setIsOpen }) => {
  return (
    <div className="bg-white dark:bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-purple-500/20 overflow-hidden transition-all duration-300 hover:shadow-lg dark:hover:shadow-purple-500/10 hover:border-purple-300 dark:hover:border-purple-500/30">
      <button
        onClick={setIsOpen}
        className="flex justify-between items-center w-full px-6 py-5 text-left group"
      >
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
          {title}
        </h3>
        <div className="flex-shrink-0 ml-4 w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-200 dark:group-hover:bg-purple-500/30 transition-all duration-200">
          <ChevronDown
            size={20}
            className={`text-purple-600 dark:text-purple-400 transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-6 text-base text-gray-600 dark:text-gray-400 prose dark:prose-invert max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
};

// S.S.S. ana bileşeni
export default function FAQ() {
  // Sadece bir öğenin açık olmasını sağlar
  const [openIndex, setOpenIndex] = useState(null);

  const handleSetOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "GradusVia tam olarak nedir?",
      answer: (
        <p>
          GradusVia, hedeflerinize (ister YKS sıralaması, ister yeni bir kariyer) ulaşmanız için size özel, yapay zeka destekli bir yol haritası sunan kişisel öğrenme koçunuzdur. "Ne çalışmalıyım?" karmaşasını bitirir, size günlük mikro adımlar verir.
        </p>
      )
    },
    {
      question: "Yapay zeka koçu nasıl çalışıyor?",
      answer: (
        <p>
          Koçumuz, hedefinizi, mevcut bilgi seviyenizi ve öğrenme stilinizi analiz eder. Ardından, internetteki en iyi (ücretsiz ve ücretli) kaynakları (video, makale, proje) tarar ve sizin için en verimli öğrenme sırasını belirleyerek size bir yol haritası çizer.
        </p>
      )
    },
    {
      question: "Platform ücretli mi?",
      answer: (
        <p>
          GradusVia'nın temel özellikleri (hedef belirleme, örnek haritaları inceleme) ücretsizdir. Kişiselleştirilmiş, derinlemesine yapay zeka analizi ve ilerleme takibi sunan Premium Koçluk paketimiz için yakında bir fiyatlandırma sayfamız olacak.
        </p>
      )
    },
    {
      question: "Diğer kurs platformlarından farkı nedir?",
      answer: (
        <p>
          Diğer platformlar size "içerik" satar (örn: 10 saatlik bir video kurs). GradusVia ise size "sonuç" sunar. Biz içerik üretmiyoruz; hedefinize ulaşmanız için en iyi içerikleri sizin adınıza organize ediyor ve size "Bugün 15 dakikanı şuna ayır" diyoruz.
        </p>
      )
    }
  ];

  return (
    <section id="faq" className="py-20 px-6 dark:bg-transparent relative overflow-hidden">
      {/* Dekoratif arka plan efektleri */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 dark:bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-500/20 rounded-full mb-4">
            <span className="text-purple-600 dark:text-purple-400 font-semibold text-sm">
              ❓ S.S.S.
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Aklınıza takılan soruların cevaplarını burada bulabilirsiniz.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              title={item.question}
              isOpen={openIndex === index}
              setIsOpen={() => handleSetOpen(index)}
            >
              {item.answer}
            </AccordionItem>
          ))}
        </div>

        {/* Alt bilgi */}
        <div className="mt-12 text-center p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border border-purple-200 dark:border-purple-500/20">
          <p className="text-gray-700 dark:text-gray-300 mb-2">
            Sorunuz cevap bulamadı mı?
          </p>
          
          {/* DÜZELTME: Eksik olan <a> etiketi buraya eklendi */}
          <a
            href="#contact"
            className="inline-flex items-center text-purple-600 dark:text-purple-400 font-semibold hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            Bize ulaşın →
          </a>
        </div>
      </div>
    </section>
  );
}