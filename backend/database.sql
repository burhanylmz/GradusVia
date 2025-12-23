-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: gradusvia_db
-- ------------------------------------------------------
-- Server version	8.0.36

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `content_data`
--

DROP TABLE IF EXISTS `content_data`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `content_data` (
  `id` int NOT NULL AUTO_INCREMENT,
  `resource_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Kitap adı, video başlığı vb.',
  `subject` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Ders veya konu alanı (Örn: TYT-FEN, AYT-Matematik)',
  `resource_type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Kaynak türü (Örn: Kitap, Video, Soru Bankası)',
  `difficulty` varchar(15) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `link` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Kaynağın URL adresi veya detaylı açıklaması',
  `created_by` int DEFAULT NULL COMMENT 'Bu veriyi giren Admin kullanıcısının IDsi',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `created_by` (`created_by`),
  KEY `idx_subject_difficulty` (`subject`,`difficulty`),
  CONSTRAINT `content_data_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `content_data`
--

LOCK TABLES `content_data` WRITE;
/*!40000 ALTER TABLE `content_data` DISABLE KEYS */;
INSERT INTO `content_data` VALUES (1,'Acil Yayınları - AYT Matematiğin İlacı Soru Bankası','AYT-Matematik','Kitap','Çok Kolay','https://www.kitapyurdu.com/kitap/ayt-matematigin-ilaci-soru-bankasi/596541.html',1,'2025-11-09 18:13:06'),(2,'Bilgi Sarmal AYT Matematik Soru Bankası','AYT-Matematik','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-ayt-matematik-soru-bankasi-bilgi-sarmal-yayinlari/682220.html',1,'2025-11-09 18:13:06'),(3,'ÜçDörtBeş (345) Yayınları AYT Matematik Soru Bankası','AYT-Matematik','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-ayt-matematik-soru-bankasi-ucdortbes-yayinlari/683108.html',1,'2025-11-09 18:13:06'),(4,'Orijinal Yayınları AYT Matematik Soru Bankası','AYT-Matematik','Kitap','Zor','https://www.kitapyurdu.com/kitap/2025-ayt-matematik-soru-bankasi-orijinal-yayinlari/683935.html',1,'2025-11-09 18:13:06'),(5,'3D Yayınları AYT Matematik Soru Bankası','AYT-Matematik','Kitap','Zor','https://www.kitapyurdu.com/kitap/2025-ayt-matematik-tamami-video-cozumlu-soru-bankasi-3d-yayinlari/683216.html',1,'2025-11-09 18:13:06'),(6,'Apotemi Yayınları - Limit, Türev, İntegral Fasikülleri','AYT-Matematik','Ders Notu','Zor','https://www.kitapyurdu.com/kitap/apotemi-yayinlari-limit-turev-integral-fasikulleri-soru-bankasi-set-2025/686375.html',1,'2025-11-09 18:13:06'),(7,'Eyüp B. (KR Akademi) - AYT Matematik','AYT-Matematik','Video','Zor','https://www.youtube.com/@EyupB',1,'2025-11-09 18:13:06'),(8,'Limit Yayınları - Kronometre Paragraf Soru Bankası','TYT-Türkçe','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-tyt-kronometre-paragraf-soru-bankasi-limit-yayinlari/683679.html',1,'2025-11-09 18:13:06'),(9,'3D TYT Türkçe Soru Bankası','TYT-Türkçe','Kitap','Zor','https://www.kitapyurdu.com/kitap/2025-tyt-turkce-tamami-video-cozumlu-soru-bankasi-3d-yayinlari/683215.html',1,'2025-11-09 18:13:06'),(10,'Benim Hocam - TYT Türkçe Video Ders Defteri (Kadir Gümüş)','TYT-Türkçe','Ders Notu','Kolay','https://www.kitapyurdu.com/kitap/2025-tyt-turkce-video-ders-defteri-benim-hocam-yayinlari/684814.html',1,'2025-11-09 18:13:06'),(11,'Bilgi Sarmal TYT Fen Bilimleri Soru Bankası','TYT-Fen','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-tyt-fen-bilimleri-soru-bankasi-bilgi-sarmal-yayinlari/682219.html',1,'2025-11-09 18:13:06'),(12,'3D Yayınları - Simülasyon TYT Fen Bilimleri Denemeleri','TYT-Fen','Deneme','Zor','https://www.kitapyurdu.com/kitap/2025-tyt-fen-bilimleri-20-deneme-3d-yayinlari/683218.html',1,'2025-11-09 18:13:06'),(13,'Acil Yayınları - TYT Fen Bilimleri İlacı Soru Bankası','TYT-Fen','Kitap','Çok Kolay','https://www.kitapyurdu.com/kitap/tyt-fen-bilimleri-ilaci-soru-bankasi-acil-yayinlari/632128.html',1,'2025-11-09 18:13:06'),(14,'Bilgi Sarmal AYT Fizik Soru Bankası','AYT-Fizik','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-ayt-fizik-soru-bankasi-bilgi-sarmal-yayinlari/682221.html',1,'2025-11-09 18:13:06'),(15,'3D AYT Fizik Soru Bankası','AYT-Fizik','Kitap','Zor','https://www.kitapyurdu.com/kitap/2025-ayt-fizik-tamami-video-cozumlu-soru-bankasi-3d-yayinlari/683222.html',1,'2025-11-09 18:13:06'),(16,'Aydın Yayınları AYT Kimya Soru Bankası','AYT-Kimya','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-ayt-kimya-soru-bankasi-aydin-yayinlari/684033.html',1,'2025-11-09 18:13:06'),(17,'Biyotik Yayınları AYT Biyoloji Soru Bankası','AYT-Biyoloji','Kitap','Orta','https://www.kitapyurdu.com/kitap/2025-ayt-biyoloji-soru-bankasi-biyotik-yayinlari/686738.html',1,'2025-11-09 18:13:06');
/*!40000 ALTER TABLE `content_data` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ad` varchar(100) NOT NULL,
  `soyad` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `sifre` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `subscription_plan` varchar(50) NOT NULL DEFAULT 'Free',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_UNIQUE` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'ARDA CAN','UZUN','ardauzunchannel@gmail.com','$2a$10$Pt7olmzybbx1ekyo.CtYW.7z9iG.9jjVYpQ0suN7luzqLM0uMubMq','2025-11-05 15:46:31','Admin'),(2,'MEHMET','KARGA','mehmetkarga@gmail.com','$2a$10$KnGFYge3i6xPc91MM1MrpeJT7oBZ9osWaHa6T0Os.fMouNvseCpmO','2025-11-07 20:40:50','Free'),(3,'OKAN','BURUK','okanburuk@gmail.com','$2a$10$a512VImvCXMVAndpXfBiwu5DlzXC.CO2QlUZdk/FA9yVzP8x44U/2','2025-11-07 20:42:32','Free'),(4,'GRADUS','VIA','katabasis@gmail.com','$2a$10$4tmpQQk6LgPuWYtnfSF8Muo4ya1H8.5cgAUmCfnfNcmmkofojx0BS','2025-11-07 20:45:28','Free');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-23 17:07:59
