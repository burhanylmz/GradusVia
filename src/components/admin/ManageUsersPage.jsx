import React, { useState, useEffect } from 'react';
import { Search, Trash2, UserCheck, UserX, Crown, AlertCircle, Loader2 } from 'lucide-react';
// SweetAlert2'nin global olarak yüklü olduğunu varsayıyoruz (Swal)

// API adresi sabitini tanımlıyoruz (Backend ile aynı olmalı)
const API_BASE_URL = 'http://localhost:3001/api';

const UserCard = ({ user, currentUserId, onAction }) => {
  const isAdmin = user.plan === 'Admin';
  const isCurrentUser = user.id === currentUserId;

  return (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700">
      
      {/* Kullanıcı Bilgileri */}
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-semibold ${
          isAdmin ? 'bg-yellow-600' : 'bg-purple-600'
        }`}>
          {user.ad?.charAt(0)}{user.soyad?.charAt(0)}
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            {user.ad} {user.soyad}
            {isCurrentUser && <span className="ml-2 text-xs font-medium text-purple-500">(Siz)</span>}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {user.email}
          </p>
        </div>
      </div>
      
      {/* Plan ve Aksiyonlar */}
      <div className="flex items-center gap-4">
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
          isAdmin 
            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800/20 dark:text-yellow-400'
            : user.plan === 'Öğrenci' 
            ? 'bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
        }`}>
          {user.plan}
          {isAdmin && <Crown size={12} className="ml-1 inline-block" />}
        </span>

        {/* Butonlar */}
        <div className="flex gap-2">
          {/* Admin Yap Butonu */}
          <button
            onClick={() => onAction('makeAdmin', user)} // Tüm kullanıcı objesini gönderiyoruz
            disabled={isAdmin || isCurrentUser}
            className={`p-2 rounded-lg transition-colors text-sm font-medium ${
              isAdmin || isCurrentUser
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
            title={isAdmin ? "Zaten Yönetici" : isCurrentUser ? "Kendinizi yetkilendiremezsiniz" : "Yönetici Yap"}
          >
            <UserCheck size={18} />
          </button>

          {/* Kullanıcıyı Sil Butonu */}
          <button
            onClick={() => onAction('delete', user)} // Tüm kullanıcı objesini gönderiyoruz
            disabled={isCurrentUser}
            className={`p-2 rounded-lg transition-colors text-sm font-medium ${
              isCurrentUser
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-red-500 hover:bg-red-600 text-white'
            }`}
            title={isCurrentUser ? "Kendinizi silemezsiniz" : "Kullanıcıyı Sil"}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

// YENİ DÜZELTME: Hata yönetimini güçlendiriyoruz.
async function fetchUsersFromApi(setUsers, setLoading, setError) {
  setLoading(true);
  setError(null);
  
  const token = localStorage.getItem('token'); 
  
  if (!token) {
    setError("Yetkilendirme hatası: Token bulunamadı.");
    setLoading(false);
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`, 
      },
    });
    
    // Hata durumunda (404, 500), JSON parse etmeden önce kontrol et
    if (!response.ok) {
        const errorText = await response.text();
        // Hata yakalama mantığı (Backend'deki 404, 403 hatalarını yakalar)
        try {
            const data = JSON.parse(errorText);
            throw new Error(data.message || `Sunucu Hatası (${response.status}): İşlem başarısız oldu.`);
        } catch {
            // Sunucu geçersiz yanıt (HTML gibi) döndürdüyse
            throw new Error(`API Endpoint Hatası (${response.status}): Backend yanıtı geçersiz veya endpoint bulunamadı.`);
        }
    }

    const data = await response.json();
    // NOT: Backend'deki yanıt yapısına göre (data.users veya direkt data) güncellendi
    setUsers(data.users || data); 

  } catch (err) {
    console.error("API Fetch Hatası:", err);
    setError(err.message || 'Veri çekerken ağ hatası oluştu.');
  } finally {
    setLoading(false);
  }
}

