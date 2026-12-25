def scores(rng, least_different):
    while True:
        drawn = [rng.randint(0, 20) for _ in range(rng.randint(2, 7))]
        if len(set(drawn)) >= least_different(drawn):
            return (drawn,)


def second_when_equal_count_once(scores):
    best = max(scores)
    return max(score for score in scores if score < best)


PROOF = {
    "input-output-contract-solve-3": {
        "call": "second_best",
        "brute": second_when_equal_count_once,
        "tests": [([70, 90, 80],), ([60, 70, 80, 90],), ([1, 2],), ([2, 1],), ([5, 4, 3, 2, 1],), ([0, 9, 3, 7, 5, 1],)],
        "random": lambda rng: scores(rng, len),
        "says": [(([70, 90, 80],), "1")],
        "claims": [(([60, 70, 80, 90],), "70"), (([70, 90, 80],), "90")],
    },
    "questions-that-change-code-do-3": {
        "call": "second_best",
        "brute": second_when_equal_count_once,
        "tests": [([90, 90, 70],), ([70, 90, 80],), ([1, 2],), ([2, 1],), ([95, 85, 95, 60],), ([3, 3, 1, 1, 2],), ([8, 1, 0, 16],)],
        "random": lambda rng: scores(rng, lambda drawn: 2),
        "says": [(([90, 90, 70],), "70")],
        "claims": [(([90, 90, 70],), "90"), (([90, 90, 70],), "IndexError")],
    },
}
