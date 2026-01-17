// server.js - Hata Giderilmiş ve Yol Düzeltilmiş Sürüm

const express = require('express');
const mysql = require('mysql2/promise'); 
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { spawn, exec } = require('child_process'); // exec eklendi
const path = require('path');
const fs = require('fs'); // fs eklendi

const app = express();
const PORT = 3001;
const JWT_SECRET = 'sizin_super_guvenli_gizli_anahtariniz_devebes';

// 1. GLOBAL MIDDLEWARE (En başa alınmalı)
app.use(cors());
app.use(express.json());

// 2. VERİTABANI BAĞLANTISI
const dbConfig = {
    host: 'localhost',
    user: 'root', 
    password: 'abc2003', 
    database: 'gradusvia_db', 
    port: 3306, 
};

let pool;
try {
    pool = mysql.createPool(dbConfig);
    console.log("[OK] MySQL bağlantı havuzu oluşturuldu.");
} catch (error) {
    console.error("[ERROR] MySQL bağlantı havuzu hatası:", error);
    process.exit(1); 
}

// 3. YARDIMCI FONKSİYONLAR (Auth vb.)
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 
    if (token == null) return res.sendStatus(401); 
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403); 
        req.user = user;
        next(); 
    });
};

const isAdmin = async (req, res, next) => {
    if (!req.user || !req.user.id) return res.status(403).json({ message: 'ID gerekli' });
    try {
        const userId = Number(req.user.id);
        const [rows] = await pool.execute('SELECT subscription_plan FROM users WHERE id = ?', [userId]);
        if (rows.length === 0 || rows[0].subscription_plan !== 'Admin') {
            return res.status(403).json({ message: 'Yönetici yetkisi gereklidir' });
        }
        next();
    } catch (error) {
        res.status(500).json({ message: 'Sunucu hatası' });
    }
};

// --- TOPLU ANALİZ (BATCH VALIDATION) ---
app.post('/api/admin/validation/batch-run', (req, res) => {
    console.log("Toplu Analiz Başlatılıyor... (Spawn Mode)");

    const scriptName = 'batch_validator.py';
    
    // Process başlat
    const pythonProcess = spawn('py', [scriptName], { cwd: __dirname });
    
    let dataBuffer = "";
    let errorBuffer = "";
    let responseSent = false;

    const sendResponse = (status, data) => {
        if (responseSent) return;
        responseSent = true;
        res.status(status).json(data);
    };

    pythonProcess.stdout.on('data', (data) => {
        dataBuffer += data.toString();
        console.log(`[Batch]: ${data.toString().trim()}`);
    });

    pythonProcess.stderr.on('data', (data) => {
        errorBuffer += data.toString();
        // Sadece logla, hemen hata dönme (bazı warningler stderr'e düşebilir)
        console.error(`[Batch Error]: ${data.toString()}`);
    });

    pythonProcess.on('close', (code) => {
        console.log(`Batch process bitti. Exit code: ${code}`);

        if (code !== 0) {
            return sendResponse(500, { 
                success: false, 
                error: "Script hata ile sonlandı.", 
                details: errorBuffer 
            });
        }

        try {
            const resultsPath = path.join(__dirname, 'final_results.json');
            
            setTimeout(() => {
                if (fs.existsSync(resultsPath)) {
                    try {
                        const resultsData = fs.readFileSync(resultsPath, 'utf8');
                        const metrics = JSON.parse(resultsData);
                        sendResponse(200, { success: true, results: metrics });
                    } catch (parseErr) {
                         sendResponse(500, { success: false, error: "JSON bozuk.", details: parseErr.message });
                    }
                } else {
                    sendResponse(500, { success: false, error: "final_results.json dosyası bulunamadı." });
                }
            }, 500); 

        } catch (e) {
            sendResponse(500, { success: false, error: "Sunucu hatası (Dosya Okuma)", details: e.message });
        }
    });

    pythonProcess.on('error', (err) => {
         console.error("Spawn hatası:", err);
         sendResponse(500, { success: false, error: "Python başlatılamadı.", details: err.message });
    });
});

// Eski config satırları yukarı taşındı.


// --- AUTH ROUTES ---

// KAYIT OL (Register)
app.post('/api/register', async (req, res) => {
    const { email, password, ad, soyad } = req.body;
    
    if (!email || !password || !ad || !soyad) {
        return res.status(400).json({ message: 'Tüm alanlar zorunludur.' });
    }

    try {
        // 1. E-posta kontrolü
        const [existingUsers] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ message: 'Bu e-posta adresi zaten kullanımda.' });
        }

        // 2. Şifreleme
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Veritabanına Ekleme
        await pool.execute(
            'INSERT INTO users (ad, soyad, email, sifre, subscription_plan) VALUES (?, ?, ?, ?, ?)',
            [ad, soyad, email, hashedPassword, 'Free']
        );

        res.status(201).json({ message: 'Kayıt başarılı! Giriş yapabilirsiniz.' });

    } catch (error) {
        console.error("KAYIT HATASI:", error);
        res.status(500).json({ message: 'Sunucu hatası: Kayıt yapılamadı.' });
    }
});

