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

[cite_start]Bu proje, **TÜBİTAK 1002-A Hızlı Destek Programı** kapsamında desteklenmektedir[cite: 2].

Geleneksel eğitim platformları (LMS), öğrencilere sadece statik içerik sunar. Ancak her öğrencinin öğrenme hızı, dikkat süresi ve yaşam kısıtları farklıdır. **YKS-AI**, öğrenciyi akademik metriklerin ötesinde; [cite_start]**unutma eğrisi**, **bilişsel yük** ve **günlük rutinler** üzerinden modelleyen otonom bir "Eğitim Koçu"dur[cite: 10, 12, 13].

[cite_start]Proje, literatürde **"Karar Yorgunluğu" (Decision Fatigue)** olarak bilinen problemi çözmek için kaynak bağımsız (resource-agnostic) bir yapı sunar[cite: 31, 37].

---

## ✨ Temel Özellikler

### 🧠 1. Dinamik Çizelgeleme Motoru (CSP)
Sistem, öğrencinin programı aksadığında (hastalık, motivasyon kaybı vb.) tüm planı "sıfırlamak" yerine; kalan zaman ve konu ağırlıklarına göre matematiksel olarak **Rebalancing (Yeniden Dengeleme)** yapar.
* [cite_start]**Teknoloji:** Constraint Satisfaction Problem (CSP) algoritmaları[cite: 11, 34].
* [cite_start]**Özgünlük:** Statik şablonlar yerine saniyeler içinde yeni rota hesaplama[cite: 35].

### 🎯 2. Hibrit Tavsiye Sistemi (RecSys)
"Hangi kaynağı çözmeliyim?" sorusuna veriye dayalı yanıt verir.
* [cite_start]**Algoritma:** İçerik Tabanlı (Content-Based) + İşbirlikçi Filtreleme (Collaborative Filtering)[cite: 38].
* [cite_start]**Soğuk Başlangıç:** Yeni kullanıcılar için demografik benzerlik analizi[cite: 38].

### 🎮 3. Oyunlaştırma ve Sosyal Kütüphane
Yalnızlık hissini ve motivasyon kaybını önlemek için sosyal öğrenme dinamikleri.
* [cite_start]**Sanal Kütüphane:** Aynı konuyu çalışan öğrencilerin dijital eşleşmesi[cite: 43].
* [cite_start]**NLP Asistan:** Tükenmişlik (Burnout) riskine karşı "Well-being" uyarıları[cite: 41].

---

## 🏗️ Sistem Mimarisi

Proje, 3 katmanlı (Veri, AI, Arayüz) bir mimari üzerine kurulmuştur. [cite_start]Veri toplama sürecinde **HuggingFace** ve **YouTube API** kullanılarak zenginleştirilmiş veri setleri işlenir[cite: 68].


---

## 🛠️ Teknolojiler

| Alan | Teknoloji | Kullanım Amacı |
| :--- | :--- | :--- |
| **Yapay Zeka** | Python, Scikit-learn, TensorFlow | [cite_start]NCF Modeli, Random Forest, Naive Bayes [cite: 81, 82] |
| **Optimizasyon** | Genetic Algorithms | [cite_start]Çizelgeleme için Genetik Algoritma (GA) katmanı [cite: 88] |
| **Backend** | Node.js / Python Flask | [cite_start]API Servisleri ve İş Mantığı [cite: 156] |
| **Frontend** | React / React Native | [cite_start]Web ve Mobil Arayüzler [cite: 156] |
| **Veritabanı** | MySQL | [cite_start]İlişkisel Veri ve Kullanıcı Logları [cite: 154] |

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
cd GradusVia

---

## 👥 Ekip

Bu proje, **TÜBİTAK 1002-A** kapsamında aşağıdaki ekip tarafından geliştirilmiştir:

* **[Burhan Yılmaz](https://github.com/burhanylmz)
* **[Arda Uzun](https://github.com/uzunarda)