import mysql.connector
import json
import sys
import codecs
import validation_engine 
import scheduler # Genetik Algoritma Eklendi

# Windows için UTF-8 Zorlaması
if sys.stdout.encoding != 'utf-8':
    sys.stdout.reconfigure(encoding='utf-8')
try:
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="abc2003", 
        database="gradusvia_db"
    )
    cursor = db.cursor(dictionary=True)
except Exception as e:
    print(f"Veritabanı bağlantı hatası: {e}")
    sys.exit(1)

def run_batch_validation():
    print("--- GRADUSVIA TOPLU DOĞRULAMA MOTORU ---")
    print("100 Sentetik Persona Analiz Ediliyor...\n")

    # Tüm personaları çek
    cursor.execute("SELECT * FROM synthetic_personas")
    personas = cursor.fetchall()
    
    if not personas:
        print("HATA: Veritabanında persona bulunamadı!")
        sys.exit(1)

    total_rmse = 0
    total_precision = 0
    total_ebbinghaus = 0
    total_cognitive_load = 0
    success_count = 0
    
    sim_engine = validation_engine.GradusViaSimulation()

    for idx, p in enumerate(personas):
        # Her biri için simülasyon çalıştır
        # Not: Scheduler verisi (roadmap) opsiyonel, engine kendi içinde hallediyor
        try:
            # 1. GERÇEK SCHEDULER (GENETİK ALGORİTMA) ÇALIŞTIR
            # Her öğrenci için kendi kısıtlarına göre algoritmayı çalıştırıyoruz.
            constraints = {
                "weekly_hours": 24, # Varsayılan
                "daily_max_hours": p.get('daily_study_limit', 4),
                "selected_topics": {
                    "Matematik": ["Türev", "İntegral", "Limit"],
                    "Fizik": ["Atışlar", "Dinamik"],
                    "Kimya": ["Gazlar"],
                    "Biyoloji": ["Sistemler"],
                    "Türkçe": ["Paragraf"],
                    "Geometri": ["Üçgen"]
                }
            }
            
            # Algoritmayı çağır
            ga = scheduler.StudyScheduleGA(json.dumps(constraints))
            best_plan_data = ga.run() # [{program: ..., score: ...}]
            
            # En iyi programı al
            real_plan = best_plan_data[0]['program'] if best_plan_data else {}
            
            # 2. DOĞRULAMA MOTORUNA GÖNDER
            plan_wrapper = [{"program": real_plan}]
            
            result = sim_engine.run_simulation(p['id'], json.dumps(plan_wrapper))
            
            if result['success']:
                total_rmse += float(result['rmse'])
                total_precision += float(result['precision'])
                total_ebbinghaus += float(result['ebbinghaus'])
                total_cognitive_load += int(result['cognitive_load_score'])
                success_count += 1
                
                # İlerleme çubuğu
                if idx % 10 == 0:
                    print(f"[{idx}%] Tamamlandı...")
                    
        except Exception as e:
            print(f"Persona {p['id']} hatası: {e}")

    if success_count == 0:
        print("Hiçbir simülasyon başarılı olamadı.")
        return

    # ORTALAMALAR
    avg_rmse = total_rmse / success_count
    avg_precision = total_precision / success_count
    avg_ebbinghaus = total_ebbinghaus / success_count
    avg_load = total_cognitive_load / success_count

    print("\n" + "="*40)
    print("   SONUÇ RAPORU (TÜBİTAK ÖZETİ)   ")
    print("="*40)
    print(f"Analiz Edilen Profil: {success_count} Adet")
    print("-" * 30)
    print(f"Ortalama RMSE (Sapma):    {avg_rmse:.2f}  (Hedef: 15-25)")
    print(f"Ortalama Precision@k:     {avg_precision:.2f}  (Hedef: 0.75+)")
    print(f"Ortalama Ebbinghaus Skor: {avg_ebbinghaus:.2f}  (Hedef: 0.80+)")
    print(f"Ortalama Bilişsel Yük:    {avg_load:.1f}   (Hedef: 40-70)")
    print("="*40)
    
    # JSON Çıktısı (Okuması kolay olsun diye)
    final_data = {
        "count": success_count,
        "rmse": avg_rmse,
        "precision": avg_precision,
        "ebbinghaus": avg_ebbinghaus,
        "load": avg_load
    }
    with open("final_results.json", "w") as f:
        json.dump(final_data, f)

if __name__ == "__main__":
    run_batch_validation()
