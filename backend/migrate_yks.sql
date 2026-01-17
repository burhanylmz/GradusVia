USE gradusvia_db;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS synthetic_personas;

CREATE TABLE synthetic_personas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    persona_name VARCHAR(255),
    tyt_scores JSON,
    ayt_scores JSON,
    target_rank INT,
    learning_coefficient FLOAT,
    daily_study_limit INT
);

-- BLOK 1: Sayısal Üst Segment (1-10)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Sayısal Derece Aday 1', '{"tur": 36, "mat": 38, "fen": 18, "sos": 17}', '{"mat": 38, "fiz": 13, "kim": 12, "bio": 12}', 1200, 0.92, 6),
('Sayısal Derece Aday 2', '{"tur": 34, "mat": 36, "fen": 17, "sos": 16}', '{"mat": 36, "fiz": 12, "kim": 11, "bio": 11}', 2500, 0.89, 7),
('Sayısal Derece Aday 3', '{"tur": 35, "mat": 37, "fen": 18, "sos": 17}', '{"mat": 37, "fiz": 13, "kim": 12, "bio": 12}', 1800, 0.91, 6),
('Sayısal Derece Aday 4', '{"tur": 33, "mat": 35, "fen": 17, "sos": 16}', '{"mat": 35, "fiz": 12, "kim": 11, "bio": 11}', 3000, 0.88, 7),
('Sayısal Derece Aday 5', '{"tur": 37, "mat": 39, "fen": 19, "sos": 18}', '{"mat": 39, "fiz": 14, "kim": 13, "bio": 13}', 800, 0.94, 5),
('Sayısal Derece Aday 6', '{"tur": 32, "mat": 34, "fen": 16, "sos": 15}', '{"mat": 34, "fiz": 11, "kim": 10, "bio": 10}', 4000, 0.86, 8),
('Sayısal Derece Aday 7', '{"tur": 36, "mat": 38, "fen": 18, "sos": 17}', '{"mat": 38, "fiz": 13, "kim": 12, "bio": 12}', 1500, 0.92, 6),
('Sayısal Derece Aday 8', '{"tur": 35, "mat": 37, "fen": 17, "sos": 17}', '{"mat": 37, "fiz": 12, "kim": 12, "bio": 11}', 2000, 0.90, 7),
('Sayısal Derece Aday 9', '{"tur": 33, "mat": 36, "fen": 17, "sos": 16}', '{"mat": 36, "fiz": 12, "kim": 11, "bio": 11}', 3500, 0.87, 8),
('Sayısal Derece Aday 10', '{"tur": 34, "mat": 37, "fen": 17, "sos": 16}', '{"mat": 37, "fiz": 12, "kim": 12, "bio": 11}', 2800, 0.89, 7);

-- BLOK 2: Sayısal Orta Segment (11-20)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Sayısal Orta 1', '{"tur": 28, "mat": 30, "fen": 14, "sos": 13}', '{"mat": 28, "fiz": 9, "kim": 8, "bio": 8}', 8000, 0.82, 5),
('Sayısal Orta 2', '{"tur": 30, "mat": 32, "fen": 15, "sos": 14}', '{"mat": 30, "fiz": 10, "kim": 9, "bio": 9}', 6000, 0.84, 6),
('Sayısal Orta 3', '{"tur": 27, "mat": 29, "fen": 13, "sos": 12}', '{"mat": 27, "fiz": 8, "kim": 8, "bio": 7}', 10000, 0.80, 5),
('Sayısal Orta 4', '{"tur": 29, "mat": 31, "fen": 14, "sos": 13}', '{"mat": 29, "fiz": 9, "kim": 9, "bio": 8}', 7000, 0.83, 6),
('Sayısal Orta 5', '{"tur": 31, "mat": 33, "fen": 15, "sos": 14}', '{"mat": 31, "fiz": 10, "kim": 9, "bio": 9}', 5000, 0.85, 6),
('Sayısal Orta 6', '{"tur": 26, "mat": 28, "fen": 13, "sos": 12}', '{"mat": 26, "fiz": 8, "kim": 7, "bio": 7}', 12000, 0.78, 4),
('Sayısal Orta 7', '{"tur": 30, "mat": 32, "fen": 15, "sos": 14}', '{"mat": 30, "fiz": 10, "kim": 9, "bio": 9}', 6500, 0.84, 6),
('Sayısal Orta 8', '{"tur": 28, "mat": 30, "fen": 14, "sos": 13}', '{"mat": 28, "fiz": 9, "kim": 8, "bio": 8}', 8500, 0.82, 5),
('Sayısal Orta 9', '{"tur": 29, "mat": 31, "fen": 14, "sos": 13}', '{"mat": 29, "fiz": 9, "kim": 9, "bio": 8}', 7500, 0.83, 6),
('Sayısal Orta 10', '{"tur": 27, "mat": 29, "fen": 13, "sos": 12}', '{"mat": 27, "fiz": 8, "kim": 8, "bio": 7}', 9500, 0.81, 5);

