def in_top(places, k):
    return len(set(range(1, k + 1)).intersection(places))


PROOF = {
    "useful-results-first-do-2": {
        "call": "in_top",
        "brute": in_top,
        "tests": [([1, 2, 3, 9], 3), ([], 3), ([3], 3), ([4, 5], 3), ([1, 9, 2, 14], 10), ([7], 1), ([2, 1], 2)],
        "random": lambda rng: (rng.sample(range(1, 20), rng.randint(0, 8)), rng.randint(1, 10)),
        "claims": [(([1, 2, 3, 9], 3), "1"), (([1, 2, 3, 9], 3), "1")],
        "says": [(([1, 2, 3, 9], 3), "2")],
    },
}
