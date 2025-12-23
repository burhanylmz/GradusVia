import React, { useState, useEffect, useRef } from 'react';
// 👇 'Target' ve 'Clock' ikonlarını buraya ekledim
import { 
  CheckCircle, Circle, Trophy, Flame, Calendar, BookOpen, 
  Filter, Zap, ArrowUp, Brain, Calculator, Atom, Dna, 
  Globe, Hourglass, Star, MoreHorizontal, RefreshCw, Trash2,
  Target, Clock 
} from 'lucide-react';

// --- YARDIMCI: DERS İKON VE RENKLERİ ---
const GET_SUBJECT_STYLE = (subject) => {
  const styles = {
    "Matematik": { color: "text-blue-400", border: "border-l-blue-500", bg: "bg-blue-500/10", icon: Calculator },
    "Fizik": { color: "text-violet-400", border: "border-l-violet-500", bg: "bg-violet-500/10", icon: Atom },
    "Kimya": { color: "text-emerald-400", border: "border-l-emerald-500", bg: "bg-emerald-500/10", icon: Zap },
    "Biyoloji": { color: "text-green-400", border: "border-l-green-500", bg: "bg-green-500/10", icon: Dna },
    "Tarih": { color: "text-amber-400", border: "border-l-amber-500", bg: "bg-amber-500/10", icon: Hourglass },
    "Coğrafya": { color: "text-orange-400", border: "border-l-orange-500", bg: "bg-orange-500/10", icon: Globe },
    "Türkçe": { color: "text-red-400", border: "border-l-red-500", bg: "bg-red-500/10", icon: BookOpen },
  };
  return styles[subject] || { color: "text-gray-400", border: "border-l-gray-500", bg: "bg-slate-800", icon: Brain };
};

