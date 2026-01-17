const mysql = require('mysql2/promise');

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'abc2003',
    database: 'gradusvia_db',
    port: 3306,
    multipleStatements: true // Çoklu sorgu için gerekli
};

const setupDatabase = async () => {
    let connection;
    try {
        console.log('🔌 Veritabanına bağlanılıyor...');
        connection = await mysql.createConnection(dbConfig);
        console.log('✅ Bağlantı başarılı.');

        const schemaSql = `
        CREATE TABLE IF NOT EXISTS synthetic_personas (
          id INT AUTO_INCREMENT PRIMARY KEY,
          persona_name VARCHAR(100) NOT NULL,
          initial_scores JSON NOT NULL, 
          target_rank INT NOT NULL,
          daily_study_limit INT DEFAULT 6, 
          learning_coefficient FLOAT DEFAULT 0.85, 
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS validation_logs (
          id INT AUTO_INCREMENT PRIMARY KEY,
          persona_id INT,
          final_net FLOAT,
          predicted_rank INT,
          cognitive_load INT,
          simulation_date DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (persona_id) REFERENCES synthetic_personas(id) ON DELETE CASCADE
        );
        `;

        console.log('🔨 Tablolar oluşturuluyor...');
        await connection.query(schemaSql);
        console.log('✅ Tablolar oluşturuldu (synthetic_personas, validation_logs).');

        // Örnek Veri Kontrolü ve Ekleme
        const [rows] = await connection.execute('SELECT COUNT(*) as count FROM synthetic_personas');
        
        if (rows[0].count === 0) {
            console.log('📝 Örnek veriler ekleniyor...');
            const samplePersonas = [
                {
                    name: 'Ahmet Yılmaz (Derece Öğrencisi)',
                    scores: JSON.stringify({ mat: 35, tur: 35, fen: 15, sos: 15 }),
                    rank: 1000,
                    limit: 8,
                    coeff: 0.95
                },
                {
                    name: 'Zeynep Demir (Ortalama Üstü)',
                    scores: JSON.stringify({ mat: 20, tur: 30, fen: 10, sos: 10 }),
                    rank: 50000,
                    limit: 6,
                    coeff: 0.85
                },
                {
                    name: 'Mehmet Öztürk (Temel Seviye)',
                    scores: JSON.stringify({ mat: 5, tur: 20, fen: 2, sos: 10 }),
                    rank: 200000,
                    limit: 4,
                    coeff: 0.70
                }
            ];

            for (const p of samplePersonas) {
                await connection.execute(
                    'INSERT INTO synthetic_personas (persona_name, initial_scores, target_rank, daily_study_limit, learning_coefficient) VALUES (?, ?, ?, ?, ?)',
                    [p.name, p.scores, p.rank, p.limit, p.coeff]
                );
            }
            console.log('✅ 3 adet örnek persona eklendi.');
        } else {
            console.log('ℹ️ Tabloda zaten veri var, örnek veri eklenmedi.');
        }

    } catch (error) {
        console.error('❌ HATA:', error);
    } finally {
        if (connection) await connection.end();
        console.log('🔌 Bağlantı kapatıldı.');
    }
};

setupDatabase();
