// src/components/admin/DataEntryPage.jsx

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx'; 
import { PlusCircle, Loader2, Upload, Cpu, Database, ChevronDown } from 'lucide-react'; 
import AdminResourceManagement from './AdminResourceManagement.jsx'; 
import Swal from 'sweetalert2'; 

// --- SABİTLER ---
// Varsayılan boş/placeholder değerleri
const DEFAULT_RESOURCE_TYPE = 'Kaynak Türü Seçiniz';
const DEFAULT_DIFFICULTY = 'Zorluk Seçiniz';
const DEFAULT_SUBJECT = 'Konu Seçiniz';

const RESOURCE_TYPES = ['Kitap', 'Video', 'Makale', 'Ders Notu', 'Örnek Soru', 'Deneme'];
const DIFFICULTIES = ['Çok Kolay', 'Kolay', 'Orta', 'Zor', 'Çok Zor'];
const SUBJECTS = [
    'TYT-Fizik', 'TYT-Kimya', 'TYT-Biyoloji', 'TYT-Matematik', 'TYT-Geometri', 
    'TYT-Türkçe', 'TYT-Tarih', 'TYT-Coğrafya', 'TYT-Felsefe', 'TYT-Din Kültürü', 
    'AYT-Matematik', 'AYT-Fizik', 'AYT-Kimya', 'AYT-Biyoloji', 'AYT-Edebiyat', 
    'AYT-Tarih-1', 'AYT-Tarih-2', 'AYT-Coğrafya-1', 'AYT-Coğrafya-2',
    'KPSS-Tarih', 'KPSS-Coğrafya', 'KPSS-Vatandaşlık', 'Yabancı Dil (YDS/YÖKDİL)', 
    'Yazılım (Frontend)', 'Yazılım (Backend)', 'Yazılım (Genel)', 'Genel Kültür', 
    'Genel Yetenek', 'Genel',
];

const getToken = () => localStorage.getItem('token'); 