-- BLOK 3: Sayısal Temel Eksik (21-30)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Sayısal Temel Eksik 1', '{"tur": 22, "mat": 20, "fen": 10, "sos": 9}', '{"mat": 18, "fiz": 5, "kim": 5, "bio": 4}', 25000, 0.72, 4),
('Sayısal Temel Eksik 2', '{"tur": 24, "mat": 22, "fen": 11, "sos": 10}', '{"mat": 20, "fiz": 6, "kim": 5, "bio": 5}', 20000, 0.75, 5),
('Sayısal Temel Eksik 3', '{"tur": 20, "mat": 18, "fen": 9, "sos": 8}', '{"mat": 16, "fiz": 4, "kim": 4, "bio": 3}', 35000, 0.68, 3),
('Sayısal Temel Eksik 4', '{"tur": 23, "mat": 21, "fen": 10, "sos": 9}', '{"mat": 19, "fiz": 5, "kim": 5, "bio": 4}', 22000, 0.74, 4),
('Sayısal Temel Eksik 5', '{"tur": 26, "mat": 24, "fen": 12, "sos": 11}', '{"mat": 22, "fiz": 7, "kim": 6, "bio": 6}', 15000, 0.78, 5),
('Sayısal Temel Eksik 6', '{"tur": 19, "mat": 17, "fen": 8, "sos": 7}', '{"mat": 15, "fiz": 4, "kim": 3, "bio": 3}', 40000, 0.65, 3),
('Sayısal Temel Eksik 7', '{"tur": 25, "mat": 23, "fen": 11, "sos": 10}', '{"mat": 21, "fiz": 6, "kim": 6, "bio": 5}', 18000, 0.76, 5),
('Sayısal Temel Eksik 8', '{"tur": 21, "mat": 19, "fen": 9, "sos": 8}', '{"mat": 17, "fiz": 5, "kim": 4, "bio": 4}', 30000, 0.70, 4),
('Sayısal Temel Eksik 9', '{"tur": 27, "mat": 25, "fen": 12, "sos": 11}', '{"mat": 23, "fiz": 7, "kim": 7, "bio": 6}', 13000, 0.79, 5),
('Sayısal Temel Eksik 10', '{"tur": 23, "mat": 21, "fen": 10, "sos": 9}', '{"mat": 19, "fiz": 5, "kim": 5, "bio": 4}', 23000, 0.74, 4);

-- BLOK 4: Sayısal Motivasyon Yüksek (31-40)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Sayısal Motivasyon Yüksek 1', '{"tur": 16, "mat": 14, "fen": 7, "sos": 6}', '{"mat": 12, "fiz": 3, "kim": 3, "bio": 2}', 15000, 0.88, 8),
('Sayısal Motivasyon Yüksek 2', '{"tur": 18, "mat": 16, "fen": 8, "sos": 7}', '{"mat": 14, "fiz": 4, "kim": 3, "bio": 3}', 12000, 0.90, 9),
('Sayısal Motivasyon Yüksek 3', '{"tur": 14, "mat": 12, "fen": 6, "sos": 5}', '{"mat": 10, "fiz": 2, "kim": 2, "bio": 2}', 20000, 0.85, 7),
('Sayısal Motivasyon Yüksek 4', '{"tur": 17, "mat": 15, "fen": 7, "sos": 6}', '{"mat": 13, "fiz": 3, "kim": 3, "bio": 2}', 14000, 0.89, 8),
('Sayısal Motivasyon Yüksek 5', '{"tur": 19, "mat": 17, "fen": 8, "sos": 7}', '{"mat": 15, "fiz": 4, "kim": 4, "bio": 3}', 10000, 0.91, 10),
('Sayısal Motivasyon Yüksek 6', '{"tur": 15, "mat": 13, "fen": 6, "sos": 5}', '{"mat": 11, "fiz": 3, "kim": 2, "bio": 2}', 18000, 0.86, 7),
('Sayısal Motivasyon Yüksek 7', '{"tur": 20, "mat": 18, "fen": 9, "sos": 8}', '{"mat": 16, "fiz": 4, "kim": 4, "bio": 3}', 8000, 0.92, 9),
('Sayısal Motivasyon Yüksek 8', '{"tur": 17, "mat": 15, "fen": 7, "sos": 6}', '{"mat": 13, "fiz": 3, "kim": 3, "bio": 2}', 13000, 0.88, 8),
('Sayısal Motivasyon Yüksek 9', '{"tur": 18, "mat": 16, "fen": 8, "sos": 7}', '{"mat": 14, "fiz": 4, "kim": 3, "bio": 3}', 11000, 0.90, 9),
('Sayısal Motivasyon Yüksek 10', '{"tur": 16, "mat": 14, "fen": 7, "sos": 6}', '{"mat": 12, "fiz": 3, "kim": 3, "bio": 2}', 16000, 0.87, 8);

-- BLOK 5: Eşit Ağırlık Hukuk Hedefleyen (41-50)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('EA Hukuk Hedefleyen 1', '{"tur": 36, "mat": 34, "fen": 16, "sos": 17}', '{"mat": 32, "edb": 22, "tar1": 9, "cog1": 5}', 3000, 0.90, 7),
('EA Hukuk Hedefleyen 2', '{"tur": 34, "mat": 32, "fen": 15, "sos": 16}', '{"mat": 30, "edb": 20, "tar1": 8, "cog1": 5}', 5000, 0.87, 8),
('EA Hukuk Hedefleyen 3', '{"tur": 37, "mat": 35, "fen": 17, "sos": 18}', '{"mat": 33, "edb": 23, "tar1": 9, "cog1": 6}', 2000, 0.92, 6),
('EA Hukuk Hedefleyen 4', '{"tur": 35, "mat": 33, "fen": 16, "sos": 17}', '{"mat": 31, "edb": 21, "tar1": 8, "cog1": 5}', 4000, 0.89, 7),
('EA Hukuk Hedefleyen 5', '{"tur": 38, "mat": 36, "fen": 18, "sos": 18}', '{"mat": 34, "edb": 23, "tar1": 9, "cog1": 6}', 1500, 0.93, 6),
('EA Hukuk Hedefleyen 6', '{"tur": 33, "mat": 31, "fen": 15, "sos": 16}', '{"mat": 29, "edb": 19, "tar1": 8, "cog1": 5}', 6000, 0.86, 8),
('EA Hukuk Hedefleyen 7', '{"tur": 36, "mat": 34, "fen": 16, "sos": 17}', '{"mat": 32, "edb": 22, "tar1": 9, "cog1": 5}', 3500, 0.90, 7),
('EA Hukuk Hedefleyen 8', '{"tur": 35, "mat": 33, "fen": 16, "sos": 17}', '{"mat": 31, "edb": 21, "tar1": 8, "cog1": 5}', 4500, 0.88, 7),
('EA Hukuk Hedefleyen 9', '{"tur": 37, "mat": 35, "fen": 17, "sos": 18}', '{"mat": 33, "edb": 22, "tar1": 9, "cog1": 6}', 2500, 0.91, 6),
('EA Hukuk Hedefleyen 10', '{"tur": 34, "mat": 32, "fen": 15, "sos": 16}', '{"mat": 30, "edb": 20, "tar1": 8, "cog1": 5}', 5500, 0.87, 8);