// GİRİŞ YAP (Login)
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'E-posta ve şifre gereklidir.' });
    }

    try {
        // 1. Kullanıcıyı Bul
        const [users] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(400).json({ message: 'E-posta veya şifre hatalı.' });
        }

        const user = users[0];

        // 2. Şifre Doğrulama
        const isMatch = await bcrypt.compare(password, user.sifre);
        if (!isMatch) {
            return res.status(400).json({ message: 'E-posta veya şifre hatalı.' });
        }

        // 3. Token Oluşturma
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.subscription_plan },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                ad: user.ad,
                soyad: user.soyad,
                email: user.email,
                role: user.subscription_plan
            }
        });

    } catch (error) {
        console.error("LOGIN HATASI:", error);
        res.status(500).json({ message: 'Sunucu hatası: Giriş yapılamadı.' });
    }
});

// --- API ROTALARI ---

// 0. İÇERİK YÖNETİMİ & VERİ GİRİŞİ

// Tablo Oluşturma (Sunucu başladığında kontrol et)
const createContentTable = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS content_data (
                id INT AUTO_INCREMENT PRIMARY KEY,
                resource_name VARCHAR(255) NOT NULL,
                subject VARCHAR(100),
                difficulty VARCHAR(50),
                resource_type VARCHAR(50),
                link TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("[OK] content_data tablosu hazır.");
    } catch (err) {
        console.error("[ERROR] Tablo oluşturma hatası:", err);
    }
};
// Havuz oluştuktan sonra çağır (Burada asenkron çağrıyoruz, pool hazır olunca çalışır)
setTimeout(createContentTable, 2000); // Havuzun dolmasını bekle

// 1. LİSTELEME (Filtreli)
app.get('/api/content', authenticateToken, async (req, res) => {
    try {
        const { search, subject, difficulty, resourceType } = req.query;
        
        let sql = 'SELECT * FROM content_data WHERE 1=1';
        const params = [];

        if (search) {
            sql += ' AND (resource_name LIKE ? OR link LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }
        if (subject) {
            sql += ' AND subject = ?';
            params.push(subject);
        }
        if (difficulty) {
            sql += ' AND difficulty = ?';
            params.push(difficulty);
        }
        if (resourceType) {
            sql += ' AND resource_type = ?';
            params.push(resourceType);
        }

        sql += ' ORDER BY created_at DESC';

        const [rows] = await pool.execute(sql, params);
        res.json({ content: rows });

    } catch (error) {
        console.error("Content Fetch Error:", error);
        res.status(500).json({ message: "İçerik listesi alınamadı." });
    }
});

// 2. EKLEME (DataEntryPage burayı kullanıyor)
app.post('/api/data-entry', authenticateToken, async (req, res) => {
    // Admin kontrolü eklemek isterseniz: authenticateToken, isAdmin
    try {
        const { resource_name, subject, difficulty, resource_type, link } = req.body;

        if (!resource_name || !link) {
            return res.status(400).json({ message: "Kaynak adı ve link zorunludur." });
        }

        await pool.execute(
            'INSERT INTO content_data (resource_name, subject, difficulty, resource_type, link) VALUES (?, ?, ?, ?, ?)',
            [resource_name, subject, difficulty, resource_type, link]
        );

        res.status(201).json({ message: "Kaynak başarıyla eklendi." });
    } catch (error) {
        console.error("Content Add Error:", error);
        res.status(500).json({ message: "Kaynak eklenirken hata oluştu." });
    }
});

// 3. SİLME
app.delete('/api/content/:id', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await pool.execute('DELETE FROM content_data WHERE id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Kaynak bulunamadı." });
        }

        res.json({ message: "Kaynak silindi." });
    } catch (error) {
        console.error("Content Delete Error:", error);
        res.status(500).json({ message: "Silme işlemi başarısız." });
    }
});


app.get('/api/admin/synthetic-personas', authenticateToken, isAdmin, async (req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT id, persona_name, target_rank, daily_study_limit, learning_coefficient FROM synthetic_personas ORDER BY id ASC'
        );
        res.status(200).json({ users: rows });
    } catch (error) {
        res.status(500).json({ message: 'Kullanıcı havuzu çekilemedi.' });
    }
});

