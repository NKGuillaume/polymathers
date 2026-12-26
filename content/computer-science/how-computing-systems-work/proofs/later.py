def state(number, accepted, done):
    known = {**dict.fromkeys(accepted, "accepted"), **dict.fromkeys(done, "packed")}
    return known.get(number, "unknown")


def groups(rows, size):
    return [rows[k * size:(k + 1) * size] for k in range(-(-len(rows) // size))]


def some_orders(rng):
    accepted = rng.sample(range(1, 9), rng.randint(0, 8))
    return rng.randint(1, 9), accepted, accepted[: rng.randint(0, 8)]


PROOF = {
    "accepted-is-not-done-do-3": {
        "call": "state",
        "brute": state,
        "tests": [(6, [5, 6], [5]), (5, [5, 6], [5]), (7, [5, 6], [5]), (1, [], []), (6, [5, 6], [5, 6]), (5, [5, 6], [])],
        "random": some_orders,
        "claims": [((6, [5, 6], [5]), "'packed'"), ((6, [5, 6], [5]), "'unknown'"), ((6, [5, 6], [5]), "TypeError")],
        "says": [((6, [5, 6], [5]), "'accepted'")],
    },
    "size-of-a-batch-do-3": {
        "call": "groups",
        "brute": groups,
        "tests": [([1, 2, 3, 4, 5], 2), ([], 3), ([1, 2, 3], 1), ([1, 2, 3, 4], 2), ([1, 2], 5), ([4, 3, 2, 1, 0, 9], 3)],
        "random": lambda rng: ([rng.randint(0, 9) for _ in range(rng.randint(0, 9))], rng.randint(1, 5)),
        "claims": [(([1, 2, 3, 4, 5], 2), "[[1], [3], [5]]"), (([1, 2, 3, 4, 5], 2), "[[1, 2, 3, 4, 5], [3, 4, 5], [5]]")],
        "says": [(([1, 2, 3, 4, 5], 2), "[[1, 2], [], []]")],
    },
}
