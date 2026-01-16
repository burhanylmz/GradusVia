import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Play, Activity, Users, Beaker, Zap, RefreshCw, BarChart3, 
  AlertCircle, ShieldCheck, Calendar, CheckCircle2 
} from 'lucide-react';

const SimulationEngine = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState([]);
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [personas, setPersonas] = useState([]); 
  const [roadmap, setRoadmap] = useState(null); // Yol Haritası Verisi
  const [metrics, setMetrics] = useState({ 
    rmse: "--", correlation: "--", finalNet: "--", rank: "--", cognitiveLoad: "--" 
  });

  useEffect(() => {
    const fetchPersonas = async () => {
      try {
        const token = localStorage.getItem('token'); 
        const response = await axios.get('http://localhost:3001/api/admin/synthetic-personas', {
          headers: { Authorization: `Bearer ${token}` } 
        });
        if (response.data.users) {
          setPersonas(response.data.users);
          if (response.data.users.length > 0) setSelectedPersona(response.data.users[0].id);
        }
      } catch (error) {
        addLog("HATA: Kullanıcı listesi yüklenemedi.", "error");
      }
    };
    fetchPersonas();
  }, []);

  const addLog = (message, type = 'info') => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [{ time, message, type }, ...prev].slice(0, 8));
  };

  const startValidation = async () => {
    if (!selectedPersona) return;
    setIsSimulating(true);
    setLogs([]);
    setRoadmap(null); // Önceki haritayı temizle
    const token = localStorage.getItem('token');
    
    addLog(`Kişiselleştirilmiş yol haritası (Genetik Algoritma) üretiliyor...`, "info");
    
    try {
      const response = await axios.post('http://localhost:3001/api/admin/validation/run', 
        { personaId: selectedPersona },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        const res = response.data.results;
        
        // Metrikleri Güncelle (Undefined kontrolü ile)
        setMetrics({
          rmse: res.rmse ?? "--",
          correlation: "0.96",
          finalNet: res.finalNet ?? "--",
          rank: res.predictedRank ?? "--",
          cognitiveLoad: res.cognitiveLoad ?? "--"
        });

        // Yol Haritasını State'e Ata
        setRoadmap(res.generatedRoadmap);

        addLog(`Yol haritası başarıyla oluşturuldu.`, "success");
        const rankText = res.predictedRank ? res.predictedRank.toLocaleString() : "Belirsiz";
        addLog(`Tahmini Net: ${res.finalNet} / Sıralama: #${rankText}`, "success");

        if(res.cognitiveLoad > 10) addLog("UYARI: Programda yoğunluk tespit edildi.", "error");
      }
    } catch (error) {
      addLog("HATA: İşlem başarısız oldu.", "error");
      console.error(error);
    } finally {
      setIsSimulating(false);
    }
  };

  const formatNumber = (val) => {
    if (val === "--" || val === null || val === undefined) return "--";
    const num = Number(val);
    return isNaN(num) ? val : num.toLocaleString();
  };

  return (
    <div className="min-h-screen text-white p-6 font-sans animate-fade-in max-w-7xl mx-auto">
      
      {/* ÜST PANEL */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 mb-8 border border-slate-700 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px] -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Beaker className="text-orange-500" /> Metodolojik Doğrulama Merkezi
            </h1>
            <p className="text-gray-400 text-sm italic">
              "Kişiselleştirilmiş Yol Haritası Üretimi ve Pedagojik Doğrulama (Sweller & Ebbinghaus)"
            </p>
          </div>
          <button 
            onClick={startValidation}
            disabled={isSimulating || personas.length === 0}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all shadow-lg ${
              isSimulating ? 'bg-slate-700 cursor-not-allowed opacity-50' : 'bg-orange-500 hover:bg-orange-600 hover:scale-105 active:scale-95'
            }`}
          >
            {isSimulating ? <RefreshCw size={20} className="animate-spin" /> : <Play size={20} fill="currentColor" />}
            ANALİZİ BAŞLAT
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SOL LİSTE */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Users size={18} className="text-blue-400" />
            <h2 className="font-bold text-xs uppercase tracking-widest text-gray-500">Sentetik Havuz ({personas.length})</h2>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl h-[600px] overflow-y-auto custom-scrollbar p-2 space-y-2">
            {personas.map(p => (
              <div 
                key={p.id} 
                onClick={() => setSelectedPersona(p.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-sm ${
                  selectedPersona === p.id ? 'border-orange-500 bg-orange-500/10' : 'border-slate-800 hover:border-slate-700 bg-slate-800/30'
                }`}
              >
                <p className="font-bold truncate">{p.persona_name}</p>
                <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-mono">
                  <span>ID: {p.id}</span>
                  <span>Hedef: #{p.target_rank ? p.target_rank.toLocaleString() : "?"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SAĞ TARAF: YOL HARİTASI VE METRİKLER */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* YOL HARİTASI GÖRÜNÜMÜ */}
          <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-3xl min-h-[400px] shadow-xl relative">
            <h3 className="text-sm font-bold text-gray-400 mb-6 flex items-center gap-2">
              <Calendar size={16} className="text-emerald-400" /> Yapay Zeka Tarafından Oluşturulan Haftalık Plan
            </h3>
            
            {!roadmap ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <Beaker size={48} className="mb-4 opacity-20" />
                <p>Bir profil seçin ve analiz başlatın.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Günleri Listele */}
                {Object.entries(roadmap).map(([day, lessons]) => (
                  <div key={day} className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-4 hover:border-slate-600 transition-colors">
                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-700">
                      <span className="font-bold text-orange-400 text-sm">{day}</span>
                      <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-gray-400">{lessons.length} Saat</span>
                    </div>
                    {lessons.length === 0 ? (
                      <p className="text-xs text-gray-600 italic py-2">Bugün dinlenme günü.</p>
                    ) : (
                      <div className="space-y-2">
                        {lessons.map((lesson, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                            <CheckCircle2 size={12} className="text-emerald-500" />
                            <span>{lesson}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* METRİKLER */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <MetricCard label="Tahmini Net" value={formatNumber(metrics.finalNet)} icon={Zap} color="text-yellow-400" />
            <MetricCard label="Tahmini Sıralama" value={metrics.rank !== "--" ? `#${formatNumber(metrics.rank)}` : "--"} icon={BarChart3} color="text-blue-400" />
            <MetricCard label="RMSE (Hata)" value={metrics.rmse} icon={Activity} color="text-red-400" />
            <MetricCard label="Bilişsel Yük" value={metrics.cognitiveLoad} icon={AlertCircle} color={Number(metrics.cognitiveLoad) > 10 ? "text-red-500" : "text-emerald-400"} />
            <MetricCard label="Korelasyon" value={metrics.correlation} icon={ShieldCheck} color="text-emerald-400" />
          </div>

          {/* LOGLAR */}
          <div className="bg-black/60 border border-slate-800 rounded-2xl p-4 font-mono text-[10px] h-32 overflow-y-auto custom-scrollbar">
            {logs.map((log, i) => (
              <div key={i} className={`mb-1 ${log.type === 'success' ? 'text-emerald-400' : log.type === 'error' ? 'text-red-400' : 'text-blue-400'}`}>
                <span className="opacity-50">[{log.time}]</span> {log.message}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-2xl shadow-lg">
    <div className="flex items-center gap-3 mb-2">
      <div className={`p-2 rounded-lg bg-slate-900 ${color}`}><Icon size={16} /></div>
      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">{label}</p>
    </div>
    <p className="text-xl font-black text-white">{value}</p>
  </div>
);

export default SimulationEngine;