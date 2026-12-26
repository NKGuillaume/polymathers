def after(paid, coin):
    return 0 if paid + coin >= 150 else paid + coin


PROOF = {
    "state-between-steps-do-3": {
        "call": "after",
        "brute": after,
        "tests": [(0, 50), (50, 50), (100, 50), (0, 150), (100, 100), (0, 0), (50, 100)],
        "random": lambda rng: (rng.randrange(0, 150, 50), rng.randrange(0, 201, 50)),
        "claims": [((50, 50), "50"), ((100, 50), "150")],
        "says": [((50, 50), "100")],
    },
}
