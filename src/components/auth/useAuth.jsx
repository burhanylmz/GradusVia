// src/components/auth/useAuth.jsx

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// 1. Context Oluşturma
const AuthContext = createContext(null);

// JWT Token'dan kullanıcı bilgilerini çözümleyen yardımcı fonksiyon (Basitleştirilmiş)
// NOT: Bu fonksiyon, token'ı decode etmez. Sadece storage'dan okunan veriyi birleştirir.
const getStoredAuth = () => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (!token) return null;

    const userName = localStorage.getItem('userName') || sessionStorage.getItem('userName');
    const userSoyad = localStorage.getItem('userSoyad') || sessionStorage.getItem('userSoyad');
    const subscriptionPlan = localStorage.getItem('subscriptionPlan') || sessionStorage.getItem('subscriptionPlan');

    return {
        token,
        userName,
        userSoyad,
        subscriptionPlan,
        // AdminResourceManagement'ın ihtiyaç duyduğu auth objesi formatı
        isAuthenticated: !!token, 
        isAdmin: subscriptionPlan === 'Admin' 
    };
};

// 2. Auth Provider Bileşeni
export const AuthProvider = ({ children }) => {
    // Auth state'i, tüm bileşenlerin erişebileceği merkezi yetkilendirme durumudur.
    const [auth, setAuth] = useState(getStoredAuth());

    // Oturumu kapatma fonksiyonu (AdminResourceManagement'ın ihtiyaç duyduğu logout())
    const logout = useCallback(() => {
        // Tüm auth verilerini storage'dan sil
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        localStorage.removeItem('userSoyad');
        localStorage.removeItem('subscriptionPlan');
        
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('userName');
        sessionStorage.removeItem('userSoyad');
        sessionStorage.removeItem('subscriptionPlan');
        
        // State'i sıfırla
        setAuth(null);
        
        // Opsiyonel: Kullanıcıyı login sayfasına yönlendir
        // window.location.href = '/login'; 
        
    }, []);

    // Giriş başarılı olduğunda bu fonksiyon çağrılır (LoginPage'den)
    const setAuthData = useCallback(({ token, userName, userSoyad, subscriptionPlan, rememberMe, email }) => {
        
        const storage = rememberMe ? localStorage : sessionStorage;
        
        // LoginPage'deki Admin kontrol mantığını buraya taşıyoruz
        const isUserAdmin = email === 'ardauzunchannel@gmail.com'; 
        const finalPlan = isUserAdmin ? 'Admin' : (subscriptionPlan || 'Free');

        storage.setItem('token', token);
        storage.setItem('userName', userName);
        storage.setItem('userSoyad', userSoyad);
        storage.setItem('subscriptionPlan', finalPlan);
        
        // State'i güncelle
        setAuth({ 
            token, 
            userName, 
            userSoyad, 
            subscriptionPlan: finalPlan, 
            isAuthenticated: true,
            isAdmin: finalPlan === 'Admin'
        });

    }, []);

    // Provider değeri
    const contextValue = {
        auth,          // AdminResourceManagement'ın kullandığı değişken
        setAuthData,   // LoginPage'in kullandığı fonksiyon
        logout,        // AdminResourceManagement'ın kullandığı fonksiyon
        isAuthenticated: auth?.isAuthenticated || false,
        isAdmin: auth?.isAdmin || false,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

// 3. Özel Hook Oluşturma
export default function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}