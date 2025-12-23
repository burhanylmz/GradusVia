import React, { useState, useEffect, useRef } from 'react';
import { Send, Brain, User, CornerDownLeft } from 'lucide-react';

// 'theme' prop'u veya 'getTheme' fonksiyonu kaldırıldı.
// Tema, artık App.jsx'in <html> etiketine eklediği 'dark' class'ı
// tarafından (Tailwind'in standart yoluyla) yönetilecek.
export default function CoachPage() { 
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Merhaba! Ben GradusVia Koçu. Hedeflerin neler? Sana nasıl bir yol haritası çıkarmamı istersin?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // ADIM 1: Hafıza (önceki analiz) için state eklendi.
  const [sonAnaliz, setSonAnaliz] = useState({});

  // API Adresi (Endpoint 'tavsiye_al' olarak güncellendi)
  // KRİTİK DÜZELTME: API'yi kendi bilgisayarınızdaki Flask sunucusuna yönlendiriyoruz.
  const API_URL = 'http://localhost:5000/api/tavsiye_al';

  // DÜZELTME (Footer'a kayma sorunu için):
  // Mesajların olduğu *iç* div'e referans
  const messageContainerRef = useRef(null);

  // Mesajlar değiştikçe sadece iç div'i kaydır
  const scrollToBottom = () => {
    if (messageContainerRef.current) {
      const { scrollHeight } = messageContainerRef.current;
      messageContainerRef.current.scrollTop = scrollHeight;
    }
  };
  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    const currentInput = input.trim(); // 'input' state'inin mevcut değerini al
    if (currentInput === '') return;

    const userMessage = {
      id: Date.now(), // ID'ler için Date.now() kullanmak daha güvenli
      sender: 'user',
      text: currentInput,
    };
    
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token'); 
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        // ADIM 2: Fetch isteğine hafızadaki 'sonAnaliz' ve 'istek' eklendi.
        body: JSON.stringify({ 
          istek: currentInput, 
          onceki_analiz: sonAnaliz 
        }),
      });

      if (!response.ok) {
        throw new Error(`Sunucuya ulaşılamadı (${response.status}). Ağ ayarlarınızı veya sunucunun çalıştığını kontrol edin.`);
      }

      const data = await response.json();
      
      // --- TYPING EFFECT BAŞLANGICI ---
      
      // DÜZELTME (Boş mesaj sorunu): 'coaching_text' -> 'kisisel_cevap'
      const fullText = data.kisisel_cevap; 
      
      // ADIM 3 (Hafıza güncelleme): 'analiz_verisi' alınıyor.
      const analysisData = data.analiz_verisi;

      if (!fullText) {
        throw new Error("Sunucudan 'kisisel_cevap' alınamadı veya içerik boş.");
      }

      // 1. Önce *boş* bir AI mesajı oluştur ve state'e ekle
      const newAiMessageId = Date.now() + 1;
      const newAiMessage = {
        id: newAiMessageId,
        sender: 'ai',
        text: '', // Boş metinle başla
      };
      setMessages((prevMessages) => [...prevMessages, newAiMessage]);

      // 2. Hafızayı (sonAnaliz) hemen güncelle
      if (analysisData) {
        setSonAnaliz(analysisData);
      }

      // 3. Typing effect'i başlat
      const chars = fullText.split('');
      const typingSpeed = 20; // ms cinsinden (düşük = daha hızlı)

      for (let i = 0; i < chars.length; i++) {
        await new Promise(resolve => setTimeout(resolve, typingSpeed));

        setMessages(prevMessages => 
          prevMessages.map(msg => 
            msg.id === newAiMessageId
              ? { ...msg, text: msg.text + chars[i] } // Metne bir harf ekle
              : msg
          )
        );

        if (i % 5 === 0) {
          scrollToBottom();
        }
      }
      scrollToBottom();
      // --- TYPING EFFECT BİTİŞİ ---

    } catch (error) {
      console.error('API Hatası:', error);
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Üzgünüm, bir sorun oluştu. (Hata: ${error.message})`,
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false); // Yazma efekti bittikten sonra yüklemeyi durdur
    }
  };

  // JSX (Görünüm)
  return (
    // DÜZELTME (Footer'ın görünmesi): py-24 -> pt-24 (üst) ve pb-16 (alt) olarak ayrıldı.
    <div className="pt-24 pb-16 px-6">
      
      {/* TEMA DÜZELTMESİ (Ters Renkler):
        Tüm 'theme === "dark"' kontrolleri kaldırıldı.
        Sadece standart Tailwind 'dark:' önekleri kullanıldı.
        App.jsx'teki <html> class'ına göre renkler otomatik değişecek.
      */}
      <div className="max-w-5xl mx-auto h-[75vh] flex flex-col bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
        
        {/* Mesajların olduğu alan (Referans buraya eklendi) */}
        <div ref={messageContainerRef} className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'ai' ? 'justify-start' : 'justify-end'
              }`}
            >
              <div
                className={`flex items-start gap-3 max-w-xl ${
                  message.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${
                    message.sender === 'ai'
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                      : 'bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200' // TEMA DÜZELTİLDİ
                  }`}
                >
                  {message.sender === 'ai' ? <Brain size={20} /> : <User size={20} />}
                </div>
                {/* Mesaj balonu */}
                <div
                  className={`p-4 rounded-2xl ${
                    message.sender === 'ai'
                      ? 'bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-tl-none' // TEMA DÜZELTİLDİ
                      : 'bg-purple-500 text-white rounded-tr-none'
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-sans">{message.text}</pre>
                </div>
              </div>
            </div>
          ))}
          {/* Yükleniyor... animasyonu */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3 max-w-xl">
                <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  <Brain size={20} />
                </div>
                <div className="p-4 rounded-2xl bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-tl-none"> {/* TEMA DÜZELTİLDİ */}
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* (Referans divi artık kullanılmıyor) */}
        </div>

        {/* Yazma alanı */}
        <div className="p-6 border-t border-gray-200 dark:border-slate-700"> {/* TEMA DÜZELTİLDİ */}
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Koçuna hedeflerini anlat (örn: 6 ayda YKS'de 20k yapmak istiyorum...)"
              className="w-full p-4 pr-20 box-border resize-none rounded-lg border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500" // TEMA DÜZELTİLDİ
              rows={2}
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="absolute right-4 bottom-3 p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-purple-400"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div> : <Send size={20} />}
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 ml-1"> {/* TEMA DÜZELTİLDİ */}
              <CornerDownLeft size={12} className="inline-block -mt-1" /> + Shift ile yeni satıra geçebilirsiniz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}