export default function ManageUsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);

  // Sayfa yüklendiğinde kullanıcıları çek
  useEffect(() => {
    // Lütfen Login sırasında backend'den gelen ID'yi localStorage'a kaydedin.
    setCurrentUserId(parseInt(localStorage.getItem('userId')) || 1); 
    
    fetchUsersFromApi(setUsers, setLoading, setError);
  }, []); 

  // Admin aksiyonlarını API'ye gönder (SweetAlert entegrasyonu)
  const handleAction = async (action, user) => {
    setError(null);
    
    const token = localStorage.getItem('token');
    let title = '';
    let confirmText = '';
    let successMessage = '';
    let endpoint = '';
    let method = 'POST';

    // 1. İşlem Parametrelerini Ayarla
    if (action === 'delete') {
        title = `Kullanıcı Silme`;
        confirmText = `${user.ad} ${user.soyad} adlı kullanıcıyı kalıcı olarak silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.`;
        successMessage = `Kullanıcı (${user.ad}) başarıyla silindi.`;
        endpoint = `/users/delete/${user.id}`;
        method = 'DELETE';
    } else if (action === 'makeAdmin') {
        title = `Yönetici Yetkisi Ver`;
        confirmText = `${user.ad} ${user.soyad} kullanıcısını Yönetici (Admin) yapmak istediğinizden emin misiniz?`;
        successMessage = `${user.ad} başarıyla Admin yapıldı!`;
        endpoint = `/users/make-admin/${user.id}`;
        method = 'POST';
    } else {
        return;
    }

    // 2. SweetAlert Onay Penceresi
    if (typeof Swal === 'undefined') {
        if (!window.confirm(confirmText)) return;
    } else {
        const result = await Swal.fire({
            title: title,
            text: confirmText,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Evet, Onaylıyorum',
            cancelButtonText: 'İptal',
            customClass: {
                popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
                title: 'text-slate-900 dark:text-white',
                htmlContainer: 'text-slate-600 dark:text-gray-400',
            },
            buttonsStyling: false,
            confirmButtonColor: '#ef4444', // Kırmızı ton
            cancelButtonColor: '#6b7280', // Gri ton
            reverseButtons: true,
            background: '#1e293b' // Dark mode background
        });

        if (!result.isConfirmed) return;
    }

    setLoading(true);

    // 3. API Çağrısı
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: method, 
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
          const errorText = await response.text();
          try {
              const data = JSON.parse(errorText);
              throw new Error(data.message || `Sunucu Hatası (${response.status}): İşlem başarısız oldu.`);
          } catch {
              throw new Error(`Sunucu Hatası (${response.status}): İşlem başarısız oldu.`);
          }
      }
      
      // 4. Başarı Bildirimi ve Liste Yenileme
      if (typeof Swal !== 'undefined') {
          Swal.fire({
              icon: 'success',
              title: 'Başarılı!',
              text: successMessage,
              timer: 1500,
              showConfirmButton: false,
              customClass: {
                  popup: 'bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-purple-500/20',
                  title: 'text-slate-900 dark:text-white',
                  htmlContainer: 'text-slate-600 dark:text-gray-400',
              },
              background: '#1e293b'
          });
      }

      await fetchUsersFromApi(setUsers, setLoading, setError);

    } catch (err) {
      console.error("Aksiyon Hatası:", err);
      setError(err.message || 'İşlem sırasında bir hata oluştu.');
    } 
    // Loading, fetchUsersFromApi içinde false yapılır.
    setLoading(false); 
  };

  const filteredUsers = users.filter(user => 
    user.ad?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.soyad?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Kullanıcı Yönetimi</h1>
      <p className="text-gray-600 dark:text-gray-400">Sistemdeki tüm kayıtlı kullanıcıları yönetin.</p>

      {/* Arama ve Durum */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-1/3">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Ad, Soyad veya Email ile ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl border border-gray-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Toplam Kullanıcı: <span className="font-semibold text-purple-600 dark:text-purple-400">{users.length}</span>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-10 gap-2 text-purple-600 dark:text-purple-400">
          <Loader2 size={20} className="animate-spin" />
          Kullanıcılar yükleniyor...
        </div>
      )}
      
      {error && !loading && (
        <div className="flex items-center p-4 text-sm text-red-800 rounded-lg bg-red-100 dark:bg-gray-800 dark:text-red-400 border border-red-200 dark:border-red-500/50">
          <AlertCircle className="flex-shrink-0 inline w-4 h-4 me-3" />
          <span className="font-medium">{error}</span>
        </div>
      )}
      
      {/* Kullanıcı Listesi */}
      {!loading && !error && (
        <div className="space-y-4">
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <UserCard 
                key={user.id} 
                user={user} 
                currentUserId={currentUserId}
                onAction={handleAction} 
              />
            ))
          ) : (
            <p className="text-center py-10 text-gray-500 dark:text-gray-400">
              {users.length === 0 ? 'Veritabanında kayıtlı kullanıcı bulunamadı.' : 'Aradığınız kritere uygun kullanıcı bulunamadı.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}