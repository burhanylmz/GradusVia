import mysql.connector
import json
import sys
import codecs
import validation_engine 
import scheduler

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

def run_comparative_analysis():
    print("--- GRADUSVIA ÖNCESİ vs SONRASI ANALİZİ ---")
    print("100 Sentetik Persona İçin Karşılaştırmalı Test Başlatılıyor...\n")

    cursor.execute("SELECT * FROM synthetic_personas")
    personas = cursor.fetchall()
    
    if not personas:
        print("HATA: Veritabanında persona bulunamadı!")
        sys.exit(1)

    results = {
        "summary": {
            "total_students": 0,
            "avg_rmse_improvement": 0,
            "avg_net_increase": 0,
            "avg_precision_improvement": 0,
            "avg_retention_improvement": 0
        },
        "details": []
    }
    
    sim_engine = validation_engine.GradusViaSimulation()
    
    total_rmse_imp = 0
    total_net_inc = 0
    total_prec_imp = 0
    total_ret_imp = 0
    count = 0

    for idx, p in enumerate(personas):
        try:
            # 1. PERSONA KISITLARI
            constraints = {
                "weekly_hours": 24,
                "daily_max_hours": p.get('daily_study_limit', 4),
                "selected_topics": {
                    "Matematik": ["Trigonometri", "Logaritma", "Türev"],
                    "Fizik": ["Kuvvet", "Enerji", "Elektrik"],
                    "Kimya": ["Modern Atom", "Gazlar"],
                    "Biyoloji": ["Sistemler"]
                }
            }
            
            # Algoritma Nesnesi
            ga = scheduler.StudyScheduleGA(json.dumps(constraints))
            
            # --- SENARYO A: GELENEKSEL (MANUEL) ÇALIŞMA ---
            # Rastgele, optimize edilmemiş bir program (Random Schedule)
            manual_plan = ga.create_genome() 
            manual_wrapper = json.dumps([{"program": manual_plan}])
            
            res_manual = sim_engine.run_simulation(p['id'], manual_wrapper, mode="manual")
            
            # --- SENARYO B: YAPAY ZEKA DESTEKLİ ÇALIŞMA ---
            # Genetik Algoritma ile optimize edilmiş program
            best_plan_data = ga.run()
            ai_plan = best_plan_data[0]['program'] if best_plan_data else {}
            ai_wrapper = json.dumps([{"program": ai_plan}])
            
            res_ai = sim_engine.run_simulation(p['id'], ai_wrapper, mode="ai")
            
            if res_manual['success'] and res_ai['success']:
                # Karşılaştırma Metrikleri
                rmse_imp = ((res_manual['rmse'] - res_ai['rmse']) / res_manual['rmse']) * 100
                net_inc = res_ai['final_net'] - res_manual['final_net']
                prec_imp = ((res_ai['precision'] - res_manual['precision']) / res_manual['precision']) * 100 if res_manual['precision'] > 0 else 0
                
                # Ebbinghaus (Retention) Improvement
                # Ebbinghaus skorunun artması, unutmanın azaldığı, akılda kalıcılığın arttığı anlamına gelir
                ret_imp = ((res_ai['ebbinghaus'] - res_manual['ebbinghaus']) / res_manual['ebbinghaus']) * 100 if res_manual['ebbinghaus'] > 0 else 0

                count += 1
                total_rmse_imp += rmse_imp
                total_net_inc += net_inc
                total_prec_imp += prec_imp
                total_ret_imp += ret_imp
                
                results["details"].append({
                    "id": p['id'],
                    "name": p['persona_name'],
                    "manual_net": res_manual['final_net'],
                    "ai_net": res_ai['final_net'],
                    "net_gain": round(net_inc, 2),
                    "manual_rmse": res_manual['rmse'],
                    "ai_rmse": res_ai['rmse'],
                    "rmse_improvement_pct": round(rmse_imp, 2)
                })

                if idx % 10 == 0:
                    print(f"[{idx}%] Karşılaştırma tamamlandı...")

        except Exception as e:
            print(f"Hata Persona {p['id']}: {e}")

    # ORTALAMALAR
    if count > 0:
        results["summary"]["total_students"] = count
        results["summary"]["avg_rmse_improvement"] = round(total_rmse_imp / count, 2)
        results["summary"]["avg_net_increase"] = round(total_net_inc / count, 2)
        results["summary"]["avg_precision_improvement"] = round(total_prec_imp / count, 2)
        results["summary"]["avg_retention_improvement"] = round(total_ret_imp / count, 2)
        
        print("\n" + "="*50)
        print("   ÖNCESİ vs SONRASI ANALİZ RAPORU   ")
        print("="*50)
        print(f"Analiz Edilen: {count} Öğrenci")
        print(f"Hedef Sapma (RMSE) İyileşmesi:     %{results['summary']['avg_rmse_improvement']} (Daha az sapma)")
        print(f"Ortalama Net Artışı:               +{results['summary']['avg_net_increase']} Net")
        print(f"Kaynak İsabeti (Precision) Artışı: %{results['summary']['avg_precision_improvement']}")
        print(f"Akılda Tutma (Retention) Artışı:   %{results['summary']['avg_retention_improvement']}")
        print("="*50)
        
        # Sonuçları Kaydet
        with open("comparison_report.json", "w", encoding='utf-8') as f:
            json.dump(results, f, indent=4, ensure_ascii=False)
            print("Rapor kaydedildi: comparison_report.json")

if __name__ == "__main__":
    run_comparative_analysis()
