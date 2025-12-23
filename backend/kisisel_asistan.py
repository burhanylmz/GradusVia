# Dosya Adı: kisisel_asistan.py
import os
import sys
import json
import random 
import mysql.connector 
from mysql.connector import Error
from google import genai
from google.genai import types
from flask import Flask, request, jsonify
from flask_cors import CORS
import re
import traceback
from datetime import datetime

# --- MODÜLER IMPORT ---
# Scheduler.py dosyasını import ediyoruz.
# Eğer "Module not found" derse, bulunduğumuz dizini path'e ekliyoruz:
try:
    from scheduler import StudyScheduleGA
except ImportError:
    sys.path.append(os.path.dirname(os.path.abspath(__file__)))
    from scheduler import StudyScheduleGA

# --- KULLANICI AYARLARI ---
GEMINI_API_KEY = ""
MYSQL_HOST = "localhost"   
MYSQL_DATABASE = "gradusvia_db" 
MYSQL_USER = "root" 
MYSQL_PASSWORD = "" 
TARGET_TABLE = 'content_data'
# ----------------------------------------

app = Flask(__name__)
# CORS: Frontend portuna izin ver
CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5173"]}}) 

def get_db_connection():
    try:
        conn = mysql.connector.connect(
            host=MYSQL_HOST,
            database=MYSQL_DATABASE,
            user=MYSQL_USER,
            password=MYSQL_PASSWORD
        )
        return conn
    except Error as e:
        print(f"MySQL Bağlantı Hatası: {e}")
        return None

# ====================================================
#  ASİSTAN & KAYNAK ÖNERİSİ FONKSİYONLARI
# ====================================================

def istegin_amacini_siniflandir(kullanici_metni: str) -> str:
    try:
        client = genai.Client(api_key=GEMINI_API_KEY.strip())
        sistem_talimati = "Aşağıdaki kullanıcı isteğini analiz et ve sadece tek bir kelime ile amacını sınıflandır. Etiketler: KAYNAK_ISTEGI, SOHBET_SORU. Çıktı SADECE ETİKET olmalıdır."
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=kullanici_metni,
            config=types.GenerateContentConfig(system_instruction=sistem_talimati, temperature=0.0)
        )
        return response.text.strip().upper() 
    except Exception as e:
        print(f"[HATA] Sınıflandırma başarısız: {e}")
        return "SOHBET_SORU"

def kullanici_istegini_analiz_et(kullanici_metni: str) -> dict:
    try:
        client = genai.Client(api_key=GEMINI_API_KEY.strip())
        sistem_talimati = """Sen, kullanıcıların eğitim hedeflerini analiz eden bir yapay zekasın. Çıktın SADECE JSON olmalı."""
        prompt = f"YENİ KULLANICI İSTEĞİ: {kullanici_metni}. Format: {{'alan': 'yks', 'konu': '...', 'seviye': '...', 'hedef_kaynak': '...'}}"
        
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=types.GenerateContentConfig(system_instruction=sistem_talimati, temperature=0.0)
        )
        
        raw_text = response.text.strip()
        json_match = re.search(r'\{.*\}', raw_text, re.DOTALL)
        if not json_match: return {"hata": "Format hatalı."}
        return json.loads(json_match.group(0).strip())
    except Exception as e:
        return {"hata": f"API hatası: {e}"}

def seviye_donusturucu(seviye_str: str) -> str:
    seviye_str = str(seviye_str).lower().strip()
    if seviye_str in ["çok kolay", "cok kolay"]: return "Çok Kolay"
    if seviye_str in ["kolay", "baslangic"]: return "Kolay"
    if seviye_str == "orta": return "Orta"
    if seviye_str == "zor": return "Zor"
    if seviye_str in ["çok zor"]: return "Çok Zor"
    return "bilinmiyor"

def tur_donusturucu(tur_str: str, stil_str: str) -> str:
    tur_str = str(tur_str).lower().strip()
    if tur_str in ["kitap", "soru bankası", "soru"]: return "Kitap"
    if tur_str in ["video", "youtube"]: return "Video"
    if tur_str in ["ders notu", "pdf"]: return "Ders Notu"
    if tur_str == "deneme": return "Deneme"
    return "bilinmiyor"

