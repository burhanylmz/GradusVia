// src/components/admin/AdminResourceManagement.jsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { Search, Filter, XCircle, Loader2, RefreshCw, AlertTriangle, ChevronDown, Trash2 } from 'lucide-react'; 
import useAuth from '../auth/useAuth';
import Swal from 'sweetalert2'; // SweetAlert2 artık doğrudan import ediliyor

// --- SABİTLER ---
const SUBJECTS = [ 'TYT-Fizik', 'TYT-Kimya', 'TYT-Biyoloji', 'TYT-Matematik', 'TYT-Geometri', 'TYT-Türkçe', 'TYT-Tarih', 'TYT-Coğrafya', 'TYT-Felsefe', 'TYT-Din Kültürü', 'AYT-Matematik', 'AYT-Fizik', 'AYT-Kimya', 'AYT-Biyoloji', 'AYT-Edebiyat', 'AYT-Tarih-1', 'AYT-Tarih-2', 'AYT-Coğrafya-1', 'AYT-Coğrafya-2', 'KPSS-Tarih', 'KPSS-Coğrafya', 'KPSS-Vatandaşlık', 'Yabancı Dil (YDS/YÖKDİL)', 'Yazılım (Frontend)', 'Yazılım (Backend)', 'Yazılım (Genel)', 'Genel Kültür', 'Genel Yetenek', 'Genel', ];
const DIFFICULTIES = ['Çok Kolay', 'Kolay', 'Orta', 'Zor', 'Çok Zor'];
const RESOURCE_TYPES = ['Kitap', 'Video', 'Makale', 'Ders Notu', 'Örnek Soru', 'Deneme'];

