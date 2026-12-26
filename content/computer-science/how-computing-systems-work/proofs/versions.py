def save(stored, based_on):
    return {stored: stored + 1}.get(based_on, "refused")


PROOF = {
    "newer-by-number-do-2": {
        "call": "save",
        "brute": save,
        "tests": [(8, 7), (8, 8), (1, 1), (9, 3), (30, 30), (31, 30)],
        "random": lambda rng: (rng.randint(1, 9), rng.randint(1, 9)),
        "claims": [((8, 8), "'refused'"), ((8, 8), "'refused'")],
        "says": [((8, 7), "9")],
    },
}
