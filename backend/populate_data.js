const mysql = require('mysql2/promise');

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'abc2003',
    database: 'gradusvia_db',
    port: 3306,
    multipleStatements: true
};

const populateData = async () => {
    let connection;
    try {
        console.log('🔌 Veritabanına bağlanılıyor...');
        connection = await mysql.createConnection(dbConfig);
        console.log('✅ Bağlantı başarılı.');

        // 1. LITERARY BENCHMARKS TABLOSU
        console.log('🔨 literary_benchmarks tablosu hazırlanıyor...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS literary_benchmarks (
                id INT AUTO_INCREMENT PRIMARY KEY,
                source_type VARCHAR(50),
                metric_key VARCHAR(100),
                metric_value FLOAT,
                description VARCHAR(255),
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        `);
        
        // Önce temizle
        await connection.query('TRUNCATE TABLE literary_benchmarks');

        const benchmarksSql = `
        INSERT INTO literary_benchmarks (source_type, metric_key, metric_value, description) VALUES
        -- 2020
        ('OSYM', 'tyt_mat_avg_net_2020', 5.12, 'YKS 2020 TYT Matematik net ortalaması'),
        ('OSYM', 'tyt_mat_std_dev_2020', 7.85, 'YKS 2020 TYT Matematik standart sapma'),
        ('OSYM', 'tyt_turkce_avg_net_2020', 18.7, 'YKS 2020 TYT Türkçe net ortalaması'),
        ('OSYM', 'tyt_turkce_std_dev_2020', 8.2, 'YKS 2020 TYT Türkçe standart sapma'),
        ('OSYM', 'tyt_sosyal_avg_net_2020', 6.3, 'YKS 2020 TYT Sosyal Bilimler net ortalaması'),
        ('OSYM', 'tyt_fen_avg_net_2020', 3.8, 'YKS 2020 TYT Fen Bilimleri net ortalaması'),
        ('OSYM', 'ayt_mat_avg_net_2020', 4.2, 'YKS 2020 AYT Matematik net ortalaması'),
        ('OSYM', 'ayt_fizik_avg_net_2020', 2.1, 'YKS 2020 AYT Fizik net ortalaması'),
        ('OSYM', 'ayt_kimya_avg_net_2020', 2.8, 'YKS 2020 AYT Kimya net ortalaması'),
        ('OSYM', 'ayt_biyoloji_avg_net_2020', 3.4, 'YKS 2020 AYT Biyoloji net ortalaması'),
        ('OSYM', 'ayt_edebiyat_avg_net_2020', 7.5, 'YKS 2020 AYT Edebiyat net ortalaması'),
        ('OSYM', 'ayt_cografya1_avg_net_2020', 4.2, 'YKS 2020 AYT Coğrafya-1 net ortalaması'),
        ('OSYM', 'ydt_ingilizce_avg_net_2020', 15.8, 'YKS 2020 YDT İngilizce net ortalaması'),
        ('TUIK', 'edu_success_rate_2020', 0.65, '2020 Üniversite yerleşme başarı oranı'),

        -- 2021
        ('OSYM', 'tyt_mat_avg_net_2021', 5.32, 'YKS 2021 TYT Matematik net ortalaması'),
        ('OSYM', 'tyt_mat_std_dev_2021', 7.65, 'YKS 2021 TYT Matematik standart sapma'),
        ('OSYM', 'tyt_turkce_avg_net_2021', 19.0, 'YKS 2021 TYT Türkçe net ortalaması'),
        ('OSYM', 'tyt_turkce_std_dev_2021', 8.1, 'YKS 2021 TYT Türkçe standart sapma'),
        ('OSYM', 'tyt_sosyal_avg_net_2021', 6.5, 'YKS 2021 TYT Sosyal Bilimler net ortalaması'),
        ('OSYM', 'tyt_fen_avg_net_2021', 4.0, 'YKS 2021 TYT Fen Bilimleri net ortalaması'),
        ('OSYM', 'ayt_mat_avg_net_2021', 4.4, 'YKS 2021 AYT Matematik net ortalaması'),
        ('OSYM', 'ayt_fizik_avg_net_2021', 2.3, 'YKS 2021 AYT Fizik net ortalaması'),
        ('OSYM', 'ayt_kimya_avg_net_2021', 3.0, 'YKS 2021 AYT Kimya net ortalaması'),
        ('OSYM', 'ayt_biyoloji_avg_net_2021', 3.6, 'YKS 2021 AYT Biyoloji net ortalaması'),
        ('OSYM', 'ayt_edebiyat_avg_net_2021', 7.7, 'YKS 2021 AYT Edebiyat net ortalaması'),
        ('OSYM', 'ayt_cografya1_avg_net_2021', 4.3, 'YKS 2021 AYT Coğrafya-1 net ortalaması'),
        ('OSYM', 'ydt_ingilizce_avg_net_2021', 16.2, 'YKS 2021 YDT İngilizce net ortalaması'),
        ('TUIK', 'edu_success_rate_2021', 0.66, '2021 Üniversite yerleşme başarı oranı'),

        -- 2022
        ('OSYM', 'tyt_mat_avg_net_2022', 5.48, 'YKS 2022 TYT Matematik net ortalaması'),
        ('OSYM', 'tyt_mat_std_dev_2022', 7.55, 'YKS 2022 TYT Matematik standart sapma'),
        ('OSYM', 'tyt_turkce_avg_net_2022', 19.3, 'YKS 2022 TYT Türkçe net ortalaması'),
        ('OSYM', 'tyt_turkce_std_dev_2022', 8.0, 'YKS 2022 TYT Türkçe standart sapma'),
        ('OSYM', 'tyt_sosyal_avg_net_2022', 6.7, 'YKS 2022 TYT Sosyal Bilimler net ortalaması'),
        ('OSYM', 'tyt_fen_avg_net_2022', 4.2, 'YKS 2022 TYT Fen Bilimleri net ortalaması'),
        ('OSYM', 'ayt_mat_avg_net_2022', 4.6, 'YKS 2022 AYT Matematik net ortalaması'),
        ('OSYM', 'ayt_fizik_avg_net_2022', 2.4, 'YKS 2022 AYT Fizik net ortalaması'),
        ('OSYM', 'ayt_kimya_avg_net_2022', 3.1, 'YKS 2022 AYT Kimya net ortalaması'),
        ('OSYM', 'ayt_biyoloji_avg_net_2022', 3.7, 'YKS 2022 AYT Biyoloji net ortalaması'),
        ('OSYM', 'ayt_edebiyat_avg_net_2022', 7.9, 'YKS 2022 AYT Edebiyat net ortalaması'),
        ('OSYM', 'ayt_cografya1_avg_net_2022', 4.4, 'YKS 2022 AYT Coğrafya-1 net ortalaması'),
        ('OSYM', 'ydt_ingilizce_avg_net_2022', 16.5, 'YKS 2022 YDT İngilizce net ortalaması'),
        ('TUIK', 'edu_success_rate_2022', 0.67, '2022 Üniversite yerleşme başarı oranı'),

        -- 2023
        ('OSYM', 'tyt_mat_avg_net_2023', 5.58, 'YKS 2023 TYT Matematik net ortalaması'),
        ('OSYM', 'tyt_mat_std_dev_2023', 7.48, 'YKS 2023 TYT Matematik standart sapma'),
        ('OSYM', 'tyt_turkce_avg_net_2023', 19.4, 'YKS 2023 TYT Türkçe net ortalaması'),
        ('OSYM', 'tyt_turkce_std_dev_2023', 7.9, 'YKS 2023 TYT Türkçe standart sapma'),
        ('OSYM', 'tyt_sosyal_avg_net_2023', 6.8, 'YKS 2023 TYT Sosyal Bilimler net ortalaması'),
        ('OSYM', 'tyt_fen_avg_net_2023', 4.3, 'YKS 2023 TYT Fen Bilimleri net ortalaması'),
        ('OSYM', 'ayt_mat_avg_net_2023', 4.8, 'YKS 2023 AYT Matematik net ortalaması'),
        ('OSYM', 'ayt_fizik_avg_net_2023', 2.5, 'YKS 2023 AYT Fizik net ortalaması'),
        ('OSYM', 'ayt_kimya_avg_net_2023', 3.2, 'YKS 2023 AYT Kimya net ortalaması'),
        ('OSYM', 'ayt_biyoloji_avg_net_2023', 3.8, 'YKS 2023 AYT Biyoloji net ortalaması'),
        ('OSYM', 'ayt_edebiyat_avg_net_2023', 8.1, 'YKS 2023 AYT Edebiyat net ortalaması'),
        ('OSYM', 'ayt_cografya1_avg_net_2023', 4.5, 'YKS 2023 AYT Coğrafya-1 net ortalaması'),
        ('OSYM', 'ydt_ingilizce_avg_net_2023', 16.8, 'YKS 2023 YDT İngilizce net ortalaması'),
        ('TUIK', 'edu_success_rate_2023', 0.675, '2023 Üniversite yerleşme başarı oranı'),

        -- 2024
        ('OSYM', 'tyt_mat_avg_net_2024', 5.64, 'YKS 2024 TYT Matematik net ortalaması'),
        ('OSYM', 'tyt_mat_std_dev_2024', 7.42, 'YKS 2024 TYT Matematik standart sapma'),
        ('OSYM', 'tyt_turkce_avg_net_2024', 19.5, 'YKS 2024 TYT Türkçe net ortalaması'),
        ('OSYM', 'tyt_turkce_std_dev_2024', 7.8, 'YKS 2024 TYT Türkçe standart sapma'),
        ('OSYM', 'tyt_sosyal_avg_net_2024', 6.9, 'YKS 2024 TYT Sosyal Bilimler net ortalaması'),
        ('OSYM', 'tyt_fen_avg_net_2024', 4.4, 'YKS 2024 TYT Fen Bilimleri net ortalaması'),
        ('OSYM', 'ayt_mat_avg_net_2024', 5.0, 'YKS 2024 AYT Matematik net ortalaması'),
        ('OSYM', 'ayt_fizik_avg_net_2024', 2.6, 'YKS 2024 AYT Fizik net ortalaması'),
        ('OSYM', 'ayt_kimya_avg_net_2024', 3.3, 'YKS 2024 AYT Kimya net ortalaması'),
        ('OSYM', 'ayt_biyoloji_avg_net_2024', 3.9, 'YKS 2024 AYT Biyoloji net ortalaması'),
        ('OSYM', 'ayt_edebiyat_avg_net_2024', 8.2, 'YKS 2024 AYT Edebiyat net ortalaması'),
        ('OSYM', 'ayt_cografya1_avg_net_2024', 4.6, 'YKS 2024 AYT Coğrafya-1 net ortalaması'),
        ('OSYM', 'ydt_ingilizce_avg_net_2024', 17.0, 'YKS 2024 YDT İngilizce net ortalaması'),
        ('TUIK', 'edu_success_rate_2024', 0.68, '2024 Üniversite yerleşme başarı oranı');
        `;

        await connection.query(benchmarksSql);
        console.log('✅ literary_benchmarks verileri eklendi.');


        // 2. SYNTHETIC PERSONAS TABLOSU
        console.log('🔨 synthetic_personas tablosu güncelleniyor (Full Veri)...');
        
        // FK Hatasını önlemek için kontrolü kapat
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');
        await connection.query('TRUNCATE TABLE synthetic_personas'); 
        await connection.query('TRUNCATE TABLE validation_logs'); // Bağlı tabloyu da temizle
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');

        // Blok Blok Ekleme
        const personasSql = `
        INSERT INTO synthetic_personas (persona_name, initial_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
        -- BLOK 1: Sayısal Üst Segment (1-10)
        ('Sayısal Derece Aday 1', '{"mat": 38, "fen": 36, "tur": 32, "sos": 28}', 1200, 0.92, 6),
        ('Sayısal Derece Aday 2', '{"mat": 35, "fen": 34, "tur": 30, "sos": 26}', 2500, 0.89, 7),
        ('Sayısal Derece Aday 3', '{"mat": 37, "fen": 35, "tur": 31, "sos": 27}', 1800, 0.91, 6),
        ('Sayısal Derece Aday 4', '{"mat": 36, "fen": 33, "tur": 29, "sos": 25}', 3000, 0.88, 7),
        ('Sayısal Derece Aday 5', '{"mat": 39, "fen": 37, "tur": 33, "sos": 29}', 800, 0.94, 5),
        ('Sayısal Derece Aday 6', '{"mat": 34, "fen": 32, "tur": 28, "sos": 24}', 4000, 0.86, 8),
        ('Sayısal Derece Aday 7', '{"mat": 38, "fen": 36, "tur": 32, "sos": 28}', 1500, 0.92, 6),
        ('Sayısal Derece Aday 8', '{"mat": 37, "fen": 35, "tur": 31, "sos": 27}', 2000, 0.90, 7),
        ('Sayısal Derece Aday 9', '{"mat": 35, "fen": 33, "tur": 30, "sos": 26}', 3500, 0.87, 8),
        ('Sayısal Derece Aday 10', '{"mat": 36, "fen": 34, "tur": 29, "sos": 25}', 2800, 0.89, 7),

        -- BLOK 2: Sayısal Orta Segment (11-20)
        ('Sayısal Orta 1', '{"mat": 28, "fen": 26, "tur": 24, "sos": 20}', 8000, 0.82, 5),
        ('Sayısal Orta 2', '{"mat": 30, "fen": 28, "tur": 26, "sos": 22}', 6000, 0.84, 6),
        ('Sayısal Orta 3', '{"mat": 27, "fen": 25, "tur": 23, "sos": 19}', 10000, 0.80, 5),
        ('Sayısal Orta 4', '{"mat": 29, "fen": 27, "tur": 25, "sos": 21}', 7000, 0.83, 6),
        ('Sayısal Orta 5', '{"mat": 31, "fen": 29, "tur": 27, "sos": 23}', 5000, 0.85, 6),
        ('Sayısal Orta 6', '{"mat": 26, "fen": 24, "tur": 22, "sos": 18}', 12000, 0.78, 4),
        ('Sayısal Orta 7', '{"mat": 30, "fen": 28, "tur": 26, "sos": 22}', 6500, 0.84, 6),
        ('Sayısal Orta 8', '{"mat": 28, "fen": 26, "tur": 24, "sos": 20}', 8500, 0.82, 5),
        ('Sayısal Orta 9', '{"mat": 29, "fen": 27, "tur": 25, "sos": 21}', 7500, 0.83, 6),
        ('Sayısal Orta 10', '{"mat": 27, "fen": 25, "tur": 23, "sos": 19}', 9500, 0.81, 5),

        -- BLOK 3: Sayısal Temel Eksik (21-30)
        ('Sayısal Temel Eksik 1', '{"mat": 18, "fen": 16, "tur": 20, "sos": 15}', 25000, 0.72, 4),
        ('Sayısal Temel Eksik 2', '{"mat": 20, "fen": 18, "tur": 22, "sos": 17}', 20000, 0.75, 5),
        ('Sayısal Temel Eksik 3', '{"mat": 16, "fen": 14, "tur": 18, "sos": 13}', 35000, 0.68, 3),
        ('Sayısal Temel Eksik 4', '{"mat": 19, "fen": 17, "tur": 21, "sos": 16}', 22000, 0.74, 4),
        ('Sayısal Temel Eksik 5', '{"mat": 22, "fen": 20, "tur": 24, "sos": 19}', 15000, 0.78, 5),
        ('Sayısal Temel Eksik 6', '{"mat": 15, "fen": 13, "tur": 17, "sos": 12}', 40000, 0.65, 3),
        ('Sayısal Temel Eksik 7', '{"mat": 21, "fen": 19, "tur": 23, "sos": 18}', 18000, 0.76, 5),
        ('Sayısal Temel Eksik 8', '{"mat": 17, "fen": 15, "tur": 19, "sos": 14}', 30000, 0.70, 4),
        ('Sayısal Temel Eksik 9', '{"mat": 23, "fen": 21, "tur": 25, "sos": 20}', 13000, 0.79, 5),
        ('Sayısal Temel Eksik 10', '{"mat": 19, "fen": 17, "tur": 21, "sos": 16}', 23000, 0.74, 4),

        -- BLOK 4: Sayısal Motivasyon Yüksek (31-40)
        ('Sayısal Motivasyon Yüksek 1', '{"mat": 12, "fen": 10, "tur": 15, "sos": 8}', 15000, 0.88, 8),
        ('Sayısal Motivasyon Yüksek 2', '{"mat": 14, "fen": 12, "tur": 17, "sos": 10}', 12000, 0.90, 9),
        ('Sayısal Motivasyon Yüksek 3', '{"mat": 10, "fen": 8, "tur": 13, "sos": 6}', 20000, 0.85, 7),
        ('Sayısal Motivasyon Yüksek 4', '{"mat": 13, "fen": 11, "tur": 16, "sos": 9}', 14000, 0.89, 8),
        ('Sayısal Motivasyon Yüksek 5', '{"mat": 15, "fen": 13, "tur": 18, "sos": 11}', 10000, 0.91, 10),
        ('Sayısal Motivasyon Yüksek 6', '{"mat": 11, "fen": 9, "tur": 14, "sos": 7}', 18000, 0.86, 7),
        ('Sayısal Motivasyon Yüksek 7', '{"mat": 16, "fen": 14, "tur": 19, "sos": 12}', 8000, 0.92, 9),
        ('Sayısal Motivasyon Yüksek 8', '{"mat": 13, "fen": 11, "tur": 16, "sos": 9}', 13000, 0.89, 8),
        ('Sayısal Motivasyon Yüksek 9', '{"mat": 14, "fen": 12, "tur": 17, "sos": 10}', 11000, 0.90, 9),
        ('Sayısal Motivasyon Yüksek 10', '{"mat": 12, "fen": 10, "tur": 15, "sos": 8}', 16000, 0.87, 8),

        -- BLOK 5: Eşit Ağırlık Hukuk Hedefleyen (41-50)
        ('EA Hukuk Hedefleyen 1', '{"mat": 32, "fen": 28, "tur": 36, "sos": 34}', 3000, 0.90, 7),
        ('EA Hukuk Hedefleyen 2', '{"mat": 30, "fen": 26, "tur": 34, "sos": 32}', 5000, 0.87, 8),
        ('EA Hukuk Hedefleyen 3', '{"mat": 33, "fen": 29, "tur": 37, "sos": 35}', 2000, 0.92, 6),
        ('EA Hukuk Hedefleyen 4', '{"mat": 31, "fen": 27, "tur": 35, "sos": 33}', 4000, 0.89, 7),
        ('EA Hukuk Hedefleyen 5', '{"mat": 34, "fen": 30, "tur": 38, "sos": 36}', 1500, 0.93, 6),
        ('EA Hukuk Hedefleyen 6', '{"mat": 29, "fen": 25, "tur": 33, "sos": 31}', 6000, 0.86, 8),
        ('EA Hukuk Hedefleyen 7', '{"mat": 32, "fen": 28, "tur": 36, "sos": 34}', 3500, 0.90, 7),
        ('EA Hukuk Hedefleyen 8', '{"mat": 31, "fen": 27, "tur": 35, "sos": 33}', 4500, 0.88, 7),
        ('EA Hukuk Hedefleyen 9', '{"mat": 33, "fen": 29, "tur": 37, "sos": 35}', 2500, 0.91, 6),
        ('EA Hukuk Hedefleyen 10', '{"mat": 30, "fen": 26, "tur": 34, "sos": 32}', 5500, 0.87, 8),

        -- BLOK 6: Eşit Ağırlık Orta (51-60)
        ('EA Orta 1', '{"mat": 24, "fen": 20, "tur": 28, "sos": 26}', 12000, 0.80, 5),
        ('EA Orta 2', '{"mat": 26, "fen": 22, "tur": 30, "sos": 28}', 9000, 0.83, 6),
        ('EA Orta 3', '{"mat": 23, "fen": 19, "tur": 27, "sos": 25}', 15000, 0.78, 4),
        ('EA Orta 4', '{"mat": 25, "fen": 21, "tur": 29, "sos": 27}', 11000, 0.81, 5),
        ('EA Orta 5', '{"mat": 27, "fen": 23, "tur": 31, "sos": 29}', 8000, 0.84, 6),
        ('EA Orta 6', '{"mat": 22, "fen": 18, "tur": 26, "sos": 24}', 18000, 0.76, 4),
        ('EA Orta 7', '{"mat": 26, "fen": 22, "tur": 30, "sos": 28}', 10000, 0.82, 5),
        ('EA Orta 8', '{"mat": 24, "fen": 20, "tur": 28, "sos": 26}', 13000, 0.80, 5),
        ('EA Orta 9', '{"mat": 25, "fen": 21, "tur": 29, "sos": 27}', 11500, 0.81, 5),
        ('EA Orta 10', '{"mat": 23, "fen": 19, "tur": 27, "sos": 25}', 16000, 0.77, 4),

        -- BLOK 7: EA Matematik Odaklı (61-70)
        ('EA Mat Odaklı 1', '{"mat": 30, "fen": 24, "tur": 28, "sos": 26}', 7000, 0.85, 6),
        ('EA Mat Odaklı 2', '{"mat": 32, "fen": 26, "tur": 30, "sos": 28}', 5000, 0.87, 7),
        ('EA Mat Odaklı 3', '{"mat": 28, "fen": 22, "tur": 26, "sos": 24}', 10000, 0.82, 5),
        ('EA Mat Odaklı 4', '{"mat": 31, "fen": 25, "tur": 29, "sos": 27}', 6000, 0.86, 6),
        ('EA Mat Odaklı 5', '{"mat": 33, "fen": 27, "tur": 31, "sos": 29}', 4000, 0.88, 7),
        ('EA Mat Odaklı 6', '{"mat": 27, "fen": 21, "tur": 25, "sos": 23}', 12000, 0.80, 5),
        ('EA Mat Odaklı 7', '{"mat": 32, "fen": 26, "tur": 30, "sos": 28}', 5500, 0.87, 7),
        ('EA Mat Odaklı 8', '{"mat": 29, "fen": 23, "tur": 27, "sos": 25}', 8500, 0.83, 6),
        ('EA Mat Odaklı 9', '{"mat": 31, "fen": 25, "tur": 29, "sos": 27}', 6500, 0.86, 6),
        ('EA Mat Odaklı 10', '{"mat": 28, "fen": 22, "tur": 26, "sos": 24}', 11000, 0.81, 5),

        -- BLOK 8: Sözel Üst Segment (71-80)
        ('Sözel Derece 1', '{"mat": 28, "fen": 24, "tur": 38, "sos": 36}', 2000, 0.91, 6),
        ('Sözel Derece 2', '{"mat": 26, "fen": 22, "tur": 36, "sos": 34}', 3500, 0.88, 7),
        ('Sözel Derece 3', '{"mat": 29, "fen": 25, "tur": 39, "sos": 37}', 1500, 0.92, 6),
        ('Sözel Derece 4', '{"mat": 27, "fen": 23, "tur": 37, "sos": 35}', 2800, 0.90, 7),
        ('Sözel Derece 5', '{"mat": 30, "fen": 26, "tur": 40, "sos": 38}', 1000, 0.94, 5),
        ('Sözel Derece 6', '{"mat": 25, "fen": 21, "tur": 35, "sos": 33}', 4500, 0.86, 8),
        ('Sözel Derece 7', '{"mat": 28, "fen": 24, "tur": 38, "sos": 36}', 2200, 0.91, 6),
        ('Sözel Derece 8', '{"mat": 27, "fen": 23, "tur": 37, "sos": 35}', 3000, 0.89, 7),
        ('Sözel Derece 9', '{"mat": 26, "fen": 22, "tur": 36, "sos": 34}', 3800, 0.87, 7),
        ('Sözel Derece 10', '{"mat": 29, "fen": 25, "tur": 39, "sos": 37}', 1800, 0.92, 6),

        -- BLOK 9: Sözel Orta & Dil (81-90)
        ('Sözel Orta 1', '{"mat": 20, "fen": 16, "tur": 30, "sos": 28}', 8000, 0.82, 5),
        ('Sözel Orta 2', '{"mat": 22, "fen": 18, "tur": 32, "sos": 30}', 6000, 0.84, 6),
        ('Dil Odaklı 1', '{"mat": 18, "fen": 14, "tur": 34, "sos": 26}', 5000, 0.85, 6),
        ('Dil Odaklı 2', '{"mat": 20, "fen": 16, "tur": 36, "sos": 28}', 4000, 0.87, 7),
        ('Sözel Orta 3', '{"mat": 21, "fen": 17, "tur": 31, "sos": 29}', 7000, 0.83, 5),
        ('Dil Odaklı 3', '{"mat": 19, "fen": 15, "tur": 35, "sos": 27}', 4500, 0.86, 6),
        ('Sözel Orta 4', '{"mat": 23, "fen": 19, "tur": 33, "sos": 31}', 5500, 0.85, 6),
        ('Dil Odaklı 4', '{"mat": 17, "fen": 13, "tur": 33, "sos": 25}', 6000, 0.84, 6),
        ('Sözel Orta 5', '{"mat": 22, "fen": 18, "tur": 32, "sos": 30}', 6500, 0.84, 6),
        ('Dil Odaklı 5', '{"mat": 21, "fen": 17, "tur": 37, "sos": 29}', 3500, 0.88, 7),

        -- BLOK 10: Karışık Profiller (91-100)
        ('Dengeli Gelişim 1', '{"mat": 25, "fen": 23, "tur": 27, "sos": 25}', 10000, 0.81, 5),
        ('Temel Güçlü 1', '{"mat": 20, "fen": 18, "tur": 24, "sos": 22}', 18000, 0.76, 4),
        ('Hızlı Öğrenen 1', '{"mat": 15, "fen": 13, "tur": 19, "sos": 17}', 8000, 0.93, 10),
        ('Yavaş İstikrarlı 1', '{"mat": 28, "fen": 26, "tur": 30, "sos": 28}', 12000, 0.72, 4),
        ('Dengeli Gelişim 2', '{"mat": 26, "fen": 24, "tur": 28, "sos": 26}', 9000, 0.82, 5),
        ('Temel Güçlü 2', '{"mat": 22, "fen": 20, "tur": 26, "sos": 24}', 15000, 0.78, 5),
        ('Hızlı Öğrenen 2', '{"mat": 12, "fen": 10, "tur": 16, "sos": 14}', 5000, 0.95, 12),
        ('Yavaş İstikrarlı 2', '{"mat": 30, "fen": 28, "tur": 32, "sos": 30}', 10000, 0.74, 4),
        ('Potansiyel Yüksek 1', '{"mat": 8, "fen": 6, "tur": 12, "sos": 10}', 3000, 0.98, 14),
        ('Hedef Odaklı 1', '{"mat": 24, "fen": 22, "tur": 28, "sos": 26}', 7500, 0.83, 6);
        `;

        await connection.query(personasSql);
        console.log('✅ 100 Adet Sentetik Persona başarıyla eklendi.');

    } catch (error) {
        console.error('❌ HATA:', error);
    } finally {
        if (connection) await connection.end();
        console.log('🔌 Bağlantı kapatıldı.');
    }
};

populateData();
