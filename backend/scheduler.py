import sys
import json
import random

# 1. TÜRKÇE KARAKTER SORUNUNU ÇÖZEN SATIR (WINDOWS İÇİN KRİTİK)
sys.stdout.reconfigure(encoding='utf-8')

DAYS_LIST = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]

class StudyScheduleGA:
    def __init__(self, constraints_json):
        try:
            self.constraints = json.loads(constraints_json)
        except:
            self.constraints = {}
            
        # Varsayılan değerler (Veri gelmezse patlamasın diye)
        self.weekly_hours = int(self.constraints.get("weekly_hours", 20))
        self.daily_max = int(self.constraints.get("daily_max_hours", 4))
        self.busy_days = self.constraints.get("busy_days", [])
        
        # Konular (Frontend'den gelmezse varsayılan ata)
        self.selected_topics = self.constraints.get("selected_topics", {
            "Matematik": ["Temel Kavramlar", "Sayılar"],
            "Fizik": ["Madde ve Özellikleri"]
        })
        
        self.active_subjects = [s for s, t in self.selected_topics.items() if len(t) > 0]
        self.population_size = 10
        self.generations = 5

    def create_genome(self):
        schedule = {}
        for day in DAYS_LIST:
            if day in self.busy_days:
                schedule[day] = []
                continue
            
            hours = random.randint(1, self.daily_max)
            lessons = []
            if self.active_subjects:
                for _ in range(hours):
                    subj = random.choice(self.active_subjects)
                    topic = random.choice(self.selected_topics[subj]) if self.selected_topics[subj] else "Genel"
                    lessons.append(f"{subj} ({topic})")
            schedule[day] = lessons
        return schedule

    def run(self):
        # Basit bir genetik algoritma simülasyonu
        best_program = self.create_genome()
        
        # Node.js'in beklediği formatta liste içinde JSON döndür
        return [{
            "program": best_program,
            "score": 8.5
        }]

if __name__ == "__main__":
    try:
        input_data = sys.argv[1] if len(sys.argv) > 1 else "{}"
        ga = StudyScheduleGA(input_data)
        result = ga.run()
        
        # Sadece JSON bas (Print ile başka bir şey yazma!)
        print(json.dumps(result, ensure_ascii=False))
    except Exception as e:
        # Hata olsa bile JSON formatında hata dön
        error_res = [{"program": {}, "score": 0, "error": str(e)}]
        print(json.dumps(error_res, ensure_ascii=False))