// CustomSelect Bileşeni
const CustomSelect = ({ options, value, onChange, name, label, placeholder, searchable = false }) => {
    // searchable ise searchTerm'i value'dan başlat. Placeholder ise boş başlat.
    const [searchTerm, setSearchTerm] = useState(value === placeholder ? '' : value || '');
    const [isOpen, setIsOpen] = useState(false);
    
    const optionsWithPlaceholder = useMemo(() => {
        if (!placeholder || options.includes(placeholder)) return options;
        return [placeholder, ...options];
    }, [options, placeholder]);

    const filteredOptions = useMemo(() => {
        const listToFilter = optionsWithPlaceholder;

        if (!searchable || !isOpen) return listToFilter; 
        
        const lowerSearchTerm = searchTerm.toLowerCase();
        return listToFilter.filter(option =>
            option.toLowerCase().includes(lowerSearchTerm)
        );
    }, [optionsWithPlaceholder, searchTerm, searchable, isOpen]);

    const handleSelect = (option) => {
        onChange({ target: { name, value: option } });
        setSearchTerm(option === placeholder ? '' : option);
        setIsOpen(false);
    };

    const displayValue = value || placeholder;

    return (
        <div className="relative w-full" onBlur={() => setTimeout(() => setIsOpen(false), 200)}>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
            
            <div 
                className={`relative flex items-center w-full px-4 py-2 border rounded-md shadow-sm cursor-pointer 
                            ${isOpen ? 'border-purple-500 ring-1 ring-purple-500' : 'border-gray-300'} 
                            dark:bg-slate-700 dark:border-slate-600 dark:text-white transition-all`}
                onClick={() => {
                    // Sadece tıklama ile açılıp kapanma, input odaklanma olayını engellemek için e.stopPropagation
                    if (!searchable) {
                        setIsOpen(!isOpen);
                    } else {
                        // Arama kutusu olanlarda kutuya odaklan ve aç
                        document.getElementById(name)?.focus();
                        setIsOpen(true);
                    }
                }}
            >
                {searchable ? (
                    <input
                        type="text"
                        id={name}
                        name={name}
                        placeholder={placeholder || "Seçiniz..."}
                        // GÖRÜNÜM DÜZELTMESİ: Kapalıyken seçilen değeri (veya placeholder'ı) göster
                        // Açıkken (isOpen) sadece arama terimini göster
                        value={isOpen ? searchTerm : (value !== placeholder ? value : placeholder)} 
                        onChange={(e) => { 
                            setSearchTerm(e.target.value); 
                            if (!isOpen) setIsOpen(true);
                        }}
                        onFocus={() => {
                             setIsOpen(true);
                             // Seçim yapıldığında arama kutusu temizlenmiş başlasın
                             if (value === placeholder) setSearchTerm(''); 
                        }}
                        // Input'a tıklama olayının dış div'e yayılmasını engelle
                        onClick={(e) => e.stopPropagation()} 
                        
                        // Stil düzeltmesi: Placeholder rengi ve arka plan şeffaflığı korunur
                        className={`w-full bg-transparent text-sm focus:outline-none placeholder-gray-500 dark:placeholder-gray-400 
                                    ${value === placeholder ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}
                        readOnly={!searchable}
                    />
                ) : (
                    <span className={`w-full text-sm ${value === placeholder ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>{displayValue}</span>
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
                                            ${option === value 
                                                ? 'bg-purple-500 text-white font-semibold' 
                                                : (option === placeholder ? 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700' : 'text-gray-900 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-slate-700')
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


const DataEntryPage = () => {
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const fileInputRef = React.useRef(null); 
    const [excelFile, setExcelFile] = useState(null);

    // --- Form I (Manuel Kaynak Ekleme) State Yönetimi ---
    const [formData, setFormData] = useState({
        resource_name: '',
        subject: DEFAULT_SUBJECT, 
        difficulty: DEFAULT_DIFFICULTY, 
        resource_type: DEFAULT_RESOURCE_TYPE, 
        link: ''
    });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    // --- Fonksiyonlar ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setIsLoading(true);
        
        // Validation: Boş alanları ve varsayılan değerleri kontrol et
        const requiredFields = ['resource_name', 'link'];
        const selectFields = {
            subject: DEFAULT_SUBJECT,
            difficulty: DEFAULT_DIFFICULTY,
            resource_type: DEFAULT_RESOURCE_TYPE
        };

        const isFormValid = requiredFields.every(field => formData[field].trim() !== '') &&
                            Object.keys(selectFields).every(field => formData[field] !== selectFields[field]);


        if (!isFormValid) {
            setMessage('❌ Lütfen Kaynak Adı ve Link alanlarını doldurun ve Konu/Zorluk/Tür seçimi yapın.');
            setIsError(true);
            setIsLoading(false);
            return;
        }

        const token = getToken();
        if (!token) {
            setMessage('❌ Yetkilendirme hatası: Lütfen tekrar oturum açın.');
            setIsError(true);
            setIsLoading(false);
            return;
        }
        
        try {
            await axios.post(
                'http://localhost:3001/api/data-entry', 
                formData,
                { headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } }
            );

            setMessage(`✅ Kaynak başarıyla sisteme kaydedildi.`);
            setIsError(false);
            
            setFormData({ 
                resource_name: '', 
                subject: DEFAULT_SUBJECT, 
                difficulty: DEFAULT_DIFFICULTY, 
                resource_type: DEFAULT_RESOURCE_TYPE, 
                link: '' 
            });
            
            setRefreshTrigger(prev => prev + 1); 

        } catch (error) {
            console.error('Admin Kaynak Girişi Hatası:', error);
            const errorMessage = error.response 
                ? error.response.data.message || 'Veri kaydederken beklenmeyen bir hata oluştu.'
                : 'Sunucuya ulaşılamadı.';
            setMessage(`❌ ${errorMessage}`);
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    };
    
    // Excel Dosyasını Okuma Fonksiyonu (Aynı kalıyor)
    const readExcelFile = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const sheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[sheetName];
                    const json = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                    resolve(json);
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = (error) => reject(error);
            reader.readAsArrayBuffer(file);
        });
    };

    // Excel Dosya Seçimi İşleyicisi (Aynı kalıyor)
    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        setExcelFile(null); 
        if (file) {
            if (file.name.endsWith('.xlsx') || file.name.endsWith('.XLSX')) {
                setExcelFile(file); 
                setMessage(`✅ Excel dosyası seçildi: ${file.name}. Şimdi Yükle butonuna basınız.`);
                setIsError(false);
            } else {
                setMessage('❌ Lütfen sadece .xlsx uzantılı dosyaları seçiniz.');
                setIsError(true);
            }
        }
    };

    // Excel Dosyasını Sunucuya Yükleme (Aynı kalıyor)
    const handleExcelUpload = async () => {
        if (!excelFile) {
            setMessage('❌ Lütfen önce bir Excel dosyası seçiniz.');
            setIsError(true);
            return;
        }

        const token = getToken();
        if (!token) {
            setMessage('❌ Yetkilendirme hatası: Lütfen tekrar oturum açın.');
            setIsError(true);
            return;
        }

        setIsLoading(true);
        setMessage(`⏳ ${excelFile.name} okunuyor ve hazırlanıyor...`);
        setIsError(false);
        
        try {
            const dataArray = await readExcelFile(excelFile);
            
            const headers = dataArray[0]; 
            const rawData = dataArray.slice(1); 
            
            if (!rawData.length) {
                 setMessage('❌ Seçilen dosyada veri satırı bulunamadı.');
                 setIsError(true);
                 return;
            }

            const finalData = rawData.map(row => {
                let obj = {};
                headers.forEach((header, index) => {
                    const key = header ? header.toLowerCase().replace(/[^a-z0-9_]/g, '_') : `col_${index}`;
                    obj[key] = row[index];
                });
                return obj;
            }).filter(item => item.resource_name);

            let successCount = 0;
            let errorCount = 0;

            for (const item of finalData) {
                try {
                    await axios.post(
                        'http://localhost:3001/api/data-entry', 
                        item,
                        { headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } }
                    );
                    successCount++;
                } catch (error) {
                    console.error('Bireysel Kayıt Hatası:', item.resource_name, error.response?.data?.message || error.message);
                    errorCount++;
                }
            }

            if (errorCount > 0) {
                 setMessage(`⚠️ Uyarı: ${successCount} kaynak başarıyla eklendi, ancak ${errorCount} kaynak kaydedilemedi. Konsolu kontrol edin.`);
                 setIsError(true);
            } else {
                 setMessage(`✅ ${successCount} adet kaynak başarıyla sisteme eklendi.`);
                 setIsError(false);
            }

            setExcelFile(null); 
            setRefreshTrigger(prev => prev + 1);

        } catch (error) {
            console.error('Toplu Yükleme Hatası:', error);
            const errorMessage = error.message.includes('SheetJS') ? 'Excel dosyasını okurken hata oluştu. Dosya formatını kontrol edin.' : (error.response?.data?.message || 'Toplu veri kaydı sırasında bir sunucu hatası oluştu.');
            setMessage(`❌ ${errorMessage}`);
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    };

    // Excel Butonuna tıklama simülasyonu (Aynı kalıyor)
    const triggerFileInput = () => {
        if (fileInputRef.current) {
            fileInputRef.current.value = null; 
            fileInputRef.current.click();
        }
    };
    
    return (
        <div className="space-y-10 p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* A) SOL SÜTUN: MANUEL VERİ GİRİŞİ */}
                <div className="p-6 bg-white rounded-xl shadow-lg dark:bg-slate-800 dark:text-white">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4 border-b-4 border-purple-600 pb-2 flex items-center gap-3">
                        <PlusCircle className="text-purple-600" size={28} /> Manuel Kaynak Ekleme
                    
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Yeni bir ders, kitap veya video kaynağını sisteme tek tek eklemek için bu formu kullanın.
                    </p>
                    
                    {/* Yanıt Mesajı Alanı */}
                    {message && (
                        <div className={`mt-2 mb-6 p-4 rounded-lg font-medium text-sm border 
                            ${isError 
                                ? 'bg-red-100 text-red-700 border-red-400 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700' 
                                : 'bg-green-100 text-green-700 border-green-400 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700'}`}>
                            {message}
                        </div>
                    )}

                    {/* ✅ FORM BAŞLANGICI */}
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div>
                            <label htmlFor="resource_name" className="block text-sm font-medium mb-1">1. Kaynak Adı</label>
                            <input
                                type="text"
                                id="resource_name"
                                name="resource_name"
                                value={formData.resource_name}
                                onChange={handleChange}
                                placeholder="Örn: Limit TYT Fen Bilimleri"
                                required
                                className="mt-1 block w-full px-4 py-2 border rounded-md dark:bg-slate-700"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <CustomSelect options={SUBJECTS} value={formData.subject} onChange={handleChange} name="subject" label="2. Konu/Ders Alanı" placeholder={DEFAULT_SUBJECT} searchable />
                            <CustomSelect options={DIFFICULTIES} value={formData.difficulty} onChange={handleChange} name="difficulty" label="3. Zorluk Derecesi" placeholder={DEFAULT_DIFFICULTY} />
                            <CustomSelect options={RESOURCE_TYPES} value={formData.resource_type} onChange={handleChange} name="resource_type" label="4. Kaynak Türü" placeholder={DEFAULT_RESOURCE_TYPE} />
                        </div>

                        <div>
                            <label htmlFor="link" className="block text-sm font-medium mb-1">5. Kaynak Linki</label>
                            <input
                                type="url"
                                id="link"
                                name="link"
                                value={formData.link}
                                onChange={handleChange}
                                placeholder="https://..."
                                required
                                className="mt-1 block w-full px-4 py-2 border rounded-md dark:bg-slate-700"
                            />
                        </div>

                        <button 
                            type="submit"
                            className={`w-full flex justify-center py-3 px-4 rounded-md text-lg font-medium text-white 
                                ${isLoading 
                                    ? 'bg-purple-400 cursor-not-allowed' 
                                      : 'bg-purple-600 dark:bg-purple-700 hover:bg-purple-700 dark:hover:bg-purple-800 transition-all'}`}
                            disabled={isLoading}
                        >
                            {isLoading ? <Loader2 className="animate-spin mr-2" /> : 'Kaynak Verisini Sisteme Kaydet'}
                        </button>
                    </form>
                    
                    {/* Excel Dosya Seçici (Gizli) */}
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
                        style={{ display: 'none' }}
                    />

                    {/* Excel'den Veri Ekle Butonu - RENK GÜNCELLEDİ (Karanlık Mod Desteği Eklendi) */}
                    <button
                        type="button"
                        onClick={triggerFileInput} 
                        className="mt-4 w-full flex items-center justify-center py-3 px-4 rounded-md text-lg font-medium text-white 
                                   bg-emerald-600 dark:bg-emerald-700 shadow-md hover:bg-emerald-700 dark:hover:bg-emerald-800 transition-all"
                    >
                        <Database className="mr-3 h-6 w-6" />
                        Excel'den Veri Ekle (Toplu)
                    </button>
                    
                    {/* Excel Yükleme İşlemi Butonu (Dosya seçildiyse görünür) - RENK GÜNCELLEDİ (Karanlık Mod Desteği Eklendi) */}
                    {excelFile && (
                        <button
                            type="button"
                            onClick={handleExcelUpload}
                            className="mt-4 w-full flex items-center justify-center py-3 px-4 rounded-md text-lg font-medium text-white 
                                       bg-blue-600 dark:bg-blue-700 shadow-md hover:bg-blue-700 dark:hover:bg-blue-800 transition-all"
                        >
                            <Upload className="mr-3 h-6 w-6" /> {excelFile.name} Yükle (Simülasyon)
                        </button>
                    )}
                </div>

                {/* B) SAĞ SÜTUN: OTOMATİK VERİ ÇEKME (ALGORİTMA) */}
                <div className="p-6 bg-white rounded-xl shadow-lg dark:bg-slate-800 dark:text-white flex flex-col">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4 border-b-4 border-blue-600 pb-2 flex items-center gap-3">
                        <Cpu className="text-blue-600" size={28} /> Otomatik Veri Çekme
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Bu alan, yapay zeka algoritmalarımız aracılığıyla harici kaynaklardan (Kitapyurdu, Trendyol vb.) veri çekme ve otomatik analiz işlemleri için kullanılacaktır.
                    </p>
                    
                    {/* Placeholder Alanı */}
                    <div className="flex-1 border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-lg p-8 text-center text-gray-500 dark:text-gray-400 flex items-center justify-center">
                        <div className="space-y-3">
                            <Database size={48} className="mx-auto text-gray-400 dark:text-gray-500" />
                            <p className="font-semibold text-lg">Geliştirme Aşamasında (v2)</p>
                            <p className="text-sm">Otomatik veri çekme ve kaynak analiz motoru burada yer alacaktır.</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled
                        className="mt-6 w-full flex items-center justify-center py-3 px-4 rounded-md shadow-sm text-lg font-medium text-white 
                                   bg-blue-400 cursor-not-allowed"
                    >
                        Algoritmayı Çalıştır (Yakında)
                    </button>
                </div>
            </div>

            {/* II. KAYNAK LİSTESİ */}
            <AdminResourceManagement refreshTrigger={refreshTrigger} />
        </div>
    );
};

export default DataEntryPage;