from itertools import accumulate


def some_trains(rng):
    return ([(rng.choice(["Ulm", "Linz", "Graz", "Bern"]), rng.randint(0, 12)) for _ in range(rng.randint(0, 6))],)


def numbers(least, most=7, high=20):
    return lambda rng: ([rng.randint(0, high) for _ in range(rng.randint(least, most))],)


PROOF = {
    "outline-with-helpers-do-1": {
        "call": "late_names",
        "brute": lambda trains: [name for name, delay in trains if delay > 5],
        "tests": [([("Ulm", 3), ("Linz", 12)],), ([],), ([("Ulm", 5)],), ([("Ulm", 6)],), ([("Graz", 9), ("Bern", 8), ("Ulm", 0)],), ([("Ulm", 1), ("Graz", 2)],)],
        "random": some_trains,
        "says": [(([("Ulm", 3), ("Linz", 12)],), "['Linz']")],
        "claims": [(([("Ulm", 3), ("Linz", 12)],), "['Ulm', 'Linz']"), (([("Ulm", 3), ("Linz", 12)],), "[('Linz', 12)]")],
    },
    "slips-without-an-editor-do-1": {
        "call": "longest",
        "brute": lambda delays: max(delays, default=0),
        "tests": [([4, 0, 9, 2],), ([],), ([0],), ([7],), ([1, 2, 3],), ([3, 2, 1],), ([5, 5],)],
        "random": numbers(0),
        "says": [(([4, 0, 9, 2],), "None")],
        "claims": [(([4, 0, 9, 2],), "None"), (([4, 0, 9, 2],), "2")],
    },
    "slips-without-an-editor-do-2": {
        "call": "average",
        "brute": lambda delays: sum(delays) / len(delays),
        "tests": [([4, 8],), ([5],), ([0, 0],), ([1, 2, 3],), ([3, 2, 1, 9],), ([10, 0],)],
        "random": numbers(1),
        "says": [(([4, 8],), "TypeError")],
        "claims": [(([4, 8],), "4.0"), (([4, 8],), "1.0")],
    },
    "slips-without-an-editor-solve-4": {
        "call": "warmer_next",
        "brute": lambda temps: sum(later > sooner for sooner, later in zip(temps, temps[1:])),
        "tests": [([6, 7, 5],), ([5, 6, 7],), ([],), ([4],), ([1, 2],), ([2, 1],), ([3, 3, 4],)],
        "random": numbers(0),
        "says": [(([6, 7, 5],), "IndexError")],
        "claims": [(([5, 6, 7],), "1"), (([6, 7, 5],), "0")],
    },
    "reaching-every-line-do-3": {
        "call": "price",
        "brute": lambda kilos, member: 4 + max(0, kilos - 5) - (1 if member else 0),
        "tests": [(8, True), (8, False), (3, True), (3, False), (5, True), (6, True), (6, False), (20, True)],
        "random": lambda rng: (rng.randint(1, 30), rng.random() < 0.5),
        "says": [((8, True), "1")],
        "claims": [((8, True), "3"), ((8, True), "7")],
    },
    "smallest-repair-do-1": {
        "call": "best_run",
        "brute": lambda days: max(map(len, days.split("R"))),
        "tests": [("SSRS",), ("",), ("R",), ("S",), ("RSS",), ("SRSS",), ("SSRSSS",), ("RR",)],
        "random": lambda rng: ("".join(rng.choice("SSR") for _ in range(rng.randint(0, 9))),),
        "says": [(("SSRS",), "3")],
        "claims": [(("R",), "1"), (("SSRS",), "1")],
    },
    "smallest-repair-do-2": {
        "call": "most_inside",
        "brute": lambda steps: max(accumulate(steps, initial=0)),
        "tests": [([3, -1, 2, -4],), ([],), ([1],), ([5, -5],), ([2, 2, -1],), ([4, -1, -1, 1],)],
        "random": lambda rng: ([rng.randint(-3, 5) for _ in range(rng.randint(0, 7))],),
        "says": [(([3, -1, 2, -4],), "0")],
        "claims": [(([3, -1, 2, -4],), "3"), (([3, -1, 2, -4],), "9")],
    },
    "cost-with-a-reason-do-3": {
        "call": "most_inside",
        "brute": lambda times: max((sum(now - 10 <= came <= now for came in times) for now in times), default=0),
        "tests": [([0, 4, 8, 12, 30],), ([],), ([5],), ([0, 10],), ([0, 11],), ([3, 3, 3],), ([0, 20, 21, 22, 40],)],
        "random": lambda rng: (sorted(rng.randint(0, 40) for _ in range(rng.randint(0, 9))),),
        "says": [(([0, 4, 8, 12, 30],), "3")],
        "claims": [(([0, 4, 8, 12, 30],), "1", 3), (([0, 4, 8, 12, 30],), "1", 5)],
    },
    "using-a-hint-solve-4": {
        "call": "taller",
        "brute": lambda heights, x: sum(height > x for height in heights),
        "tests": [([150, 160, 165, 172, 180], 163), ([], 160), ([170], 160), ([170], 170), ([150, 160], 200), ([160, 160, 170], 160), ([150, 160, 170], 140)],
        "random": lambda rng: (sorted(rng.randint(150, 165) for _ in range(rng.randint(0, 8))), rng.randint(148, 167)),
        "says": [(([150, 160, 165, 172, 180], 163), "2")],
        "claims": [(([150, 160, 165, 172, 180], 163), "2"), (([150, 160, 165, 172, 180], 163), "0")],
    },
}
