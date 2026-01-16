import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUp } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2'; 

// 🎯 Auth Provider ve Hook
import { AuthProvider, default as useAuth } from './components/auth/useAuth'; 

// 🎯 Sayfa ve Bileşen Importları
import Header from './components/core/Header.jsx';
import Footer from './components/core/Footer.jsx';
import Hero from './components/landing/Hero.jsx';
import Features from './components/landing/Features.jsx';
import FAQ from './components/landing/FAQ.jsx';
import Testimonials from './components/landing/Testimonials.jsx';
import Pricing from './components/landing/Pricing.jsx';
import LoginPage from './components/auth/LoginPage.jsx';
import RegisterPage from './components/auth/RegisterPage.jsx';
import DashboardPage from './components/pages/DashboardPage.jsx'; 

// Dashboard içindeki sayfaların listesi (Routing için)
const dashboardPages = [
    'dashboard', 
    'coach', 
    'profile', 
    'settings', 
    'roadmaps', // 📍 Yol Haritası Rotası Burada Tanımlı
    'tasks', 
    'billing',
    'messages', 
    'notifications', 
    'guide', 
    'community', 
    'rules',
    // ADMIN SAYFALARI
    'adminPanel', 
    'manageUsers', 
    'manageContent',
    'dataEntry' ,
    'validation' // 🆕 Yeni Admin Sayfası
];

// --- Yardımcı Fonksiyon: Başlangıç Sayfası Belirleme ---
const getInitialPage = () => {
    const storedPage = sessionStorage.getItem('currentPage');
    const token = localStorage.getItem('token') || sessionStorage.getItem('token'); 
    
    // Giriş yapılmadıysa
    if (!token) {
        if (storedPage === 'login' || storedPage === 'register') {
            return storedPage;
        }
        sessionStorage.setItem('currentPage', 'home');
        return 'home';
    }

    // Giriş yapılmışsa
    if (!storedPage || storedPage === 'home' || storedPage === 'login' || storedPage === 'register') {
        sessionStorage.setItem('currentPage', 'dashboard');
        return 'dashboard';
    }

    return storedPage;
};

// --- ANA BİLEŞEN: AppContent ---
function AppContent() {
    const { auth, isAuthenticated, isAdmin, logout } = useAuth();
    
    const userData = { 
        name: auth?.userName || '', 
        soyad: auth?.userSoyad || '', 
        plan: auth?.subscriptionPlan || 'Free',
        isAdmin: isAdmin
    };

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    const [currentPage, setCurrentPage] = useState(getInitialPage()); 
    const [activeSection, setActiveSection] = useState('home');
    const [showScrollTop, setShowScrollTop] = useState(false);

    // --- YÖNLENDİRME FONKSİYONU ---
    const navigateTo = useCallback((page) => {
        if (page === 'logout') {
            logout(); 
            setCurrentPage('login'); 
            setActiveSection('home');
            window.scrollTo({ top: 0, behavior: 'auto' });
        
        } else if (page.startsWith('#')) {
            // Anchor Link Yönetimi
            setCurrentPage('home'); 
            setTimeout(() => {
                const sectionId = page.substring(1);
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                    setActiveSection(sectionId);
                }
            }, 100); 
        } else {
            // Normal Sayfa Geçişi
            if (isAuthenticated && (page === 'login' || page === 'register')) {
                setCurrentPage('dashboard');
            } else {
                setCurrentPage(page);
            }
            
            if (page === 'home') setActiveSection('home');
            window.scrollTo({ top: 0, behavior: 'auto' });
        }
    }, [isAuthenticated, logout]);

    // --- EFEKTLER ---

    // Axios Interceptor (401/403 Hata Yönetimi)
    useEffect(() => {
        const interceptor = axios.interceptors.response.use(
            response => response,
            async (error) => {
                const status = error.response ? error.response.status : null;
                
                if ((status === 401 || status === 403) && isAuthenticated) {
                    Swal.fire({
                        title: 'Oturum Süresi Doldu',
                        text: 'Güvenliğiniz için oturumunuzun süresi dolmuştur. Lütfen tekrar giriş yapın.',
                        icon: 'warning',
                        confirmButtonText: 'Tamam',
                        customClass: {
                            container: theme === 'dark' ? 'dark-theme' : '',
                            popup: theme === 'dark' ? 'dark-popup' : ''
                        }
                    }).then(() => {
                        navigateTo('logout'); 
                    });
                    return Promise.reject(error);
                }
                return Promise.reject(error);
            }
        );
        return () => axios.interceptors.response.eject(interceptor);
    }, [isAuthenticated, navigateTo, theme]);

    // Tema Yönetimi
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    // Scroll Yönetimi
    useEffect(() => {
        const checkScrollTop = () => {
            setShowScrollTop(window.scrollY > 300);
        };
        window.addEventListener('scroll', checkScrollTop);
        return () => window.removeEventListener('scroll', checkScrollTop);
    }, []);

    // Sayfa Yenileme Kaydı
    useEffect(() => {
        if (!currentPage.startsWith('#')) {
            sessionStorage.setItem('currentPage', currentPage);
        }
    }, [currentPage]);

    const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('home');
    };

    const showFooter = currentPage === 'home' || currentPage === 'login' || currentPage === 'register';

    return (
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gray-50'}`}>
            
            {/* SweetAlert Custom Styles */}
            <style>{`
                .dark-theme .swal2-popup { background-color: #1e293b !important; color: #fff !important; }
                .dark-theme .swal2-title { color: #fff !important; }
                .dark-theme .swal2-content { color: #94a3b8 !important; }
                .dark-theme .swal2-actions button { background-color: #6d28d9 !important; border-color: #6d28d9 !important; color: #fff !important; }
            `}</style>

            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-5 right-5 z-50 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg transition-opacity duration-300 animate-bounce"
                >
                    <ArrowUp size={20} />
                </button>
            )}

            <Header
                navigateTo={navigateTo}
                isLoggedIn={isAuthenticated}
                userData={userData} 
                activeSection={activeSection}
                theme={theme}
                toggleTheme={toggleTheme}
            />

            <main className={dashboardPages.includes(currentPage) && isAuthenticated ? "pt-16" : ""}>
                {/* Home */}
                {currentPage === 'home' && (
                    <>
                        <Hero navigateTo={navigateTo} />
                        <Features />
                        <FAQ /> 
                        <Testimonials /> 
                        <Pricing navigateTo={navigateTo} />
                    </>
                )}

                {/* Auth Pages */}
                {currentPage === 'login' && !isAuthenticated && <LoginPage navigateTo={navigateTo} />}
                {currentPage === 'register' && !isAuthenticated && <RegisterPage navigateTo={navigateTo} />}
                
                {/* Giriş yapmış kullanıcı Login/Register'a giderse Dashboard'a yönlendir */}
                {(currentPage === 'login' || currentPage === 'register') && isAuthenticated && (
                    <DashboardPage navigateTo={navigateTo} currentPage={'dashboard'} userData={userData} />
                )}
                
                {/* Dashboard Pages */}
                {dashboardPages.includes(currentPage) && isAuthenticated && (
                    <DashboardPage 
                        navigateTo={navigateTo} 
                        currentPage={currentPage} 
                        userData={userData} 
                    />
                )}
                
                {/* Korumalı Sayfa Erişimi Engeli */}
                {dashboardPages.includes(currentPage) && !isAuthenticated && <LoginPage navigateTo={navigateTo} />}
            </main>

            {showFooter && <Footer navigateTo={navigateTo} />}
        </div>
    );
}

// 🎯 App Bileşeni Export
export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}