// --- YARDIMCI FONKSİYONLAR (getDifficultyClass ve formatDate) ---
const getDifficultyClass = (difficulty) => {
    switch (difficulty) {
        case 'Çok Kolay': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
        case 'Kolay': return 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300';
        case 'Orta': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
        case 'Zor': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300';
        case 'Çok Zor': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
};

const formatDate = (dateString) => {
    try {
        return new Date(dateString).toLocaleDateString('tr-TR', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
        return 'Geçersiz Tarih';
    }
};

// 🚀 CustomSelect Bileşeni (Aynı kalıyor)
const CustomSelect = ({ options, value, onChange, name, label, placeholder, searchable = false, allOptionLabel = 'Tüm Seçenekler' }) => {
    const [searchTerm, setSearchTerm] = useState(value || '');
    const [isOpen, setIsOpen] = useState(false);
    
    const initialOptions = useMemo(() => [allOptionLabel, ...options], [options, allOptionLabel]);

    const filteredOptions = useMemo(() => {
        if (!searchable || searchTerm === allOptionLabel) return initialOptions;
        
        const lowerSearchTerm = searchTerm.toLowerCase();
        const results = options.filter(option =>
            option.toLowerCase().includes(lowerSearchTerm)
        );
        return [allOptionLabel, ...results];
    }, [options, searchTerm, searchable, allOptionLabel, initialOptions]);

    const handleSelect = (option) => {
        const newValue = option === allOptionLabel ? '' : option;
        
        onChange({ target: { name, value: newValue } });
        setSearchTerm(option === allOptionLabel ? '' : option);
        setIsOpen(false);
    };

    const displayValue = value || allOptionLabel;

    return (
        <div className="relative w-full" onBlur={() => setTimeout(() => setIsOpen(false), 200)}>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
            
            <div 
                className={`relative flex items-center w-full px-4 py-2 border rounded-lg shadow-sm cursor-pointer 
                            ${isOpen ? 'border-purple-500 ring-1 ring-purple-500' : 'border-gray-300'} 
                            dark:bg-slate-700 dark:border-slate-600 dark:text-white transition-all`}
                onClick={() => setIsOpen(!isOpen)}
            >
                {searchable ? (
                    <input
                        type="text"
                        id={name}
                        name={name}
                        placeholder={placeholder || allOptionLabel}
                        value={isOpen ? searchTerm : displayValue}
                        onChange={(e) => { 
                            setSearchTerm(e.target.value); 
                            if (!isOpen) setIsOpen(true);
                        }}
                        onFocus={() => setIsOpen(true)}
                        className="w-full bg-transparent text-sm focus:outline-none placeholder-gray-500 dark:placeholder-gray-400"
                    />
                ) : (
                    <span className="w-full text-sm">{displayValue}</span>
                )}
                
                <ChevronDown size={16} className={`ml-2 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </div>

            {isOpen && (
                <div className="absolute z-20 w-full mt-1 rounded-lg shadow-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 max-h-60 overflow-y-auto">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((option) => (
                            <div
                                key={option}
                                className={`px-4 py-2 text-sm cursor-pointer transition-colors 
                                            ${option === displayValue 
                                                ? 'bg-purple-500 text-white font-semibold' 
                                                : 'text-gray-900 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-slate-700'
                                            }`}
                                onClick={() => handleSelect(option)}
                            >
                                {option}
                            </div>
                        ))
                    ) : (
                        <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">Sonuç bulunamadı.</div>
                    )}
                </div>
            )}
        </div>
    );
};


// --- ANA BİLEŞEN ---
const AdminResourceManagement = ({ refreshTrigger }) => { 
    const { auth, logout } = useAuth(); 
    
    // State Tanımlamaları
    const [contentList, setContentList] = useState([]); 
    const [isFetching, setIsFetching] = useState(false); 
    const [fetchError, setFetchError] = useState(null); 
    const [filters, setFilters] = useState({
        search: '',
        subject: '',
        difficulty: '',
        resourceType: '', 
    });

    // Filtre Değişikliği Yönetimi
    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prevFilters => ({
            ...prevFilters,
            [name]: value,
        }));
    };

    // Filtreleri Temizleme
    const clearFilters = () => {
        setFilters({
            search: '',
            subject: '',
            difficulty: '',
            resourceType: '', 
        });
    };

    // fetchContentData
    const fetchContentData = useCallback(async () => {
        if (!auth || !auth.token) {
            return;
        }

        setIsFetching(true);
        setFetchError(null);
        
        try {
            const queryParams = new URLSearchParams(filters).toString();
            
            const response = await axios.get(
                `http://localhost:3001/api/content?${queryParams}`, 
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );

            setContentList(response.data.content || response.data || []);
            
        } catch (error) {
             if (error.response && error.response.status === 401) {
                setFetchError("Yetkilendirme hatası. Oturumunuzun süresi dolmuş olabilir.");
                if (typeof Swal !== 'undefined') {
                    Swal.fire({
                        icon: 'error',
                        title: 'Yetkisiz Erişim',
                        text: 'Oturumunuzun süresi doldu. Otomatik çıkış yapılıyor.',
                        confirmButtonText: 'Tamam'
                    }).then(() => {
                        logout(); 
                    });
                } else {
                    logout();
                }
            } else {
                setFetchError(error.response?.data?.message || error.message || "Bilinmeyen bir hata oluştu.");
            }
        } finally {
            setIsFetching(false);
        }
    }, [auth, filters, logout]); 

    // KAYNAK SİLME İŞLEMİ (handleDelete)
    const handleDelete = useCallback(async (contentId) => {
        // Token kontrolü
        if (!auth?.token) {
            Swal.fire({
                title: 'Yetki Hatası',
                text: 'Silme işlemi için oturumunuzun aktif olması gerekmektedir.',
                icon: 'error',
                background: '#1e293b',
                customClass: {
                    popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
                    title: 'text-slate-900 dark:text-white',
                    htmlContainer: 'text-slate-600 dark:text-gray-400',
                    confirmButton: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
                    icon: 'text-red-400',
                },
                buttonsStyling: false,
            });
            return;
        }

        const result = await Swal.fire({
            title: 'Emin misiniz?',
            text: "Bu kaynak kalıcı olarak silinecektir! Bu işlem geri alınamaz.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Evet, Sil!',
            cancelButtonText: 'Hayır, İptal',
            background: '#1e293b',
            customClass: {
                popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
                title: 'text-slate-900 dark:text-white',
                htmlContainer: 'text-slate-600 dark:text-gray-400',
                // Kırmızı silme butonu teması
                confirmButton: 'bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
                // İptal butonu teması
                cancelButton: 'bg-gray-200 dark:bg-gray-700 text-slate-900 dark:text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
                actions: 'gap-4',
                icon: 'text-yellow-400',
            },
            buttonsStyling: false,
        });

        if (result.isConfirmed) {
            try {
                // Silme API çağrısı
                const response = await axios.delete(`http://localhost:3001/api/content/${contentId}`, {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                });
                
                // Başarılı silme bildirimi
                Swal.fire({
                    title: 'Silindi!',
                    text: response.data.message || 'Kaynak başarıyla silindi.',
                    icon: 'success',
                    background: '#1e293b',
                    customClass: {
                        popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
                        title: 'text-slate-900 dark:text-white',
                        htmlContainer: 'text-slate-600 dark:text-gray-400',
                        confirmButton: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
                        icon: 'text-green-400',
                    },
                    buttonsStyling: false,
                });

                // Listeyi yenile
                fetchContentData(); 

            } catch (error) {
                const errorMessage = error.response?.data?.message || 'Sunucuya ulaşırken bir hata oluştu. API yolunu kontrol edin.';
                
                console.error("Silme hatası:", error);
                
                Swal.fire({
                    title: 'Hata!',
                    text: errorMessage,
                    icon: 'error',
                    background: '#1e293b',
                    customClass: {
                        popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
                        title: 'text-slate-900 dark:text-white',
                        htmlContainer: 'text-slate-600 dark:text-gray-400',
                        confirmButton: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105',
                        icon: 'text-red-400',
                    },
                    buttonsStyling: false,
                });
            }
        }
    }, [auth, fetchContentData]); 

    // useEffect
    useEffect(() => {
        if (auth && auth.token) {
            fetchContentData();
        }
    }, [fetchContentData, refreshTrigger, auth]); 


    return (
        <div className="admin-resource-management p-4 sm:p-6 lg:p-8">
            <div className="bg-white rounded-xl shadow-2xl dark:bg-slate-800 dark:text-white transition-shadow duration-300">
                
                {/* --- Başlık ve Filtre Bölümü --- */}
                <div className="p-6">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b-4 border-purple-600 pb-3 flex items-center gap-3">
                        <Filter className="text-purple-600" size={32} /> Kaynak Yönetimi
                    </h2>

                    {/* Filtre ve Arama Alanı */}
                    <div className="flex flex-col md:flex-row flex-wrap gap-4 mb-6 items-end">
                        
                        {/* 1. Arama Kutusu */}
                        <div className="relative flex-grow min-w-[200px] max-w-full md:max-w-xs">
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Arama</label>
                            <Search className="absolute left-3 top-1/2 mt-3 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                            <input
                                id="search"
                                type="text"
                                name="search"
                                value={filters.search}
                                onChange={handleFilterChange}
                                placeholder="Kaynak adı veya link..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white transition-all"
                            />
                        </div>
                        
                        {/* 2. Konu Filtresi (CustomSelect - Aranabilir) */}
                        <div className="min-w-[150px]">
                            <CustomSelect
                                options={SUBJECTS}
                                value={filters.subject}
                                onChange={handleFilterChange}
                                name="subject"
                                label="Konu"
                                placeholder="Konu Ara..."
                                searchable={true}
                                allOptionLabel='Tüm Konular'
                            />
                        </div>

                        {/* 3. Zorluk Filtresi (CustomSelect) */}
                        <div className="min-w-[150px]">
                            <CustomSelect
                                options={DIFFICULTIES}
                                value={filters.difficulty}
                                onChange={handleFilterChange}
                                name="difficulty"
                                label="Zorluk"
                                allOptionLabel='Tüm Zorluklar'
                            />
                        </div>
                        
                        {/* 4. KAYNAK TÜRÜ FİLTRESİ (CustomSelect) */}
                         <div className="min-w-[150px]">
                            <CustomSelect
                                options={RESOURCE_TYPES}
                                value={filters.resourceType}
                                onChange={handleFilterChange}
                                name="resourceType"
                                label="Kaynak Türü"
                                allOptionLabel='Tüm Türler'
                            />
                        </div>

                        {/* 5. Filtreleri Temizle Butonu */}
                        <div className="w-full md:w-auto mt-4 md:mt-0">
                            <button
                                onClick={clearFilters}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-gray-300 text-sm transition-colors shadow-sm"
                            >
                                <XCircle size={18} /> Temizle
                            </button>
                        </div>
                    </div>
                </div>

                <hr className="dark:border-slate-700" />

                {/* --- Kaynak Listesi Tablosu Bölümü --- */}
                <div className="p-6">
                    {/* Durum Göstergeleri */}
                    {isFetching && !contentList.length ? (
                        <div className="flex items-center justify-center p-8 text-purple-600 bg-purple-50 dark:bg-purple-900/10 rounded-lg">
                            <Loader2 className="animate-spin mr-3" size={24} /> Kaynaklar yükleniyor...
                        </div>
                    ) : fetchError ? (
                        <div className="flex items-start p-4 text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30 rounded-lg border border-red-300 dark:border-red-700">
                            <AlertTriangle className="mr-3 mt-0.5 flex-shrink-0" size={20} /> 
                            <div>
                                <strong className="font-semibold">Hata:</strong> {fetchError}
                            </div>
                        </div>
                    ) : contentList.length === 0 ? (
                        <div className="text-center p-8 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
                            Filtrelerinize uygun kaynak bulunamadı.
                        </div>
                    ) : (
                        /* Kaynak Tablosu */
                        <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 dark:border-slate-700">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                                <thead className="bg-gray-50 dark:bg-slate-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Kaynak Adı</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Konu / Tür</th>
                                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Zorluk</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ekleme Tarihi</th>
                                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                                    {contentList.map((content) => (
                                        <tr key={content._id || content.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                            {/* Kaynak Adı / Link */}
                                            <td className="px-6 py-4 max-w-sm">
                                                <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                                    {content.resource_name}
                                                </div>
                                                <a href={content.link} target="_blank" rel="noopener noreferrer" 
                                                   className="text-xs text-purple-500 hover:underline block max-w-full truncate"
                                                   title={content.link}>
                                                     {content.link.length > 50 ? content.link.substring(0, 47) + '...' : content.link}
                                                </a>
                                            </td>
                                            {/* Konu / Tür */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                <span className="font-semibold">{content.subject}</span> 
                                                <span className="text-xs"> ({content.resource_type})</span>
                                            </td>
                                            {/* Zorluk */}
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium ${getDifficultyClass(content.difficulty)}`}>
                                                    {content.difficulty}
                                                </span>
                                            </td>
                                            {/* Ekleme Tarihi */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                {formatDate(content.created_at || content.createdAt)}
                                            </td>
                                            {/* İŞLEMLER (SİLME) */}
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                                <button
                                                    onClick={() => handleDelete(content._id || content.id)}
                                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-2 rounded-full hover:bg-red-100 dark:hover:bg-slate-700 transition-colors"
                                                    title="Kaynağı Sil"
                                                    disabled={isFetching} 
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    
                    {/* Listeyi manuel yenileme butonu */}
                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={fetchContentData}
                            disabled={isFetching}
                            className="flex items-center gap-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg disabled:bg-purple-400 transition-colors shadow-lg hover:shadow-xl transform hover:scale-[1.01]"
                        >
                            <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
                            Listeyi Yenile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminResourceManagement;