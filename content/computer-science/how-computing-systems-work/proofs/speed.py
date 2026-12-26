def new_time(total, part, factor):
    return sum([total, -part, part / factor])


PROOF = {
    "limit-of-a-speed-up-do-3": {
        "call": "new_time",
        "brute": new_time,
        "tests": [(12, 6, 3), (10, 10, 2), (10, 0, 5), (8, 4, 1), (100, 80, 4), (9, 3, 1), (20, 10, 5)],
        "random": lambda rng: (rng.randrange(8, 100, 8), rng.randrange(0, 9, 8), rng.choice([1, 2, 4, 8])),
        "claims": [((12, 6, 3), "4.0"), ((12, 6, 3), "10.0")],
        "says": [((12, 6, 3), "14.0")],
    },
}
