# backend/scheduler.py
import random

# Algoritma için gerekli sabitler
SUBJECTS_LIST = ["Matematik", "Türkçe", "Fizik", "Kimya", "Biyoloji", "Tarih", "Coğrafya", "Felsefe"]
DAYS_LIST = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]

class StudyScheduleGA:
    def __init__(self, constraints):
        self.constraints = constraints
        # Varsayılan değerler
        self.weekly_hours = int(constraints.get("weekly_hours", 20))
        self.daily_max = int(constraints.get("daily_max_hours", 4))
        self.weak_subjects = constraints.get("weak_subjects", [])
        self.busy_days = constraints.get("busy_days", [])
        
        self.population_size = 50
        self.generations = 100

    def create_genome(self):
        """Rastgele bir haftalık program oluşturur."""
        schedule = {}
        for day in DAYS_LIST:
            # Eğer gün 'busy_days' listesindeyse o günü boş geç
            if day in self.busy_days:
                schedule[day] = []
                continue
            
            # Günlük ders sayısı rastgele
            daily_hours_count = random.randint(1, self.daily_max)
            # Rastgele dersler seç
            schedule[day] = [random.choice(SUBJECTS_LIST) for _ in range(daily_hours_count)]
        return schedule

    def fitness(self, genome):
        """Programın kalitesini puanlar."""
        score = 100
        total_hours = sum(len(lessons) for lessons in genome.values())
        
        # Kriter 1: Hedeflenen haftalık saate ne kadar yakın?
        diff = abs(total_hours - self.weekly_hours)
        score -= diff * 2  
            
        # Kriter 2: Zayıf derslere ağırlık verilmiş mi?
        flat_list = [lesson for day in genome for lesson in genome[day]]
        for subject in self.weak_subjects:
            count = flat_list.count(subject)
            if count < 3: 
                score -= (3 - count) * 5 

        return max(score, 0)

    def run(self):
        """Evrim sürecini başlatır."""
        population = [self.create_genome() for _ in range(self.population_size)]
        
        for _ in range(self.generations):
            population = sorted(population, key=self.fitness, reverse=True)
            
            # Elitism: En iyi %20'yi koru
            cutoff = int(self.population_size * 0.2)
            next_generation = population[:cutoff]
            
            while len(next_generation) < self.population_size:
                next_generation.append(self.create_genome())
            
            population = next_generation

        return population[0]