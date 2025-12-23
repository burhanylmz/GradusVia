const express = require('express');
const mysql = require('mysql2/promise'); 
const cors = require('cors'); 
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');

const app = express();
// PORT DEĞİŞİKLİĞİ: Arkadaşınızın 5000 portuyla çakışmaması için 3001'e geçiyoruz.
const PORT = 3001;
const JWT_SECRET = 'sizin_super_guvenli_gizli_anahtariniz_devebes'; 

// ADIM 2: Gerekli middleware'leri (ara yazılımları) kullan
app.use(cors()); 
app.use(express.json()); 

// ADIM 3: MySQL Veritabanı Bağlantı Ayarları
const dbConfig = {
    host: 'localhost',
    user: 'root', 
    password: 'Ardacanim95*', 
    database: 'gradusvia_db', 
    port: 3306, 
};

// Bağlantı havuzu (connection pool) oluştur
let pool;
try {
    pool = mysql.createPool(dbConfig);
    console.log("MySQL bağlantı havuzu oluşturuldu.");
} catch (error) {
    console.error("MySQL bağlantı havuzu oluşturulamadı:", error);
    process.exit(1); 
}


// ADIM 4: Token Doğrulama Middleware'i
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 

    if (token == null) {
        // 401: Yetkisi yok (Token yok)
        return res.sendStatus(401); 
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            // 403: Yetkisi yok (Token geçersiz veya süresi dolmuş)
            return res.sendStatus(403); 
        }
        req.user = user;
        next(); 
    });
};

// YENİ ADIM: Admin Yetki Kontrol Middleware'i (ID Tipi Düzeltildi)
const isAdmin = async (req, res, next) => {
    if (!req.user || !req.user.id) {
        return res.status(403).json({ message: 'Yetkilendirme için kullanıcı IDsi gerekli' });
    }

    try {
        const userId = Number(req.user.id);

        const [rows] = await pool.execute(
            'SELECT subscription_plan FROM users WHERE id = ?',
            [userId] 
        );

        if (rows.length === 0 || rows[0].subscription_plan !== 'Admin') {
            return res.status(403).json({ message: 'Bu işlem için yönetici yetkisi gereklidir' });
        }
        
        next();
    } catch (error) {
        console.error('Admin kontrol hatası:', error);
        res.status(500).json({ message: 'Sunucu hatası' });
    }
};


// ------------------
// API ROTALARI (ENDPOINTS)
// ------------------

// ADIM 5: Kullanıcı Kayıt (Register) Rotası
app.post('/api/register', async (req, res) => {
    try {
        const { ad, soyad, email, sifre } = req.body;
        if (!ad || !soyad || !email || !sifre) { return res.status(400).json({ message: 'Tüm alanlar zorunludur' }); }

        const hashedSifre = await bcrypt.hash(sifre, 10); 

        const [result] = await pool.execute(
            'INSERT INTO users (ad, soyad, email, sifre, subscription_plan) VALUES (?, ?, ?, ?, "Free")', 
            [ad, soyad, email, hashedSifre]
        );

        res.status(201).json({ message: 'Kullanıcı başarıyla oluşturuldu' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') { return res.status(409).json({ message: 'Bu e-posta adresi zaten kullanılıyor' }); }
        console.error('Kayıt hatası:', error);
        res.status(500).json({ message: 'Sunucu hatası' });
    }
});

// ADIM 6: Kullanıcı Giriş (Login) Rotası
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) { return res.status(400).json({ message: 'E-posta ve şifre zorunludur' }); }

        const [rows] = await pool.execute('SELECT id, ad, soyad, sifre, subscription_plan FROM users WHERE email = ?', [email]);
        const user = rows[0];
        if (!user) { return res.status(404).json({ message: 'Kullanıcı bulunamadı' }); }

        const isMatch = await bcrypt.compare(password, user.sifre);
        if (!isMatch) { return res.status(401).json({ message: 'Geçersiz şifre' }); }

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

        res.json({
            token,
            userId: user.id, 
            userName: user.ad, 
            userSoyad: user.soyad,
            subscriptionPlan: user.subscription_plan
        });

    } catch (error) {
        console.error('Giriş hatası:', error);
        res.status(500).json({ message: 'Sunucu hatası' });
    }
});


// YENİ ENDPOINT: Admin yetkisi ile tüm kullanıcıları listeleme
app.get('/api/users', authenticateToken, isAdmin, async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT id, ad, soyad, email, subscription_plan AS plan FROM users ORDER BY id ASC');
        res.status(200).json({ users: rows });
    } catch (error) {
        console.error('Kullanıcıları çekme hatası:', error);
        res.status(500).json({ message: 'Kullanıcı listesi sunucu hatası nedeniyle çekilemedi.' });
    }
});