-- BLOK 6: Eşit Ağırlık Orta (51-60)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('EA Orta 1', '{"tur": 30, "mat": 26, "fen": 12, "sos": 14}', '{"mat": 24, "edb": 18, "tar1": 7, "cog1": 4}', 12000, 0.80, 5),
('EA Orta 2', '{"tur": 32, "mat": 28, "fen": 13, "sos": 15}', '{"mat": 26, "edb": 19, "tar1": 7, "cog1": 4}', 9000, 0.83, 6),
('EA Orta 3', '{"tur": 29, "mat": 25, "fen": 12, "sos": 13}', '{"mat": 23, "edb": 17, "tar1": 6, "cog1": 4}', 15000, 0.78, 4),
('EA Orta 4', '{"tur": 31, "mat": 27, "fen": 13, "sos": 14}', '{"mat": 25, "edb": 18, "tar1": 7, "cog1": 4}', 11000, 0.81, 5),
('EA Orta 5', '{"tur": 33, "mat": 29, "fen": 14, "sos": 15}', '{"mat": 27, "edb": 20, "tar1": 8, "cog1": 5}', 8000, 0.84, 6),
('EA Orta 6', '{"tur": 28, "mat": 24, "fen": 11, "sos": 13}', '{"mat": 22, "edb": 16, "tar1": 6, "cog1": 3}', 18000, 0.76, 4),
('EA Orta 7', '{"tur": 32, "mat": 28, "fen": 13, "sos": 15}', '{"mat": 26, "edb": 19, "tar1": 7, "cog1": 4}', 10000, 0.82, 5),
('EA Orta 8', '{"tur": 30, "mat": 26, "fen": 12, "sos": 14}', '{"mat": 24, "edb": 18, "tar1": 7, "cog1": 4}', 13000, 0.80, 5),
('EA Orta 9', '{"tur": 31, "mat": 27, "fen": 13, "sos": 14}', '{"mat": 25, "edb": 18, "tar1": 7, "cog1": 4}', 11500, 0.81, 5),
('EA Orta 10', '{"tur": 29, "mat": 25, "fen": 12, "sos": 13}', '{"mat": 23, "edb": 17, "tar1": 6, "cog1": 4}', 16000, 0.77, 4);

-- BLOK 7: EA Matematik Odaklı (61-70)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('EA Mat Odaklı 1', '{"tur": 30, "mat": 32, "fen": 14, "sos": 14}', '{"mat": 30, "edb": 18, "tar1": 7, "cog1": 4}', 7000, 0.85, 6),
('EA Mat Odaklı 2', '{"tur": 32, "mat": 34, "fen": 15, "sos": 15}', '{"mat": 32, "edb": 19, "tar1": 8, "cog1": 5}', 5000, 0.87, 7),
('EA Mat Odaklı 3', '{"tur": 28, "mat": 30, "fen": 13, "sos": 13}', '{"mat": 28, "edb": 17, "tar1": 6, "cog1": 4}', 10000, 0.82, 5),
('EA Mat Odaklı 4', '{"tur": 31, "mat": 33, "fen": 14, "sos": 14}', '{"mat": 31, "edb": 18, "tar1": 7, "cog1": 4}', 6000, 0.86, 6),
('EA Mat Odaklı 5', '{"tur": 33, "mat": 35, "fen": 16, "sos": 15}', '{"mat": 33, "edb": 20, "tar1": 8, "cog1": 5}', 4000, 0.88, 7),
('EA Mat Odaklı 6', '{"tur": 27, "mat": 29, "fen": 12, "sos": 13}', '{"mat": 27, "edb": 16, "tar1": 6, "cog1": 3}', 12000, 0.80, 5),
('EA Mat Odaklı 7', '{"tur": 32, "mat": 34, "fen": 15, "sos": 15}', '{"mat": 32, "edb": 19, "tar1": 8, "cog1": 5}', 5500, 0.87, 7),
('EA Mat Odaklı 8', '{"tur": 29, "mat": 31, "fen": 13, "sos": 14}', '{"mat": 29, "edb": 17, "tar1": 7, "cog1": 4}', 8500, 0.83, 6),
('EA Mat Odaklı 9', '{"tur": 31, "mat": 33, "fen": 14, "sos": 14}', '{"mat": 31, "edb": 18, "tar1": 7, "cog1": 4}', 6500, 0.86, 6),
('EA Mat Odaklı 10', '{"tur": 28, "mat": 30, "fen": 13, "sos": 13}', '{"mat": 28, "edb": 17, "tar1": 6, "cog1": 4}', 11000, 0.81, 5);

