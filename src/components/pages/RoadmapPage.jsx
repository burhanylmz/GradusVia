import React, { useState } from 'react';
// Eğer axios kuruluysa import axios from 'axios'; kullanabilirsin
// Şimdilik fetch ile native yazıyorum.

const SUBJECTS = ["Matematik", "Türkçe", "Fizik", "Kimya", "Biyoloji", "Tarih", "Coğrafya"];
const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];

const RoadmapPage = () => {
  const [loading, setLoading] = useState(false);
  const [schedule, setSchedule] = useState(null); // Oluşturulan program burada tutulacak
  
  // Form Verileri
  const [formData, setFormData] = useState({
    weeklyHours: 15,
    dailyMaxHours: 3,
    weakSubjects: [],
    busyDays: []
  });

  // Konu Seçimi Toggle (Varsa çıkar, yoksa ekle)
  const toggleSubject = (subject) => {
    setFormData(prev => ({
      ...prev,
      weakSubjects: prev.weakSubjects.includes(subject)
        ? prev.weakSubjects.filter(s => s !== subject)
        : [...prev.weakSubjects, subject]
    }));
  };

  // Gün Seçimi Toggle
  const toggleDay = (day) => {
    setFormData(prev => ({
      ...prev,
      busyDays: prev.busyDays.includes(day)
        ? prev.busyDays.filter(d => d !== day)
        : [...prev.busyDays, day]
    }));
  };

  // API İsteği
  const handleGenerate = async () => {
    setLoading(true);
    setSchedule(null);
    try {
      // Backend portun neyse onu yaz (Genelde 5000 veya 3000)
      const response = await fetch('http://localhost:5000/api/generate-roadmap', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weekly_hours: formData.weeklyHours,
          daily_max_hours: formData.dailyMaxHours,
          weak_subjects: formData.weakSubjects,
          busy_days: formData.busyDays
        })
      });

      if (!response.ok) throw new Error("API Hatası");
      
      const data = await response.json();
      setSchedule(data); // Python'dan dönen JSON: { "Pazartesi": ["Mat", "Fiz"], ... }

    } catch (error) {
      console.error("Yol haritası oluşturulamadı:", error);
      alert("Bir hata oluştu. Backend'in çalıştığından emin olun.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Başlık */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-purple-400 mb-2">Kişisel Yol Haritası</h1>
          <p className="text-gray-400">Yapay zeka destekli çalışma programını oluştur.</p>
        </header>

        {/* Kontrol Paneli ve Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Sol Kolon: Ayarlar */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 col-span-1">
            <h2 className="text-xl font-semibold mb-4 text-purple-300">Tercihlerin</h2>
            
            {/* Zayıf Dersler */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-400 mb-2">Ağırlık Verilecek Dersler</label>
              <div className="flex flex-wrap gap-2">
                {SUBJECTS.map(sub => (
                  <button
                    key={sub}
                    onClick={() => toggleSubject(sub)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      formData.weakSubjects.includes(sub)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Müsait Olmayan Günler */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-400 mb-2">Müsait Olmayan Günler</label>
              <div className="flex flex-wrap gap-2">
                {DAYS.map(day => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      formData.busyDays.includes(day)
                        ? 'bg-red-500/80 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliderlar */}
            <div className="mb-6 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Haftalık Hedef (Saat)</span>
                  <span className="text-purple-400 font-bold">{formData.weeklyHours}h</span>
                </div>
                <input
                  type="range" min="5" max="40" step="1"
                  value={formData.weeklyHours}
                  onChange={(e) => setFormData({...formData, weeklyHours: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Günlük Maksimum (Saat)</span>
                  <span className="text-purple-400 font-bold">{formData.dailyMaxHours}h</span>
                </div>
                <input
                  type="range" min="1" max="8" step="1"
                  value={formData.dailyMaxHours}
                  onChange={(e) => setFormData({...formData, dailyMaxHours: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-lg font-bold text-white shadow-lg transform transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Hesaplanıyor...' : 'Yol Haritası Oluştur'}
            </button>
          </div>

          {/* Sağ Kolon: Sonuç Gösterimi */}
          <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 min-h-[400px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 animate-pulse">
                <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p>Genetik Algoritma en uygun programı hesaplıyor...</p>
              </div>
            ) : schedule ? (
              <div>
                <h3 className="text-xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Haftalık Programın</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {DAYS.map((day) => (
                    <div key={day} className={`p-4 rounded-lg border ${schedule[day]?.length > 0 ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-800/30 border-gray-800'}`}>
                      <h4 className="font-bold text-purple-300 mb-3 flex justify-between items-center">
                        {day}
                        <span className="text-xs bg-gray-900 px-2 py-1 rounded text-gray-400">{schedule[day]?.length || 0} Saat</span>
                      </h4>
                      
                      {schedule[day] && schedule[day].length > 0 ? (
                        <div className="space-y-2">
                          {schedule[day].map((lesson, idx) => (
                            <div key={idx} className="flex items-center p-2 bg-gray-800 rounded border-l-4 border-purple-500 shadow-sm">
                              <span className="text-sm font-medium text-gray-200">{lesson}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 italic">Boş Gün</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500">
                <svg className="w-16 h-16 mb-4 opacity-20" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/></svg>
                <p>Henüz bir program oluşturulmadı.</p>
                <p className="text-sm">Sol taraftan kriterlerini seç ve başla.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RoadmapPage;