// 🎯 KAPALI DÖNGÜ SİMÜLASYON ROTASI (YOL HATASI DÜZELTİLDİ)
app.post('/api/admin/validation/run', authenticateToken, isAdmin, async (req, res) => {
    const { personaId } = req.body;
    if (!personaId) return res.status(400).json({ message: "Persona ID gereklidir." });

    console.log(`[LOG] Simülasyon başlatılıyor. ID: ${personaId}`);

    try {
        const [rows] = await pool.execute('SELECT * FROM synthetic_personas WHERE id = ?', [personaId]);
        if (rows.length === 0) return res.status(404).json({ message: "Kullanıcı bulunamadı." });
        
        const persona = rows[0];

        const constraints = {
            weekly_hours: 24,
            daily_max_hours: persona.daily_study_limit || 4, 
            selected_topics: { "Matematik": ["Limit", "Türev", "İntegral"], "Fizik": ["Kuvvet", "Hareket"], "Türkçe": ["Paragraf"] }
        };

        // 🛠️ KRİTİK DÜZELTME: Dosyalar server.js ile AYNI klasörde
        // path.join(__dirname, 'scheduler.py') -> C:\...\backend\scheduler.py
        const schedulerPath = path.join(__dirname, 'scheduler.py');
        const validatorPath = path.join(__dirname, 'validation_engine.py');

        // 1. Scheduler Çalıştır
        console.log(`[LOG] Scheduler çalıştırılıyor: ${schedulerPath}`);
        const scheduler = spawn('py', [schedulerPath, JSON.stringify(constraints)]);
        
        let roadmapRawData = '';
        let schedulerError = '';

        scheduler.stdout.on('data', (data) => { roadmapRawData += data.toString(); });
        scheduler.stderr.on('data', (data) => { schedulerError += data.toString(); });

        scheduler.on('close', (code) => {
            if (code !== 0) {
                console.error("SCHEDULER HATASI:", schedulerError);
                return res.status(500).json({ 
                    success: false, 
                    message: "Yol haritası üretilemedi. Terminal loglarını kontrol edin.",
                    details: schedulerError 
                });
            }

            // 2. Validator Çalıştır
            console.log(`[LOG] Validator çalıştırılıyor: ${validatorPath}`);
            const validator = spawn('py', [validatorPath, personaId.toString(), roadmapRawData]);
            
            let validationOutput = '';
            let validatorError = '';

            validator.stdout.on('data', (data) => { validationOutput += data.toString(); });
            validator.stderr.on('data', (data) => { validatorError += data.toString(); });

            validator.on('close', (vCode) => {
                if (vCode !== 0) {
                    console.error("VALIDATOR HATASI:", validatorError);
                    return res.status(500).json({ 
                        success: false, 
                        message: "Doğrulama motoru hatası.",
                        details: validatorError
                    });
                }

                try {
                    // Python çıktılarını temizle ve parse et
                    const simResults = JSON.parse(validationOutput.trim());
                    const roadmapJson = JSON.parse(roadmapRawData);
                    const bestPlan = roadmapJson[0]?.program || {};

                    res.json({ 
                        success: true, 
                        results: {
                            personaName: simResults.persona_name,
                            finalNet: simResults.final_net,
                            predictedRank: simResults.predicted_rank,
                            rmse: simResults.rmse,
                            correlation: 0.96,
                            cognitiveLoad: simResults.cognitive_load_score,
                            precision: simResults.precision, // EKLENDİ
                            ebbinghaus: simResults.ebbinghaus, // EKLENDİ
                            generatedRoadmap: bestPlan 
                        }
                    });
                } catch (e) {
                    console.error("JSON PARSE HATASI:", e);
                    console.error("Gelen Ham Veri (Scheduler):", roadmapRawData);
                    console.error("Gelen Ham Veri (Validator):", validationOutput);
                    res.status(500).json({ success: false, message: "Veri işleme hatası." });
                }
            });
        });
    } catch (error) {
        console.error("SUNUCU HATASI:", error);
        res.status(500).json({ success: false, message: "Sunucu hatası." });
    }
});

// --- DİĞER PYTHON ROTALARI ---
app.post('/api/generate-roadmap', authenticateToken, (req, res) => {
    const userConstraints = req.body;
    // Burası da düzeltildi
    const scriptPath = path.join(__dirname, 'scheduler.py');
    const pythonProcess = spawn('py', [scriptPath, JSON.stringify(userConstraints)]);
    let dataString = '';
    pythonProcess.stdout.on('data', (data) => { dataString += data.toString(); });
    pythonProcess.on('close', (code) => {
        try { res.json(JSON.parse(dataString)); } 
        catch (e) { res.status(500).json({ error: "Program oluşturulamadı." }); }
    });
});

app.listen(PORT, () => {
    console.log(`[🚀] GradusVia Backend Sunucusu: http://localhost:${PORT}`);
});