-- BLOK 8: Sözel Üst Segment (71-80)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Sözel Derece 1', '{"tur": 38, "mat": 30, "fen": 14, "sos": 18}', '{"edb": 22, "tar1": 9, "cog1": 6, "tar2": 10, "cog2": 10, "fls": 11, "din": 5}', 2000, 0.91, 6),
('Sözel Derece 2', '{"tur": 36, "mat": 28, "fen": 13, "sos": 17}', '{"edb": 20, "tar1": 8, "cog1": 5, "tar2": 9, "cog2": 9, "fls": 10, "din": 5}', 3500, 0.88, 7),
('Sözel Derece 3', '{"tur": 39, "mat": 31, "fen": 15, "sos": 19}', '{"edb": 23, "tar1": 9, "cog1": 6, "tar2": 10, "cog2": 10, "fls": 11, "din": 6}', 1500, 0.92, 6),
('Sözel Derece 4', '{"tur": 37, "mat": 29, "fen": 14, "sos": 18}', '{"edb": 21, "tar1": 9, "cog1": 5, "tar2": 9, "cog2": 9, "fls": 10, "din": 5}', 2800, 0.90, 7),
('Sözel Derece 5', '{"tur": 40, "mat": 32, "fen": 15, "sos": 19}', '{"edb": 24, "tar1": 10, "cog1": 6, "tar2": 11, "cog2": 11, "fls": 12, "din": 6}', 1000, 0.94, 5),
('Sözel Derece 6', '{"tur": 35, "mat": 27, "fen": 12, "sos": 17}', '{"edb": 19, "tar1": 8, "cog1": 5, "tar2": 8, "cog2": 8, "fls": 9, "din": 4}', 4500, 0.86, 8),
('Sözel Derece 7', '{"tur": 38, "mat": 30, "fen": 14, "sos": 18}', '{"edb": 22, "tar1": 9, "cog1": 6, "tar2": 10, "cog2": 10, "fls": 11, "din": 5}', 2200, 0.91, 6),
('Sözel Derece 8', '{"tur": 37, "mat": 29, "fen": 14, "sos": 18}', '{"edb": 21, "tar1": 9, "cog1": 5, "tar2": 9, "cog2": 9, "fls": 10, "din": 5}', 3000, 0.89, 7),
('Sözel Derece 9', '{"tur": 36, "mat": 28, "fen": 13, "sos": 17}', '{"edb": 20, "tar1": 8, "cog1": 5, "tar2": 9, "cog2": 9, "fls": 10, "din": 5}', 3800, 0.87, 7),
('Sözel Derece 10', '{"tur": 39, "mat": 31, "fen": 15, "sos": 19}', '{"edb": 23, "tar1": 9, "cog1": 6, "tar2": 10, "cog2": 10, "fls": 11, "din": 6}', 1800, 0.92, 6);

