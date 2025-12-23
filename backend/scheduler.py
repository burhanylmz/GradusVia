# backend/scheduler.py
import random

DAYS_LIST = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]

class StudyScheduleGA:
    def __init__(self, constraints):
        self.constraints = constraints
        self.weekly_hours = int(constraints.get("weekly_hours", 20))
        self.daily_max = int(constraints.get("daily_max_hours", 4))
        self.busy_days = constraints.get("busy_days", [])
        
        # ARTIK KONULAR FRONTEND'DEN GELİYOR
        # Format: {"Matematik": ["Mantık", "Kümeler"], "Fizik": ["9.1..."]}
        self.selected_topics = constraints.get("selected_topics", {})
        
        # Sadece konusu seçilmiş dersleri listeye al
        self.active_subjects = [subj for subj, topics in self.selected_topics.items() if len(topics) > 0]

        self.population_size = 40
        self.generations = 50 

    def create_genome(self):
        """Kullanıcının seçtiği konulardan oluşan program üretir."""
        schedule = {}
        
        # Eğer hiç konu seçilmediyse boş döndür
        if not self.active_subjects:
            return {day: [] for day in DAYS_LIST}

        for day in DAYS_LIST:
            if day in self.busy_days:
                schedule[day] = []
                continue
            
            daily_hours_count = random.randint(1, self.daily_max)
            daily_lessons = []
            
            for _ in range(daily_hours_count):
                # 1. Rastgele bir ders seç (Örn: Fizik)
                subj = random.choice(self.active_subjects)
                
                # 2. O dersin SEÇİLMİŞ konularından birini seç (Örn: 9.1 Fizik Bilimine Giriş)
                # Not: Kullanıcı az konu seçtiyse aynı konu haftada birkaç kez gelebilir (Tekrar mantığı)
                topic = random.choice(self.selected_topics[subj])
                
                daily_lessons.append(f"{subj} ({topic})")
            
            schedule[day] = daily_lessons
        return schedule

    def fitness(self, genome):
        """Puanlama: Hedef saate yakınlık ve dağılım dengesi."""
        score = 100
        total_hours = sum(len(lessons) for lessons in genome.values())
        
        # Kriter 1: Saat hedefi (Çok az veya çok fazla ders istemiyoruz)
        diff = abs(total_hours - self.weekly_hours)
        score -= diff * 3
        
        # Kriter 2: Ders çeşitliliği (Sadece tek bir dersle günü bitirmesin)
        for day, lessons in genome.items():
            subjects_in_day = set(l.split(" (")[0] for l in lessons)
            if len(lessons) > 2 and len(subjects_in_day) == 1:
                score -= 5  # Günde 3 saat var ama hepsi aynı dersse puan kır

        return max(score, 10)

    def generate_single_plan(self):
        if not self.active_subjects:
            return {"program": {}, "score": 0}

        population = [self.create_genome() for _ in range(self.population_size)]
        
        for _ in range(self.generations):
            population = sorted(population, key=self.fitness, reverse=True)
            next_gen = population[:int(self.population_size * 0.2)]
            while len(next_gen) < self.population_size:
                next_gen.append(self.create_genome())
            population = next_gen
            
        best_genome = population[0]
        raw_score = self.fitness(best_genome)
        normalized_score = round((raw_score / 100) * 10, 1)
        if normalized_score > 10: normalized_score = 10.0
        
        return {
            "program": best_genome,
            "score": normalized_score
        }

    def run(self):
        alternatives = []
        for i in range(3):
            plan = self.generate_single_plan()
            plan["id"] = i + 1
            plan["name"] = f"Plan #{i + 1}"
            alternatives.append(plan)
            
        return sorted(alternatives, key=lambda x: x["score"], reverse=True)