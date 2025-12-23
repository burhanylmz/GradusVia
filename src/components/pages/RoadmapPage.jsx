import React, { useState, useEffect } from 'react';
import { 
  Target, BookOpen, CheckCircle, Lock, MapPin, 
  ChevronRight, Star, PlayCircle, Trophy, Zap, Flame,
  Clock, CalendarRange, Settings2, Timer
} from 'lucide-react';

// --- VERİ SETİ ---
const CURRICULUM = {
  "Fizik": ["9.1. Fizik Bilimine Giriş", "9.2. Madde ve Özellikleri", "9.3. Hareket ve Kuvvet", "9.4. Enerji", "9.5. Isı ve Sıcaklık", "10.1. Basınç", "10.2. Elektrik"],
  "Matematik": ["9.1. Mantık", "9.2. Kümeler", "9.3. Denklemler", "9.4. Üçgenler", "9.5. Veri", "10.1. Sayma", "10.2. Fonksiyonlar"],
  "Kimya": ["9.1. Kimya Bilimi", "9.2. Atom", "9.3. Etkileşimler", "9.4. Maddenin Halleri"],
  "Biyoloji": ["9.1. Yaşam Bilimi", "9.2. Hücre", "9.3. Canlılar"],
  "Türkçe": ["Sözcükte Anlam", "Cümlede Anlam", "Paragraf", "Yazım Kuralları"]
};

const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
const DURATIONS = [7, 14, 21, 30];