-- BLOK 9: Dil Odaklı & Sözel Orta (81-90)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Dil Odaklı 1', '{"tur": 36, "mat": 20, "fen": 9, "sos": 14}', '{"ydil": 70}', 5000, 0.85, 6),
('Dil Odaklı 2', '{"tur": 37, "mat": 22, "fen": 10, "sos": 15}', '{"ydil": 72}', 4000, 0.87, 7),
('Sözel Orta 3', '{"tur": 33, "mat": 23, "fen": 11, "sos": 15}', '{"edb": 18, "tar1": 7, "cog1": 4, "tar2": 7, "cog2": 7, "fls": 8, "din": 4}', 7000, 0.83, 5),
('Dil Odaklı 3', '{"tur": 36, "mat": 21, "fen": 10, "sos": 14}', '{"ydil": 70}', 4500, 0.86, 6),
('Sözel Orta 4', '{"tur": 35, "mat": 25, "fen": 12, "sos": 16}', '{"edb": 19, "tar1": 8, "cog1": 5, "tar2": 8, "cog2": 8, "fls": 9, "din": 4}', 5500, 0.85, 6),
('Dil Odaklı 4', '{"tur": 35, "mat": 19, "fen": 9, "sos": 13}', '{"ydil": 68}', 6000, 0.84, 6),
('Sözel Orta 5', '{"tur": 34, "mat": 24, "fen": 11, "sos": 16}', '{"edb": 19, "tar1": 7, "cog1": 5, "tar2": 8, "cog2": 8, "fls": 9, "din": 4}', 6500, 0.84, 6),
('Dil Odaklı 5', '{"tur": 38, "mat": 23, "fen": 11, "sos": 15}', '{"ydil": 74}', 3500, 0.88, 7),
('Sözel Orta 1', '{"tur": 32, "mat": 22, "fen": 10, "sos": 15}', '{"edb": 18, "tar1": 7, "cog1": 4, "tar2": 7, "cog2": 7, "fls": 8, "din": 4}', 8000, 0.82, 5),
('Sözel Orta 2', '{"tur": 34, "mat": 24, "fen": 11, "sos": 16}', '{"edb": 19, "tar1": 7, "cog1": 5, "tar2": 8, "cog2": 8, "fls": 9, "din": 4}', 6000, 0.84, 6);

-- BLOK 10: Karışık Profiller (91-100)
INSERT INTO synthetic_personas (persona_name, tyt_scores, ayt_scores, target_rank, learning_coefficient, daily_study_limit) VALUES
('Dengeli Gelişim 1', '{"tur": 28, "mat": 27, "fen": 13, "sos": 13}', '{"mat": 25, "fiz": 7, "kim": 7, "bio": 6}', 10000, 0.81, 5),
('Temel Güçlü 1', '{"tur": 26, "mat": 22, "fen": 11, "sos": 12}', '{"mat": 20, "fiz": 5, "kim": 5, "bio": 4}', 18000, 0.76, 4),
('Hızlı Öğrenen 1', '{"tur": 20, "mat": 17, "fen": 8, "sos": 9}', '{"mat": 15, "fiz": 4, "kim": 3, "bio": 3}', 8000, 0.93, 10),
('Yavaş İstikrarlı 1', '{"tur": 32, "mat": 30, "fen": 14, "sos": 15}', '{"mat": 28, "fiz": 9, "kim": 8, "bio": 8}', 12000, 0.72, 4),
('Dengeli Gelişim 2', '{"tur": 29, "mat": 28, "fen": 13, "sos": 14}', '{"mat": 26, "fiz": 8, "kim": 7, "bio": 7}', 9000, 0.82, 5),
('Temel Güçlü 2', '{"tur": 27, "mat": 24, "fen": 12, "sos": 13}', '{"mat": 22, "fiz": 6, "kim": 6, "bio": 5}', 15000, 0.78, 5),
('Hızlı Öğrenen 2', '{"tur": 18, "mat": 14, "fen": 7, "sos": 8}', '{"mat": 12, "fiz": 3, "kim": 2, "bio": 2}', 5000, 0.95, 12),
('Yavaş İstikrarlı 2', '{"tur": 34, "mat": 32, "fen": 15, "sos": 16}', '{"mat": 30, "fiz": 10, "kim": 9, "bio": 9}', 10000, 0.74, 4),
('Potansiyel Yüksek 1', '{"tur": 14, "mat": 10, "fen": 5, "sos": 6}', '{"mat": 8, "fiz": 2, "kim": 1, "bio": 1}', 3000, 0.98, 14),
('Hedef Odaklı 1', '{"tur": 30, "mat": 26, "fen": 12, "sos": 14}', '{"mat": 24, "fiz": 7, "kim": 7, "bio": 6}', 7500, 0.83, 6);
