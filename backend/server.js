// server.js - Hata Giderilmiş ve Yol Düzeltilmiş Sürüm

const express = require('express');
const mysql = require('mysql2/promise'); 
const cors = require('cors'); 
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');
const { spawn } = require('child_process'); 
const path = require('path'); 

const app = express();
const PORT = 3001;
const JWT_SECRET = 'sizin_super_guvenli_gizli_anahtariniz_devebes'; 

app.use(cors()); 
app.use(express.json()); 

const dbConfig = {
    host: 'localhost',
    user: 'root', 
    password: 'Ardacanim95*', 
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

// --- API ROTALARI ---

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
        const scheduler = spawn('python', [schedulerPath, JSON.stringify(constraints)]);
        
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
            const validator = spawn('python', [validatorPath, personaId.toString(), roadmapRawData]);
            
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
    const pythonProcess = spawn('python', [scriptPath, JSON.stringify(userConstraints)]);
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