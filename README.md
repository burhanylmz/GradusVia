<div align="center">

# 🎓 YKS-AI: Veri Odaklı Hibrit Tavsiye & Dinamik Rehberlik Sistemi

[![TÜBİTAK](https://img.shields.io/badge/Destek-TÜBİTAK%201002--A-red?style=for-the-badge&logo=turkey)](https://tubitak.gov.tr)
[![Python](https://img.shields.io/badge/AI%20Core-Python%203.9%2B-blue?style=for-the-badge&logo=python)](https://www.python.org/)
[![React](https://img.shields.io/badge/Frontend-React%20Native-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](http://makeapullrequest.com)

**Kısıt Tatmin Problemi (CSP) ve Nöral İşbirlikçi Filtreleme (NCF) tabanlı, öğrencilerin bilişsel süreçlerini modelleyen yeni nesil Zeki Öğretim Sistemi (ITS).**

</div>

---

## 📖 Proje Hakkında

Bu proje, **TÜBİTAK 1002-A Hızlı Destek Programı** kapsamında desteklenmektedir.

Geleneksel eğitim platformları (LMS), öğrencilere sadece statik içerik sunar. Ancak her öğrencinin öğrenme hızı, dikkat süresi ve yaşam kısıtları farklıdır. **YKS-AI**, öğrenciyi akademik metriklerin ötesinde; **unutma eğrisi**, **bilişsel yük** ve **günlük rutinler** üzerinden modelleyen otonom bir "Eğitim Koçu"dur.

Proje, literatürde **"Karar Yorgunluğu" (Decision Fatigue)** olarak bilinen problemi çözmek için kaynak bağımsız (resource-agnostic) bir yapı sunar.

---

## ✨ Temel Özellikler

### 🧠 1. Dinamik Çizelgeleme Motoru (CSP)
Sistem, öğrencinin programı aksadığında (hastalık, motivasyon kaybı vb.) tüm planı "sıfırlamak" yerine; kalan zaman ve konu ağırlıklarına göre matematiksel olarak **Rebalancing (Yeniden Dengeleme)** yapar.
* **Teknoloji:** Constraint Satisfaction Problem (CSP) algoritmaları.
* **Özgünlük:** Statik şablonlar yerine saniyeler içinde yeni rota hesaplama.

### 🎯 2. Hibrit Tavsiye Sistemi (RecSys)
"Hangi kaynağı çözmeliyim?" sorusuna veriye dayalı yanıt verir.
* **Algoritma:** İçerik Tabanlı (Content-Based) + İşbirlikçi Filtreleme (Collaborative Filtering).
* **Soğuk Başlangıç:** Yeni kullanıcılar için demografik benzerlik analizi.

### 🎮 3. Oyunlaştırma ve Sosyal Kütüphane
Yalnızlık hissini ve motivasyon kaybını önlemek için sosyal öğrenme dinamikleri.
* **Sanal Kütüphane:** Aynı konuyu çalışan öğrencilerin dijital eşleşmesi.
* **NLP Asistan:** Tükenmişlik (Burnout) riskine karşı "Well-being" uyarıları.

---

## 🏗️ Sistem Mimarisi

Proje, 3 katmanlı (Veri, AI, Arayüz) bir mimari üzerine kurulmuştur. Veri toplama sürecinde **HuggingFace** ve **YouTube API** kullanılarak zenginleştirilmiş veri setleri işlenir.


---

## 🛠️ Teknolojiler

| Alan | Teknoloji | Kullanım Amacı |
| :--- | :--- | :--- |
| **Yapay Zeka** | Python, Scikit-learn, TensorFlow | NCF Modeli, Random Forest, Naive Bayes |
| **Optimizasyon** | Genetic Algorithms | Çizelgeleme için Genetik Algoritma (GA) katmanı  |
| **Backend** | Node.js / Python Flask | API Servisleri ve İş Mantığı |
| **Frontend** | React / React Native | Web ve Mobil Arayüzler |
| **Veritabanı** | MySQL | İlişkisel Veri ve Kullanıcı Logları |

---

## 👥 Ekip

Bu proje, **TÜBİTAK 1002-A** kapsamında aşağıdaki ekip tarafından geliştirilmiştir:

* **[Burhan Yılmaz](https://github.com/burhanylmz)
* **[Arda Uzun](https://github.com/uzunarda)

---

## 🚀 Kurulum ve Kullanım

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### Gereksinimler
* Python 3.9+
* Node.js 16+
* MySQL Server

### Adım 1: Repoyu Klonlayın
```bash
git clone [https://github.com/burhanylmz/GradusVia.git](https://github.com/burhanylmz/GradusVia.git)
cd GradusVia;