// 🎯 GÜNCEL ROTA: Kaynak Veri Girişi (/api/data-entry) - SADECE ADMIN
app.post('/api/data-entry', authenticateToken, isAdmin, async (req, res) => {
    const created_by_user_id = Number(req.user.id); 
    
    const { resource_name, difficulty, subject, resource_type, link } = req.body;

    if (!resource_name || !difficulty || !subject || !resource_type || !link) {
        return res.status(400).json({ message: 'Tüm kaynak alanları zorunludur.' });
    }
    
    try {
        // 🎯 DÜZELTME: SQL Sorgusu tek satıra çekildi (Syntax hatası çözüldü) 🎯
        const query = `INSERT INTO content_data (resource_name, difficulty, subject, resource_type, link, created_by) VALUES (?, ?, ?, ?, ?, ?)`;
        
        const values = [resource_name, difficulty, subject, resource_type, link, created_by_user_id];

        const [result] = await pool.execute(query, values);

        res.status(201).json({ 
            message: 'Yeni kaynak verisi başarıyla kaydedildi.',
            insertId: result.insertId
        });

    } catch (error) {
        // Hata mesajını daha detaylı loglama
        console.error('Kaynak Verisi Kaydetme Hatası:', error.message || error); 
        
        // Frontend'e dönen mesajı daha genel tutalım.
        res.status(500).json({ message: 'Sunucu hatası: Kaynak verisi kaydedilemedi.' });
    }
});


// 🎯 GÜNCEL ROTA: Kaynak Verilerini Listeleme ve Arama (/api/content) - SADECE ADMIN
app.get('/api/content', authenticateToken, isAdmin, async (req, res) => {
    const { search, difficulty, subject } = req.query;

    let query = 'SELECT id, resource_name, subject, resource_type, difficulty, link, created_at FROM content_data WHERE 1=1';
    const values = [];

    if (search) {
        query += ' AND (resource_name LIKE ? OR link LIKE ?)';
        const searchPattern = `%${search}%`;
        values.push(searchPattern, searchPattern);
    }

    if (difficulty) {
        query += ' AND difficulty = ?';
        values.push(difficulty);
    }
    
    if (subject) {
        query += ' AND subject = ?';
        values.push(subject);
    }
    
    query += ' ORDER BY created_at DESC';

    try {
        const [rows] = await pool.execute(query, values);

        res.status(200).json({ content: rows });
    } catch (error) {
        console.error('Kaynak Verisi Çekme Hatası:', error);
        res.status(500).json({ message: 'Sunucu hatası: Kaynak verileri çekilemedi.' });
    }
});

// 🎯 YENİ ROTA EKLEMESİ: Kaynak Silme (/api/content/:id) - SADECE ADMIN
app.delete('/api/content/:id', authenticateToken, isAdmin, async (req, res) => {
    const contentId = req.params.id;

    if (!contentId) {
        return res.status(400).json({ message: 'Silinecek kaynak IDsi belirtilmelidir.' });
    }

    try {
        const [result] = await pool.execute(
            'DELETE FROM content_data WHERE id = ?',
            [contentId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Belirtilen IDye sahip kaynak bulunamadı.' });
        }

        res.status(200).json({ message: `Kaynak (ID: ${contentId}) başarıyla silindi.` });

    } catch (error) {
        console.error('Kaynak Silme Hatası:', error);
        res.status(500).json({ message: 'Sunucu hatası: Kaynak silinirken beklenmeyen bir hata oluştu.' });
    }
});

// server.js içine eklenecek endpoint

const { spawn } = require('child_process');

app.post('/api/generate-roadmap', (req, res) => {
    const userConstraints = req.body; // Frontend'den gelen veri

    // Python scriptini başlat
    const pythonProcess = spawn('python', ['./backend/scheduler.py', JSON.stringify(userConstraints)]);

    let dataString = '';

    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', (code) => {
        try {
            const result = JSON.parse(dataString);
            res.json(result);
        } catch (e) {
            res.status(500).json({ error: "Program oluşturulamadı." });
        }
    });
});

// ADIM 7: Sunucuyu Başlat
app.listen(PORT, () => {
    console.log(`[1] Backend (MySQL) sunucusu http://localhost:${PORT} adresinde çalışıyor...`);
});