// --- YARDIMCI FONKSİYON: SAAT HESAPLAMA ---
const addMinutes = (timeStr, minutesToAdd) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes + minutesToAdd);
  
  const newHours = String(date.getHours()).padStart(2, '0');
  const newMinutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${newHours}:${newMinutes}`;
};

// 📍 DİKKAT: navigateTo prop'unu burada karşılıyoruz
const RoadmapPage = ({ navigateTo }) => {
  const [loading, setLoading] = useState(false);
  const [generatedPlans, setGeneratedPlans] = useState([]); 
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0); 
  const [finalChoice, setFinalChoice] = useState(null); 

  // State Yönetimi
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState({});
  
  const [roadmapDuration, setRoadmapDuration] = useState(7);
  const [weeklyRoutine, setWeeklyRoutine] = useState(
    DAYS.reduce((acc, day) => ({
      ...acc,
      [day]: { active: true, start: "09:00", end: "13:00" } 
    }), {})
  );

  const [calculatedWeeklyHours, setCalculatedWeeklyHours] = useState(0);

  useEffect(() => {
    let totalHours = 0;
    Object.values(weeklyRoutine).forEach(day => {
      if (day.active) {
        const start = parseInt(day.start.split(":")[0]);
        const end = parseInt(day.end.split(":")[0]);
        if (end > start) {
          totalHours += (end - start);
        }
      }
    });
    setCalculatedWeeklyHours(totalHours);
  }, [weeklyRoutine]);

  const totalSelectedTasks = Object.values(selectedTopics).flat().length;

  const toggleTopic = (subject, topic) => {
    setSelectedTopics(prev => {
      const currentList = prev[subject] || [];
      return currentList.includes(topic)
        ? { ...prev, [subject]: currentList.filter(t => t !== topic) }
        : { ...prev, [subject]: [...currentList, topic] };
    });
  };

  const updateRoutine = (day, field, value) => {
    setWeeklyRoutine(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value }
    }));
  };

  // --- PLAY BUTONU AKSİYONU ---
  const handlePlayLesson = (subject, topic) => {
    alert(`"${topic}" konusu için içerik başlatılıyor...\n\n(Bu butona basınca ileride konu anlatım videosuna yönlendireceğiz.)`);
  };

  // --- 🌟 KRİTİK FONKSİYON: PLANI GÖREVE ÇEVİR VE YÖNLENDİR ---
  const handleSelectAndActivate = () => {
    if (!activePlan) return;
    
    // 1. Planı "Görev Listesi" formatına çevir
    const newTasks = [];
    
    // Döngü süresini belirle (En fazla 7 gün dönüyoruz şimdilik)
    const daysToProcess = DAYS.slice(0, roadmapDuration > 7 ? 7 : roadmapDuration);

    daysToProcess.forEach((day, dayIndex) => {
      const lessons = activePlan.program[day] || [];
      
      lessons.forEach((lessonStr, lessonIndex) => {
        // "Fizik (Vektörler)" stringini parçala
        const [subject, topicRaw] = lessonStr.split(' (');
        const topic = topicRaw ? topicRaw.replace(')', '') : 'Genel Tekrar';

        // TasksPage'in anlayacağı formatta obje oluştur
        newTasks.push({
          id: Date.now() + Math.random(), // Benzersiz ID
          day: day,
          dayIndex: dayIndex,
          subject: subject,
          topic: topic,
          isCompleted: false, // Başlangıçta tamamlanmadı
          xp: 50, // Her ders 50 Puan
          type: 'lesson'
        });
      });
    });

    // 2. LocalStorage'a kaydet (TasksPage buradan okuyacak)
    localStorage.setItem('active_quest_log', JSON.stringify(newTasks));
    // Mevcut puanı sıfırla veya koru (Burada sıfırlıyoruz yeni macera için)
    // localStorage.setItem('user_xp', '0'); 

    // 3. Bildirim ver ve Yönlendir
    // alert(`⚔️ Maceran Başladı! Görevlerin oluşturuldu.`);
    if(navigateTo) {
        navigateTo('tasks'); // Görevler sayfasına yönlendir
    } else {
        console.error("Navigasyon fonksiyonu bulunamadı!");
    }
  };

  const handleGenerate = async () => {
    if (totalSelectedTasks === 0) {
      alert("Lütfen en az bir konu seçin.");
      return;
    }

    setLoading(true);
    setGeneratedPlans([]);
    setFinalChoice(null);
    
    try {
      const response = await fetch('http://localhost:5000/api/generate-roadmap', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weekly_hours: calculatedWeeklyHours,
          daily_max_hours: 5, 
          duration_days: roadmapDuration,
          busy_days: DAYS.filter(d => !weeklyRoutine[d].active), 
          selected_topics: selectedTopics,
        })
      });

      if (!response.ok) throw new Error("API Hatası");
      const data = await response.json();
      setGeneratedPlans(data);
      setSelectedPlanIndex(0);
    } catch (error) {
      console.error(error);
      alert("Bağlantı hatası.");
    } finally {
      setLoading(false);
    }
  };

  const activePlan = generatedPlans[selectedPlanIndex];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8 font-sans selection:bg-purple-500 selection:text-white">
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(30, 41, 59, 0.5); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #6d28d9; }
        input[type="time"]::-webkit-calendar-picker-indicator { filter: invert(1); cursor: pointer; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        
        {/* BAŞLIK */}
        <header className="mb-10 flex flex-col items-center text-center animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Zap size={14} className="fill-purple-300 animate-pulse" />
            Yapay Zeka Destekli
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            Öğrenme <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">Maceran</span>
          </h1>
          <p className="text-gray-400 max-w-lg text-lg">
            Sıkıcı tabloları geride bırak. Hedeflerini seç, süreni belirle ve yola çık.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* --- SOL TARAFTAKİ AYAR PANELİ --- */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-6 z-20">
            <div className="bg-slate-800/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-700 shadow-2xl">
              
              {/* GÖREVLER */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30">
                    <Target size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Görevler</h2>
                    <p className="text-xs text-gray-400">Konu Seçimi</p>
                  </div>
                </div>
                {totalSelectedTasks > 0 && (
                   <span className="text-[10px] font-bold text-green-400 bg-green-900/30 px-2 py-1 rounded-full border border-green-500/30">
                     {totalSelectedTasks} Seçildi
                   </span>
                )}
              </div>

              {/* MÜFREDAT LİSTESİ */}
              <div className="space-y-2 max-h-[250px] overflow-y-auto custom-scrollbar pr-2 mb-6 border-b border-slate-700 pb-4">
                {Object.keys(CURRICULUM).map((subject) => {
                  const isExpanded = expandedSubject === subject;
                  const selectedCount = (selectedTopics[subject] || []).length;
                  return (
                    <div key={subject} className={`border rounded-xl overflow-hidden transition-all duration-300 ${isExpanded ? 'bg-slate-800 border-purple-500/50' : 'bg-slate-900/50 border-slate-700 hover:border-slate-600'}`}>
                      <button 
                        onClick={() => setExpandedSubject(isExpanded ? null : subject)}
                        className="w-full flex items-center justify-between p-3 text-left group"
                      >
                        <span className={`font-bold text-sm ${isExpanded ? 'text-white' : 'text-gray-300'}`}>{subject}</span>
                        <div className="flex items-center gap-2">
                          {selectedCount > 0 && (
                            <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-bold">
                              {selectedCount}
                            </span>
                          )}
                          <ChevronRight size={14} className={`text-gray-500 transition-transform ${isExpanded ? 'rotate-90 text-purple-400' : ''}`} />
                        </div>
                      </button>
                      {isExpanded && (
                        <div className="p-2 bg-black/20 space-y-1">
                          {CURRICULUM[subject].map((topic) => {
                            const isSelected = (selectedTopics[subject] || []).includes(topic);
                            return (
                              <div 
                                key={topic} 
                                onClick={() => toggleTopic(subject, topic)}
                                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all ${
                                  isSelected ? 'bg-purple-600/20 border border-purple-500/50' : 'hover:bg-white/5 border border-transparent'
                                }`}
                              >
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                                  isSelected ? 'border-purple-500 bg-purple-500' : 'border-gray-500'
                                }`}>
                                  {isSelected && <CheckCircle size={10} className="text-white" />}
                                </div>
                                <span className={`text-[11px] ${isSelected ? 'text-purple-200 font-bold' : 'text-gray-400'}`}>
                                  {topic}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* ZAMAN AYARLARI */}
              <div className="space-y-5 animate-fade-in">
                 <div>
                    <label className="text-[10px] text-gray-400 mb-2 block font-bold uppercase tracking-wider flex items-center gap-1">
                       <CalendarRange size={12} /> Yolculuk Süresi
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                       {DURATIONS.map(d => (
                          <button
                             key={d}
                             onClick={() => setRoadmapDuration(d)}
                             className={`py-2 rounded-lg text-xs font-bold transition-all border ${
                                roadmapDuration === d
                                   ? 'bg-purple-600 border-purple-500 text-white shadow-lg'
                                   : 'bg-slate-900 border-slate-700 text-gray-500 hover:border-gray-500'
                             }`}
                          >
                             {d} Gün
                          </button>
                       ))}
                    </div>
                 </div>

                 <div>
                    <div className="flex justify-between items-end mb-2">
                        <label className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider flex items-center gap-1">
                          <Timer size={12} /> Haftalık Rutin
                        </label>
                        <span className="text-[10px] font-mono text-purple-300 bg-purple-900/30 px-2 py-0.5 rounded border border-purple-500/30">
                          Haftada {calculatedWeeklyHours} Saat
                        </span>
                    </div>
                    
                    <div className="bg-slate-900/50 rounded-xl border border-slate-700 p-2 space-y-1">
                       {DAYS.map(day => (
                          <div key={day} className={`flex items-center justify-between p-2 rounded-lg transition-colors ${weeklyRoutine[day].active ? 'bg-slate-800' : 'opacity-50'}`}>
                             <label className="flex items-center gap-2 cursor-pointer min-w-[80px]">
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${weeklyRoutine[day].active ? 'bg-green-500 border-green-500' : 'border-gray-600'}`}>
                                   {weeklyRoutine[day].active && <CheckCircle size={10} className="text-white" />}
                                </div>
                                <input 
                                  type="checkbox" className="hidden" 
                                  checked={weeklyRoutine[day].active} 
                                  onChange={() => updateRoutine(day, 'active', !weeklyRoutine[day].active)}
                                />
                                <span className={`text-xs font-bold ${weeklyRoutine[day].active ? 'text-white' : 'text-gray-500'}`}>{day.slice(0,3)}</span>
                             </label>

                             {weeklyRoutine[day].active ? (
                               <div className="flex items-center gap-1">
                                  <input 
                                    type="time" 
                                    value={weeklyRoutine[day].start}
                                    onChange={(e) => updateRoutine(day, 'start', e.target.value)}
                                    className="bg-slate-900 border border-slate-600 text-white text-[10px] rounded px-1 py-0.5 w-[50px] focus:border-purple-500 outline-none"
                                  />
                                  <span className="text-gray-500 text-[10px]">-</span>
                                  <input 
                                    type="time" 
                                    value={weeklyRoutine[day].end}
                                    onChange={(e) => updateRoutine(day, 'end', e.target.value)}
                                    className="bg-slate-900 border border-slate-600 text-white text-[10px] rounded px-1 py-0.5 w-[50px] focus:border-purple-500 outline-none"
                                  />
                               </div>
                             ) : (
                               <span className="text-[10px] text-gray-500 italic pr-2">Mola Günü</span>
                             )}
                          </div>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-700">
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="group relative w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-white shadow-xl shadow-purple-900/40 transform transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-50 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-700 ease-in-out -skew-x-12 -translate-x-full" />
                  <span className="relative flex items-center justify-center gap-2 text-sm">
                    {loading ? (
                      <>
                         <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                         Evren Oluşturuluyor...
                      </>
                    ) : (
                      <>
                        Macerayı Başlat <Zap size={16} className="fill-white" />
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* --- SAĞ TARAFTAKİ JOURNEY MAP --- */}
          <div className="lg:col-span-8">
            {loading ? (
              <div className="h-[600px] flex flex-col items-center justify-center text-center space-y-6">
                 <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-700/50"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Zap size={40} className="text-purple-400 animate-pulse" />
                    </div>
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold text-white mb-2 animate-pulse">Yol Haritası Çiziliyor...</h3>
                   <p className="text-gray-400">
                     {roadmapDuration} günlük program, haftalık {calculatedWeeklyHours} saat çalışma rutinine göre oluşturuluyor.
                   </p>
                 </div>
              </div>
            ) : generatedPlans.length > 0 ? (
              <div className="animate-fade-in-up space-y-10">
                
                {/* 1. ALTERNATİFLER */}
                <div className="flex justify-center gap-4 flex-wrap">
                  {generatedPlans.map((plan, index) => (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlanIndex(index)}
                      className={`flex flex-col items-center justify-center px-8 py-3 rounded-2xl transition-all duration-300 border-2 overflow-hidden group min-w-[160px] ${
                        selectedPlanIndex === index 
                          ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-600/40 scale-105' 
                          : 'bg-slate-800 border-slate-700 text-gray-400 hover:border-purple-500/50 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-lg font-bold">
                        {plan.name}
                        {selectedPlanIndex === index && <Star size={16} className="fill-white animate-spin-slow" />}
                      </span>
                      <span className={`mt-1 text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full ${
                          selectedPlanIndex === index ? 'bg-white/20 text-white' : 'bg-black/20 text-gray-400'
                      }`}>
                        AI Skoru: {plan.score}
                      </span>
                    </button>
                  ))}
                </div>

                {/* 2. JOURNEY MAP */}
                <div className="relative pl-4 md:pl-0 pb-32">
                  <div className="absolute left-8 md:left-[50%] top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-slate-800 rounded-full opacity-30"></div>

                  <div className="space-y-16">
                    {DAYS.slice(0, roadmapDuration > 7 ? 7 : roadmapDuration).map((day, dayIndex) => {
                       const lessons = activePlan.program[day] || [];
                       const isDayEmpty = lessons.length === 0;
                       const isLeft = dayIndex % 2 === 0;

                       // O günün başlangıç saatini al (Routine'den)
                       let currentLessonTime = weeklyRoutine[day]?.start || "09:00";

                       return (
                         <div key={day} className={`relative flex items-center md:justify-between ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} group`}>
                           
                           <div className="absolute left-8 md:left-[50%] -translate-x-1/2 w-14 h-14 rounded-full bg-slate-900 border-4 border-purple-500 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all duration-300 group-hover:scale-125 group-hover:border-pink-500 group-hover:shadow-[0_0_25px_rgba(236,72,153,0.6)]">
                              {isDayEmpty ? (
                                <Lock size={18} className="text-gray-500 transition-colors group-hover:text-gray-300" />
                              ) : (
                                <Star size={22} className="text-yellow-400 fill-yellow-400 transition-transform duration-300 group-hover:rotate-180" />
                              )}
                           </div>

                           <div className={`w-full md:w-[42%] ml-16 md:ml-0 ${!isLeft && 'md:text-right'}`}>
                             <div className={`bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-slate-700 shadow-xl relative overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:border-purple-500/50 group-hover:shadow-2xl group-hover:shadow-purple-900/20 ${isDayEmpty ? 'opacity-60 grayscale' : ''}`}>
                                
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-pink-500/20 group-hover:scale-150"></div>

                                <div className={`flex items-center gap-4 mb-4 ${!isLeft && 'md:flex-row-reverse'}`}>
                                  <h3 className="text-3xl font-black text-white tracking-tight">{day}</h3>
                                  {!isDayEmpty && (
                                    <span className="px-3 py-1 bg-slate-700 text-purple-300 text-xs font-bold rounded-lg border border-purple-500/20 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white group-hover:border-transparent">
                                      Level {dayIndex + 1}
                                    </span>
                                  )}
                                </div>

                                {isDayEmpty ? (
                                   <div className="text-gray-500 text-sm italic flex items-center gap-2 justify-start md:justify-end">
                                     <MapPin size={16} /> Dinlenme Bölgesi
                                   </div>
                                ) : (
                                  <div className="space-y-3">
                                    {lessons.map((lessonStr, idx) => {
                                      const [subject, topic] = lessonStr.split(' (');
                                      const cleanTopic = topic ? topic.replace(')', '') : '';
                                      
                                      // Saat Hesaplama (50dk ders + 10dk mola)
                                      const lessonStart = currentLessonTime;
                                      const lessonEnd = addMinutes(lessonStart, 50);
                                      // Bir sonraki dersin başlangıcı (Ders bitişi + 10dk)
                                      currentLessonTime = addMinutes(lessonEnd, 10); 

                                      return (
                                        <div key={idx} className={`bg-slate-900/60 p-3.5 rounded-2xl border border-slate-700/50 flex items-center gap-4 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:bg-slate-800 hover:border-purple-500/30 active:scale-95 group/item ${!isLeft && 'md:flex-row-reverse'}`}>
                                          <div className="flex flex-col items-center justify-center min-w-[50px] border-r border-slate-700/50 pr-3 mr-1">
                                            <span className="text-[10px] text-gray-400 font-mono">{lessonStart}</span>
                                            <span className="text-[10px] text-gray-500 font-mono">{lessonEnd}</span>
                                          </div>

                                          <div className={`flex-1 ${!isLeft ? 'md:text-right' : ''}`}>
                                            <div className="text-sm font-bold text-white group-hover/item:text-purple-200 transition-colors">{subject}</div>
                                            <div className="text-xs text-purple-300/80 group-hover/item:text-white/70 transition-colors">{cleanTopic}</div>
                                          </div>
                                          
                                          {/* Play Butonu Aksiyonu */}
                                          <div onClick={(e) => { e.stopPropagation(); handlePlayLesson(subject, topic); }}>
                                            <PlayCircle size={24} className="text-slate-600 transition-colors duration-300 group-hover/item:text-purple-400 group-hover/item:scale-110 hover:text-purple-300" />
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                             </div>
                           </div>
                         </div>
                       );
                    })}

                    <div className="flex flex-col items-center justify-center relative z-10 animate-fade-in-up delay-300">
                       <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.5)] animate-bounce hover:scale-110 transition-transform cursor-pointer">
                          <Trophy size={48} className="text-white drop-shadow-md" />
                       </div>
                       <h3 className="mt-6 text-2xl font-black text-white tracking-wide">MACERAYI TAMAMLA</h3>
                       <button 
                         onClick={handleSelectAndActivate}
                         className="mt-6 px-10 py-4 bg-white text-slate-900 font-black rounded-full hover:bg-purple-50 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] hover:-translate-y-1 flex items-center gap-3 text-lg"
                       >
                         Bu Rotayı Seç <Flame size={20} className="fill-orange-500 text-orange-500" />
                       </button>
                    </div>

                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[500px] flex flex-col items-center justify-center bg-slate-800/30 rounded-[3rem] border border-slate-700 border-dashed text-center p-8 transition-all hover:bg-slate-800/50">
                 <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-inner group">
                    <Target size={64} className="text-slate-600 group-hover:text-purple-500 transition-colors duration-500" />
                 </div>
                 <h2 className="text-3xl font-bold text-white mb-3">Maceraya Hazır Mısın?</h2>
                 <p className="text-gray-400 max-w-md text-lg">
                   Sol taraftan kazanmak istediğin yetenekleri seç, kısıtlamalarını ayarla ve <span className="text-purple-400 font-bold">"Macerayı Başlat"</span> butonuna bas.
                 </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RoadmapPage;