// --- YARDIMCI: KONFETİ EFEKTİ (Native Canvas) ---
const fireConfetti = () => {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const colors = ['#a855f7', '#ec4899', '#3b82f6', '#eab308', '#22c55e'];

  for (let i = 0; i < 100; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 100
    });
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeParticles = 0;
    particles.forEach((p) => {
      if (p.life > 0) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.5; // Gravity
        p.life -= 2;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        activeParticles++;
      }
    });
    if (activeParticles > 0) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  animate();
};

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); 
  const [userXP, setUserXP] = useState(0);
  const [streak, setStreak] = useState(3); // Demo Streak
  const [xpPopups, setXpPopups] = useState([]); // Yüzen XP yazıları için

  // Sayfa Yüklenirken Verileri Çek (GÜVENLİ VERSİYON)
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('active_quest_log');
      const savedXP = localStorage.getItem('user_xp');
      
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
      if (savedXP) {
        setUserXP(parseInt(savedXP));
      }
    } catch (error) {
      console.error("Veri okuma hatası:", error);
      // Hata varsa temizle ki döngüye girmesin
      localStorage.removeItem('active_quest_log');
      setTasks([]);
    }
  }, []);

  // XP Popup Ekleme Fonksiyonu
  const triggerXpPopup = (x, y, amount) => {
    const id = Date.now();
    setXpPopups(prev => [...prev, { id, x, y, amount }]);
    
    // 1 saniye sonra dom'dan sil
    setTimeout(() => {
      setXpPopups(prev => prev.filter(p => p.id !== id));
    }, 1000);
  };

  // Görev Tamamlama
  const toggleTask = (taskId, event) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const isNowCompleted = !task.isCompleted;
        
        // Puan Güncelleme & Animasyonlar
        if (isNowCompleted) {
          const xpGain = task.xp || 50;
          updateXP(xpGain);
          fireConfetti(); // Konfeti Patlat
          // Mouse koordinatlarında XP yazısı çıkar
          if(event) triggerXpPopup(event.clientX, event.clientY, xpGain);
        } else {
          updateXP(-(task.xp || 50));
        }
        
        return { ...task, isCompleted: isNowCompleted };
      }
      return task;
    });
    
    setTasks(updatedTasks);
    localStorage.setItem('active_quest_log', JSON.stringify(updatedTasks));
  };

  const updateXP = (amount) => {
    const newXP = userXP + amount;
    setUserXP(newXP);
    localStorage.setItem('user_xp', newXP.toString());
  };

  // Hızlı Aksiyon (Silme vb.)
  const deleteTask = (taskId) => {
    if(window.confirm("Bu görevi silmek istediğine emin misin?")) {
      const newTasks = tasks.filter(t => t.id !== taskId);
      setTasks(newTasks);
      localStorage.setItem('active_quest_log', JSON.stringify(newTasks));
    }
  };

  // Filtreleme ve Gruplama
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.isCompleted;
    if (filter === 'completed') return task.isCompleted;
    return true;
  });

  // Bugün ve Gelecek Ayrımı (Basit mantık: ilk 3 görev bugün, diğerleri gelecek)
  const todaysTasks = filteredTasks.filter((_, idx) => idx < 4); 
  const upcomingTasks = filteredTasks.filter((_, idx) => idx >= 4);

  // İstatistikler
  const completedCount = tasks.filter(t => t.isCompleted).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen text-white p-4 font-sans animate-fade-in relative selection:bg-purple-500 selection:text-white">
      
      {/* --- CONFETTI CANVAS (Overlay) --- */}
      <canvas id="confetti-canvas" className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"></canvas>

      {/* --- FLOATING XP POPUPS --- */}
      {xpPopups.map(popup => (
        <div 
          key={popup.id}
          className="fixed pointer-events-none z-50 text-2xl font-black text-yellow-400 drop-shadow-lg animate-float-up"
          style={{ left: popup.x, top: popup.y }}
        >
          +{popup.amount} XP
        </div>
      ))}

      {/* --- CSS ANIMATIONS --- */}
      <style>{`
        @keyframes float-up {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-50px) scale(1.5); }
        }
        .animate-float-up { animation: float-up 0.8s ease-out forwards; }
        .stagger-item { opacity: 0; animation: fadeIn 0.5s ease-out forwards; }
        @keyframes fadeIn { to { opacity: 1; transform: translateY(0); } from { opacity: 0; transform: translateY(10px); } }
      `}</style>

      {/* --- ÜST PANEL: GAMIFICATION HEADER --- */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-6 mb-8 border border-slate-700 shadow-2xl relative overflow-hidden group">
        {/* Arka Plan Efektleri */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] -mr-16 -mt-16 transition-all duration-700 group-hover:bg-purple-500/30"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-600/10 rounded-full blur-[60px] -ml-10 -mb-10"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-tight text-white">
              Görev Günlüğü <span className="text-2xl">📜</span>
            </h1>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <Zap size={14} className="text-yellow-400" />
              Bugün için <span className="text-white font-bold">{todaysTasks.length} aktif görev</span> seni bekliyor.
            </p>
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto">
            {/* Streak Badge */}
            <div className="flex flex-col items-center bg-slate-800/50 p-3 rounded-2xl border border-slate-700 backdrop-blur-sm">
              <div className="flex items-center gap-1">
                <Flame size={20} className="text-orange-500 fill-orange-500 animate-pulse" />
                <span className="text-xl font-bold text-white">{streak}</span>
              </div>
              <span className="text-[10px] uppercase font-bold text-gray-500">Gün Seri</span>
            </div>

            {/* XP Göstergesi */}
            <div className="flex-1 lg:flex-none flex flex-col items-end bg-slate-800/50 p-3 px-5 rounded-2xl border border-slate-700 backdrop-blur-sm min-w-[140px]">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Toplam Puan</span>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  {userXP}
                </span>
                <Trophy size={20} className="text-yellow-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar with Wave Effect */}
        <div className="mt-6 relative pt-4">
          <div className="flex justify-between text-xs mb-2 font-bold text-gray-400">
            <span>Haftalık İlerleme</span>
            <span className="text-purple-400">{progress}% Tamamlandı</span>
          </div>
          <div className="h-3 w-full bg-slate-700/50 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 transition-all duration-1000 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer Effect */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* --- FİLTRE VE İÇERİK --- */}
      <div className="max-w-6xl mx-auto">
        
        {/* Filtre Butonları */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { id: 'all', label: 'Tüm Görevler', icon: BookOpen },
            { id: 'active', label: 'Devam Eden', icon: Target },
            { id: 'completed', label: 'Tamamlanan', icon: CheckCircle }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 transform active:scale-95 whitespace-nowrap border ${
                filter === item.id 
                  ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/25' 
                  : 'bg-slate-800 border-slate-700 text-gray-400 hover:bg-slate-750 hover:text-white'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </div>

        {/* --- GÖREV LİSTESİ --- */}
        {tasks.length === 0 ? (
          // EMPTY STATE (Geliştirilmiş)
          <div className="flex flex-col items-center justify-center py-20 bg-slate-800/30 rounded-[2rem] border-2 border-slate-700 border-dashed text-center animate-fade-in">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-inner group">
              <BookOpen size={48} className="text-slate-600 group-hover:text-purple-500 transition-colors duration-500 group-hover:scale-110" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Henüz Bir Maceran Yok</h3>
            <p className="text-gray-400 max-w-md mb-8">
              Yolculuğa başlamak için önce bir rota belirlemelisin. Hazır olduğunda butona bas.
            </p>
            
            {/* 3 Adım Kılavuzu */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left w-full max-w-2xl px-4">
                <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                    <span className="text-purple-400 font-bold text-lg block mb-1">01</span>
                    <span className="text-sm text-gray-300">Haritalarım sayfasına git</span>
                </div>
                <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                    <span className="text-purple-400 font-bold text-lg block mb-1">02</span>
                    <span className="text-sm text-gray-300">Hedeflerini ve süreni seç</span>
                </div>
                <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                    <span className="text-purple-400 font-bold text-lg block mb-1">03</span>
                    <span className="text-sm text-gray-300">Rotayı onayla ve başla!</span>
                </div>
            </div>

            {/* Bu butonun çalışması için bir yönlendirme prop'u gerekir, şimdilik görsel */}
            <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-full hover:bg-gray-200 transition shadow-lg hover:scale-105 active:scale-95">
                Haritalarım'a Git
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* --- SOL KOLON: BUGÜNÜN GÖREVLERİ (TODAY'S QUEST) --- */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <Flame size={18} className="text-orange-500" />
                </div>
                <h2 className="text-xl font-bold text-white">Bugünün Macerası</h2>
              </div>

              <div className="space-y-3">
                {todaysTasks.length > 0 ? todaysTasks.map((task, index) => (
                  <TaskCard 
                    key={task.id} 
                    task={task} 
                    index={index} 
                    onToggle={toggleTask} 
                    onDelete={deleteTask}
                  />
                )) : (
                  <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 text-center text-gray-500 italic">
                    Bugün için planlanan tüm görevler tamamlandı! 🎉
                  </div>
                )}
              </div>

              {/* --- ALT BÖLÜM: GELECEK GÖREVLER --- */}
              {upcomingTasks.length > 0 && (
                <div className="pt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                        <Calendar size={18} className="text-blue-500" />
                    </div>
                    <h2 className="text-xl font-bold text-white">Gelecek Görevler</h2>
                  </div>
                  <div className="space-y-3 opacity-80 hover:opacity-100 transition-opacity">
                    {upcomingTasks.map((task, index) => (
                      <TaskCard 
                        key={task.id} 
                        task={task} 
                        index={index + 4} 
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                        isCompact
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* --- SAĞ KOLON: MİNİ LEADERBOARD & BİLGİ --- */}
            <div className="space-y-6">
                
                {/* AI Önerisi */}
                <div className="p-5 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl border border-indigo-500/30 shadow-lg">
                    <div className="flex items-start gap-3">
                        <div className="bg-indigo-500 rounded-lg p-2 mt-1">
                            <Brain size={20} className="text-white" />
                        </div>
                        <div>
                            <h4 className="font-bold text-white text-sm mb-1">Koçun Tavsiyesi</h4>
                            <p className="text-xs text-indigo-200 leading-relaxed">
                                Matematik görevlerinde serin bozulmak üzere! Bugün bir Fonksiyonlar testi çözerek +100 bonus XP kazanabilirsin.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Başarımlar (Rozetler) */}
                <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-5">
                    <h4 className="font-bold text-white text-sm mb-4 flex items-center justify-between">
                        Son Rozetler
                        <span className="text-xs text-purple-400 cursor-pointer hover:underline">Tümünü Gör</span>
                    </h4>
                    <div className="flex gap-3">
                        <div className="w-12 h-12 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-2xl grayscale hover:grayscale-0 transition-all cursor-help" title="İlk Adım">🚀</div>
                        <div className="w-12 h-12 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-2xl" title="Matematik Kurdu">📐</div>
                        <div className="w-12 h-12 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-2xl opacity-30" title="Kilitli: 7 Gün Seri">🔥</div>
                    </div>
                </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
};

// --- ALT BİLEŞEN: GÖREV KARTI ---
const TaskCard = ({ task, index, onToggle, onDelete, isCompact = false }) => {
  const style = GET_SUBJECT_STYLE(task.subject);
  const Icon = style.icon;

  return (
    <div 
      className={`group relative flex items-center gap-4 bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:border-purple-500/30 stagger-item ${style.border} border-l-4 overflow-hidden`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
        {/* Arka Plan Glow Efekti (Hover) */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${style.bg} blur-xl`}></div>

        {/* Checkbox (Haptic Feel with Animation) */}
        <button 
            onClick={(e) => onToggle(task.id, e)}
            className={`relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 active:scale-90 ${
            task.isCompleted 
                ? 'bg-green-500 border-green-500 rotate-0 shadow-[0_0_15px_rgba(34,197,94,0.6)]' 
                : 'border-slate-500 hover:border-purple-400 hover:bg-slate-700'
            }`}
        >
            {task.isCompleted ? <CheckCircle size={18} className="text-white" /> : <Circle size={18} className="text-transparent" />}
        </button>

        {/* İçerik */}
        <div className="flex-1 relative z-10 min-w-0">
            <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider bg-slate-900/50 ${style.color} flex items-center gap-1`}>
                    <Icon size={10} />
                    {task.subject}
                </span>
                {/* Zorluk Yıldızları */}
                <div className="flex text-yellow-500/50">
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} />
                </div>
            </div>
            
            <h3 className={`font-bold truncate transition-all ${
            task.isCompleted ? 'text-gray-500 line-through decoration-2 decoration-gray-600' : 'text-white text-lg'
            }`}>
            {task.topic}
            </h3>

            {!isCompact && (
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={12}/> ~40 dk</span>
                    <span className="flex items-center gap-1 text-orange-400 font-bold"><Zap size={12}/> +{task.xp} XP</span>
                </div>
            )}
        </div>

        {/* Actions Menu (Hover'da görünür) */}
        <div className="relative z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0">
            <button className="p-2 bg-slate-700/50 hover:bg-purple-600 rounded-lg text-gray-400 hover:text-white transition-colors" title="Tekrarla">
                <RefreshCw size={16} />
            </button>
            <button 
                onClick={() => onDelete(task.id)}
                className="p-2 bg-slate-700/50 hover:bg-red-500 rounded-lg text-gray-400 hover:text-white transition-colors" 
                title="Sil"
            >
                <Trash2 size={16} />
            </button>
        </div>
    </div>
  );
};

export default TasksPage;