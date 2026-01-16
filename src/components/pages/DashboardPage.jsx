// src/components/pages/DashboardPage.jsx

import React from 'react';
import { 
  LayoutDashboard, 
  Brain, 
  User, 
  Settings, 
  BarChart, 
  CheckSquare,
  Map,
  CreditCard,
  AlertTriangle,
  ArrowRight,
  MessageSquare, 
  Bell, 
  Users, 
  BookOpen, 
  Shield, 
  UserCheck, 
  Database, 
  Files, 
  PlusCircle,
  Beaker
} from 'lucide-react';

// 🎯 SAYFA İMPORTLARI 🎯
import ManageUsersPage from '../admin/ManageUsersPage.jsx'; 
import DataEntryPage from '../admin/DataEntryPage.jsx'; 
import CoachPage from './CoachPage.jsx'; 
import RoadmapPage from './RoadmapPage.jsx'; 
import TasksPage from './TasksPage.jsx'; // 🆕 YENİ EKLENDİ
import SimulationEngine from '../admin/validation/SimulationEngine.jsx';

export default function DashboardPage({ navigateTo, currentPage, userData }) {
    // State ve yetkilendirme bilgileri prop'tan çekildi
    const userName = userData?.name || 'Kullanıcı';
    
    // Admin kontrolü: userData.plan 'Admin' ise veya isAdmin bayrağı true ise
    const isAdmin = userData?.plan === 'Admin' || userData?.isAdmin === true;
  
    // --- MENÜ YAPILANDIRMASI ---

    const defaultSidebarMenu = [
        { 
          title: 'ANA İŞLEMLER',
          items: [
            { name: 'Ana Panel', icon: LayoutDashboard, page: 'dashboard' },
            { name: 'Kişisel Asistan', icon: Brain, page: 'coach' }, 
            { name: 'Haritalarım', icon: Map, page: 'roadmaps' }, 
            { name: 'Görevlerim', icon: CheckSquare, page: 'tasks' },
          ]
        },
        {
          title: 'HESAP & İLETİŞİM',
          items: [
            { name: 'Profilim', icon: User, page: 'profile' },
            { name: 'Üyelik Planım', icon: CreditCard, page: 'billing' },
            { name: 'Mesajlarım', icon: MessageSquare, page: 'messages' }, 
            { name: 'Bildirimler', icon: Bell, page: 'notifications' }, 
          ]
        },
        {
          title: 'BİLGİ & AYARLAR',
          items: [
            { name: 'Kullanım Rehberi', icon: BookOpen, page: 'guide' }, 
            { name: 'Topluluk & Blog', icon: Users, page: 'community' }, 
            { name: 'Gizlilik & Kurallar', icon: Shield, page: 'rules' }, 
            { name: 'Ayarlar', icon: Settings, page: 'settings' },
          ]
        }
    ];

    // ADMIN paneli menüsü

const adminMenu = {
    title: 'ADMIN PANELİ',
    items: [
        { name: 'Metod Doğrulama', icon: Beaker, page: 'validation' }, // 🆕 YENİ EKLENDİ
        { name: 'Kaynak Verisi Girişi', icon: PlusCircle, page: 'dataEntry' },
        { name: 'Kullanıcı Yönetimi', icon: UserCheck, page: 'manageUsers' },
        { name: 'İçerik Yönetimi', icon: Files, page: 'manageContent' },
        { name: 'Sistem Kayıtları', icon: Database, page: 'adminPanel' },
    ]
};

    // Kullanıcının planına göre menüyü birleştir
    const sidebarMenu = isAdmin 
        ? [adminMenu, ...defaultSidebarMenu] 
        : defaultSidebarMenu;
  
    // --- İÇERİK RENDER MANTIĞI ---
    const renderActivePage = () => {
        // 1. Yetkisiz Erişim Kontrolü (Güvenlik)
        const adminPages = ['manageUsers', 'manageContent', 'adminPanel', 'dataEntry', 'validation'];
        
        if (adminPages.includes(currentPage) && !isAdmin) {
            return <PlaceholderContent title="Yetkisiz Erişim" isError={true} />;
        }
        
        // 2. Sayfa Seçimi
        switch (currentPage) {
            // Ana İşlevler
            case 'dashboard': return <AnaPanelContent userName={userName} />;
            case 'coach': return <CoachPage navigateTo={navigateTo} />; 
            
            // 📍 GÜNCELLENDİ: RoadmapPage'e navigateTo yeteneği verildi
            case 'roadmaps': return <RoadmapPage navigateTo={navigateTo} />; 
            
            // 📍 GÜNCELLENDİ: TasksPage artık gerçek bileşeni render ediyor
            case 'tasks': return <TasksPage />;

            // Admin Sayfaları
            case 'manageUsers': return <ManageUsersPage />; 
            case 'dataEntry': return <DataEntryPage />;
            case 'validation': return <SimulationEngine />;
            case 'manageContent': return <PlaceholderContent title="İçerik Yönetimi (Admin)" />;
            case 'adminPanel': return <PlaceholderContent title="Sistem Kayıtları (Admin)" />;

            // Diğer Sayfalar (Placeholder)
            case 'profile': return <PlaceholderContent title="Profilim (Kişisel Bilgiler)" />;
            case 'settings': return <PlaceholderContent title="Ayarlar" />;
            case 'billing': return <PlaceholderContent title="Üyelik Planım" />;
            case 'messages': return <PlaceholderContent title="Mesajlarım" />;
            case 'notifications': return <PlaceholderContent title="Bildirimler" />;
            case 'guide': return <PlaceholderContent title="Kullanım Rehberi" />;
            case 'community': return <PlaceholderContent title="Topluluk & Blog" />;
            case 'rules': return <PlaceholderContent title="Gizlilik & Kurallar" />;
            
            // Varsayılan
            default: return <AnaPanelContent userName={userName} />;
        }
    };

    return (
        <div className="flex w-full"> 
          
          {/* CUSTOM SCROLLBAR STİLİ */}
          <style>{`
            .custom-scrollbar::-webkit-scrollbar { width: 6px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
            .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
            .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #7c3aed; } 
          `}</style>

          {/* Sol Sidebar Menüsü (Fixed Layout) */}
          <aside 
            className="w-64 bg-white dark:bg-slate-800 shadow-md hidden md:flex flex-col flex-shrink-0 fixed bottom-0 z-30 border-r border-gray-200 dark:border-slate-700" 
            style={{ top: '4rem' }}
          >
            
            {/* Sidebar kaydırılabilir yapıda */}
            <nav className="flex-1 p-4 overflow-y-auto custom-scrollbar">
                {sidebarMenu.map(group => (
                    <div key={group.title} className="mb-6">
                        <h3 className="px-3 text-xs font-bold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-2">
                            {group.title}
                        </h3>
                        <div className="space-y-1">
                            {group.items.map(item => (
                                <button
                                    key={item.name}
                                    onClick={() => navigateTo(item.page)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                                        currentPage === item.page
                                            ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                                            : 'text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-slate-700/50 hover:text-purple-600 dark:hover:text-purple-400'
                                    }`}
                                >
                                    <item.icon size={20} className={`transition-colors ${
                                        currentPage === item.page ? 'text-white' : 'text-gray-400 group-hover:text-purple-500'
                                    }`} />
                                    <span className="font-medium text-sm">{item.name}</span>
                                    
                                    {/* Aktif İndikatörü */}
                                    {currentPage === item.page && (
                                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/50" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </nav>
          </aside>

          {/* Ana İçerik Alanı */}
          <main 
              className="flex-1 bg-gray-50 dark:bg-slate-900 md:ml-64 min-h-screen transition-colors duration-300"
          >
              <div className="p-6 md:p-8 lg:p-10 pb-20 mt-16"> {/* Header yüksekliği kadar margin */}
                  {renderActivePage()}
              </div>
          </main>
        </div>
    );
}

// --- ALT BİLEŞENLER ---

// Dashboard'un ana karşılama içeriği
const AnaPanelContent = ({ userName }) => (
    <div className="animate-fade-in-up">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
            <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg shadow-purple-500/30">
                    {userName.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-gray-50 dark:border-slate-900 rounded-full flex items-center justify-center">
                    <span className="sr-only">Online</span>
                </div>
            </div>
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    Merhaba, {userName} 👋
                </h1>
                <p className="text-lg text-gray-500 dark:text-gray-400">
                    Bugün kariyer hedeflerin için harika bir gün. Nereden başlamak istersin?
                </p>
            </div>
        </div>

        {/* Rehber Banner */}
        <div className="relative p-6 bg-gradient-to-r from-purple-900/10 to-indigo-900/10 border border-purple-200 dark:border-purple-500/20 rounded-2xl mb-10 overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Map size={150} className="text-purple-600" />
            </div>
            <div className="relative z-10 flex items-start gap-5">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-purple-600 text-white rounded-xl shadow-lg shadow-purple-600/20">
                    <Brain size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        Yapay Zeka Destekli Yol Haritan Hazır mı?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-5 max-w-2xl">
                        YKS hedeflerine ulaşmak için sana özel, genetik algoritmalarla hesaplanmış çalışma programını hemen oluşturabilirsin.
                    </p>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                        Hemen Oluştur <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>

        {/* İstatistik Kartları Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
                title="Bekleyen Görevler" 
                value="3" 
                desc="Tamamlanmamış hedefler" 
                icon={CheckSquare} 
                color="text-orange-500" 
            />
            <StatCard 
                title="Aktif Yol Haritası" 
                value="YKS 2025" 
                desc="Sayısal Planı" 
                icon={Map} 
                color="text-purple-500" 
            />
            <StatCard 
                title="Genel İlerleme" 
                value="%25" 
                desc="Hedefe kalan yol" 
                icon={BarChart} 
                color="text-green-500" 
            />
        </div>
    </div>
);

// İstatistik Kartı Bileşeni
const StatCard = ({ title, value, desc, icon: Icon, color }) => (
    <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wide">
                {title}
            </h4>
            <div className={`p-2 rounded-lg bg-gray-50 dark:bg-slate-700/50 ${color}`}>
                <Icon size={20} />
            </div>
        </div>
        <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">{value}</span>
        </div>
        <p className="text-sm text-gray-400 mt-2">
            {desc}
        </p>
    </div>
);

// Diğer sayfalar için yer tutucu
const PlaceholderContent = ({ title, isError = false }) => {
    return (
        <div className={`flex flex-col items-center justify-center min-h-[400px] p-8 rounded-2xl border-2 border-dashed ${
            isError 
                ? "bg-red-50/50 border-red-200 dark:bg-red-900/10 dark:border-red-800" 
                : "bg-gray-50 border-gray-200 dark:bg-slate-800/50 dark:border-slate-700"
        }`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                isError ? "bg-red-100 text-red-500" : "bg-gray-200 text-gray-400 dark:bg-slate-700"
            }`}>
                {isError ? <AlertTriangle size={32} /> : <Settings size={32} />}
            </div>
            
            <h2 className={`text-2xl font-bold mb-2 ${isError ? "text-red-600 dark:text-red-400" : "text-slate-900 dark:text-white"}`}>
                {title}
            </h2>
            
            <p className={`text-center max-w-md ${isError ? "text-red-600/80 dark:text-red-300" : "text-gray-500 dark:text-gray-400"}`}>
                {isError 
                    ? "Bu sayfaya erişim yetkiniz bulunmamaktadır. Lütfen sistem yöneticinizle iletişime geçin."
                    : "Bu modül şu anda geliştirme aşamasındadır. Çok yakında hizmetinizde olacak."
                }
            </p>
        </div>
    );
};