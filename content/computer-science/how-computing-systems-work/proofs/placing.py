def moved(keys, old, new):
    before = [key - key // old * old for key in keys]
    after = [key - key // new * new for key in keys]
    return len(keys) - sum(map(int.__eq__, before, after))


PROOF = {
    "place-from-the-key-do-3": {
        "call": "moved",
        "brute": moved,
        "tests": [([12, 21, 27, 38], 4, 5), ([12, 21, 27, 38], 4, 4), ([], 4, 5), ([0, 1, 2, 3], 4, 5), ([5], 4, 5), ([10, 20, 30], 10, 11)],
        "random": lambda rng: ([rng.randint(0, 99) for _ in range(rng.randint(0, 8))], rng.randint(1, 9), rng.randint(1, 9)),
        "claims": [(([12, 21, 27, 38], 4, 5), "1"), (([12, 21, 27, 38], 4, 5), "4")],
        "says": [(([12, 21, 27, 38], 4, 5), "4")],
    },
}
