def sample(rng):
    return sorted(rng.sample(range(40), rng.randrange(16))), rng.randrange(40)


PROOF = {
    "interval-repair": dict(
        call="find",
        brute=lambda a, t: a.index(t) if t in a else -1,
        random=sample,
        tests=[([], 1), ([3], 3), ([3], 1), ([2, 6], 6), ([2, 6], 2), ([1, 5, 9], 7)],
        says=[(([2, 6], 6), "never ends")],
        claims=[(([2, 6], 6), "-1")],
    )
}
