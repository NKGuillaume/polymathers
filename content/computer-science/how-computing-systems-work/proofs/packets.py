def missing(arrived, total):
    return sorted(set(range(1, total + 1)) - set(arrived))


PROOF = {
    "packets-and-routes-do-3": {
        "call": "missing",
        "brute": missing,
        "tests": [([1, 2, 4], 5), ([], 3), ([1, 2, 3], 3), ([3, 1], 4), ([5, 4, 2], 5), ([1], 1), ([], 0)],
        "random": lambda rng: (rng.sample(range(1, 9), rng.randint(0, 8)), 8),
        "claims": [(([1, 2, 4], 5), "[3]"), (([1, 2, 4], 5), "[1, 2, 4]")],
        "says": [(([1, 2, 4], 5), "[3, 5]")],
    },
}
