def possible(values, target):
    return any(x + y == target for i, x in enumerate(values) for y in values[i + 1:])


def sample(rng):
    return sorted(rng.choices(range(-10, 11), k=rng.randrange(12))), rng.randrange(-15, 16)


cases = [([], 0), ([5], 10), ([5, 5], 10), ([1, 4, 9], 5), ([1, 4, 9], 13), ([-3, 0, 4], 1), ([1, 2], 2)]
pair = dict(call="pair", brute=possible, random=sample, tests=cases)
PROOF = {
    "algorithm-repair": dict(pair, says=[(([1, 4, 9], 5), "IndexError")], claims=[(([1, 4, 9], 5), "False")]),
    "algorithm-repair-2": dict(pair, says=[(([5], 10), "True")], claims=[(([5, 5], 10), "False")]),
}