def kendi_algoritmaniz(analiz_sonucu: dict) -> dict:
    ham_konu = analiz_sonucu.get("konu", "bilinmiyor")
    ham_seviye = analiz_sonucu.get("seviye", "bilinmiyor")
    ham_tur = analiz_sonucu.get("hedef_kaynak", "bilinmiyor")
    
    konu_sql = "bilinmiyor"
    if ham_konu != "bilinmiyor": konu_sql = ham_konu.replace(" ", "-") 
        
    tur_sql = tur_donusturucu(ham_tur, "")
    seviye_sql = seviye_donusturucu(ham_seviye)

    if konu_sql == "bilinmiyor": return {"soru": "Hangi dersten kaynak arıyorsun?"}
    
    where_clauses = ["subject = %s"]
    params = [konu_sql]
    
    if tur_sql != "bilinmiyor":
        where_clauses.append("resource_type = %s")
        params.append(tur_sql)
        
    query = f"SELECT * FROM {TARGET_TABLE} WHERE " + " AND ".join(where_clauses)
    
    conn = get_db_connection()
    adaylar = []
    if conn:
        try:
            cursor = conn.cursor(dictionary=True)
            cursor.execute(query, tuple(params))
            adaylar = cursor.fetchall()
        except Error: pass
        finally: conn.close()

    if adaylar: return random.choice(adaylar)
    return {"soru": f"{konu_sql} için veritabanında henüz kaynak yok."}

def json_serializable(obj):
    if isinstance(obj, datetime): return obj.isoformat()
    raise TypeError(f"Type {obj.__class__.__name__} not serializable")

def kisisellestirilmis_cevap_olustur(analiz_sonucu: dict, ham_veri: dict) -> str:
    client = genai.Client(api_key=GEMINI_API_KEY.strip())
    
    if "soru" in ham_veri:
        soru = ham_veri["soru"]
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=soru,
            config=types.GenerateContentConfig(system_instruction="Sen bir eğitim koçusun. Motive edici ol.", temperature=0.7)
        )
        return response.text

    tum_veri = f"Analiz: {json.dumps(analiz_sonucu, default=json_serializable)}\nÖneri: {json.dumps(ham_veri, default=json_serializable)}"
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=tum_veri,
        config=types.GenerateContentConfig(system_instruction="Kullanıcıya önerilen kaynağı samimi bir dille sun.", temperature=0.7)
    )
    return response.text

# ----------------------------------------------------
#  API ENDPOINTLERİ
# ----------------------------------------------------

# 1. ASİSTAN ENDPOINT
@app.route('/api/tavsiye_al', methods=['POST'])
def tavsiye_al():
    try:
        data = request.get_json()
        kullanici_istegi = data.get('istek')
        onceki_analiz = data.get('onceki_analiz', {}) 
        
        if not kullanici_istegi: return jsonify({"hata": "İstek metni gerekli."}), 400

        is_answering = bool(onceki_analiz)
        amac = "KAYNAK_ISTEGI" if is_answering else istegin_amacini_siniflandir(kullanici_istegi)
        
        if amac == "SOHBET_SORU":
            client = genai.Client(api_key=GEMINI_API_KEY.strip())
            response = client.models.generate_content(
                model='gemini-2.5-flash',
                contents=kullanici_istegi,
                config=types.GenerateContentConfig(system_instruction="Eğitim koçu olarak kısa ve samimi cevap ver.", temperature=0.7)
            )
            return jsonify({"basari": True, "kisisel_cevap": response.text, "analiz_verisi": {}, "ham_oneri_verisi": {}})

        elif amac == "KAYNAK_ISTEGI":
            yeni_analiz = kullanici_istegini_analiz_et(kullanici_istegi)
            analiz_sonucu = {**onceki_analiz, **yeni_analiz}
            ham_oneri = kendi_algoritmaniz(analiz_sonucu)
            kisisel_cevap = kisisellestirilmis_cevap_olustur(analiz_sonucu, ham_oneri)
            return jsonify({"basari": True, "analiz_verisi": analiz_sonucu, "ham_oneri_verisi": ham_oneri, "kisisel_cevap": kisisel_cevap})

        return jsonify({"hata": "Bilinmeyen istek."}), 400

    except Exception as e:
        print(traceback.format_exc())
        return jsonify({"hata": str(e)}), 500

# 2. YOL HARİTASI (ROADMAP) ENDPOINT (MODÜLER)
@app.route('/api/generate-roadmap', methods=['POST'])
def generate_roadmap():
    try:
        data = request.json
        print(f"Roadmap İsteği: {data}")
        
        # Scheduler.py dosyasından import ettiğimiz sınıfı kullanıyoruz
        ga = StudyScheduleGA(data)
        best_schedule = ga.run()
        
        return jsonify(best_schedule)
        
    except Exception as e:
        print(f"Roadmap Hatası: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("="*60)
    print("GRADUSVIA BACKEND (MODÜLER YAPI)")
    print("Running on http://0.0.0.0:5000")
    print("="*60)
    app.run(host="0.0.0.0", debug=True, port=5000)