from itertools import combinations


def most_common_words(words, how_many):
    ranked = sorted(set(words), key=lambda word: (words.count(word), word), reverse=True)
    return sorted(ranked[:how_many])

def distinct_distances(rng):
    while True:
        values = rng.sample(range(1, 40), rng.randint(0, 6))
        target = rng.randint(1, 40)
        if len({abs(value - target) for value in values}) == len(values):
            return values, target, rng.randint(1, 4)

def tying_cost(ropes):
    if len(ropes) < 2:
        return 0
    plans = []
    for one, other in combinations(range(len(ropes)), 2):
        joined = ropes[one] + ropes[other]
        rest = [rope for place, rope in enumerate(ropes) if place not in (one, other)]
        plans.append(joined + tying_cost([*rest, joined]))
    return min(plans)

PROOF = {
    "bounded-heap-do-3-rebuild": {
        "call": "kth_best",
        "brute": lambda scores, places: sorted(scores, reverse=True)[places - 1],
        "tests": [
            ([5, 8, 3, 9, 6], 3),
            ([4], 1),
            ([2, 1], 1),
            ([1, 2], 2),
            ([7, 7, 3], 2),
            ([9, 1, 8, 2, 7], 4),
            ([3, 1, 2], 1),
        ],
        "random": lambda rng: (lambda scores: (scores, rng.randint(1, len(scores))))([rng.randint(1, 9) for _ in range(rng.randint(1, 8))]),
        "says": [
            (([5, 8, 3, 9, 6], 3), '6'),
        ],
        "claims": [
            (([2, 1], 1), 'IndexError'),
            (([5, 8, 3, 9, 6], 3), '9'),
            (([2, 1], 1), '1'),
        ],
    },
    "bounded-heap-solve-1-rebuild": {
        "call": "top_scores",
        "brute": lambda scores, places: sorted(scores, reverse=True)[:places],
        "tests": [
            ([4, 9, 2, 7], 2),
            ([1], 1),
            ([1, 2], 1),
            ([2, 1], 1),
            ([3, 5, 4], 2),
            ([5, 6, 7, 8], 3),
            ([8, 7, 6, 5], 2),
        ],
        "random": lambda rng: (lambda scores: (scores, rng.randint(1, len(scores))))([rng.randint(1, 9) for _ in range(rng.randint(1, 8))]),
        "says": [
            (([4, 9, 2, 7], 2), '[9, 2]'),
        ],
        "claims": [
            (([3, 5, 4], 2), '[5, 3]'),
            (([2, 1], 1), '[1]'),
        ],
    },
    "bounded-heap-solve-2-transfer": {
        "call": "score_to_beat",
        "brute": lambda scores, places: [sorted(scores[:seen], reverse=True)[places - 1] for seen in range(places, len(scores) + 1)],
        "tests": [
            ([4, 9, 2, 7], 2),
            ([1], 1),
            ([3, 1, 2], 1),
            ([5], 2),
            ([6, 5, 4, 3], 2),
            ([1, 2, 3, 4], 3),
            ([2, 2, 8, 1, 9], 2),
        ],
        "random": lambda rng: ([rng.randint(1, 9) for _ in range(rng.randint(0, 8))], rng.randint(1, 4)),
        "says": [
            (([4, 9, 2, 7], 2), '[4, 4, 7]'),
        ],
        "claims": [
            (([1], 1), 'IndexError'),
            (([3, 1, 2], 1), '[3, 1, 1]'),
            (([4, 9, 2, 7], 2), '[9, 9, 9]'),
        ],
    },
    "heap-entries-do-3-rebuild": {
        "call": "most_common_words",
        "brute": most_common_words,
        "tests": [
            (['tea', 'milk', 'tea', 'jam', 'jam', 'tea'], 2),
            ([], 1),
            (['a'], 1),
            (['a', 'b'], 1),
            (['b', 'b', 'a'], 1),
            (['a', 'a', 'b'], 1),
            (['c', 'a', 'c', 'b', 'b', 'a', 'c'], 2),
        ],
        "random": lambda rng: ([rng.choice(["jam", "milk", "tea", "salt"]) for _ in range(rng.randint(0, 9))], rng.randint(1, 3)),
        "says": [
            ((['tea', 'milk', 'tea', 'jam', 'jam', 'tea'], 2), "['jam', 'tea']"),
        ],
        "claims": [
            ((['b', 'b', 'a'], 1), '[2]', 3),
            ((['a', 'a', 'b'], 1), "['b']", 3),
        ],
    },
    "heap-entries-solve-1-rebuild": {
        "call": "nearest",
        "brute": lambda cafes, how_many: sorted(name for name, _ in sorted(cafes, key=lambda cafe: cafe[1])[:how_many]),
        "tests": [
            ([['Luna', 4], ['Nord', 9], ['Oslo', 2]], 2),
            ([], 1),
            ([['A', 1]], 1),
            ([['A', 1], ['B', 2]], 1),
            ([['A', 2], ['B', 1]], 1),
            ([['A', 3], ['B', 1], ['C', 2]], 2),
            ([['A', 1], ['B', 2], ['C', 3], ['D', 4]], 1),
        ],
        "random": lambda rng: ([[name, distance] for name, distance in zip("ABCDEF", rng.sample(range(1, 30), rng.randint(0, 6)))], rng.randint(1, 4)),
        "says": [
            (([['Luna', 4], ['Nord', 9], ['Oslo', 2]], 2), "['Luna', 'Nord']"),
        ],
        "claims": [
            (([['A', 2], ['B', 1]], 1), '[-1]'),
            (([['A', 1], ['B', 2]], 1), "['B']"),
        ],
    },
    "heap-entries-solve-2-transfer": {
        "call": "closest_to",
        "brute": lambda values, target, how_many: sorted(sorted(values, key=lambda value: abs(value - target))[:how_many]),
        "tests": [
            ([10, 14, 3, 21], 11, 2),
            ([], 5, 1),
            ([4], 9, 1),
            ([1, 9], 2, 1),
            ([1, 9], 7, 1),
            ([1, 2, 8], 4, 2),
            ([20, 1, 6, 30], 10, 3),
        ],
        "random": distinct_distances,
        "says": [
            (([10, 14, 3, 21], 11, 2), '[10, 14]'),
        ],
        "claims": [
            (([1, 9], 2, 1), '[9]'),
            (([4], 9, 1), '[]'),
            (([4], 9, 1), '[-5]'),
        ],
    },
    "heap-or-sort-do-3-rebuild": {
        "call": "smallest",
        "brute": lambda values, how_many: sorted(values)[:how_many],
        "tests": [
            ([6, 2, 9, 4], 2),
            ([5], 1),
            ([2, 1], 2),
            ([1, 2, 3], 1),
            ([3, 2, 1], 3),
            ([7, 7, 1], 2),
            ([5, 4, 3, 2, 1], 2),
        ],
        "random": lambda rng: (lambda values: (values, rng.randint(1, len(values))))([rng.randint(1, 9) for _ in range(rng.randint(1, 8))]),
        "says": [
            (([6, 2, 9, 4], 2), '[2, 4]'),
        ],
        "claims": [
            (([1, 2, 3], 1), '[3]'),
            (([5, 4, 3, 2, 1], 2), '[1, 2, 3, 4, 5]'),
            (([6, 2, 9, 4], 2), '[4, 2]'),
        ],
    },
    "heap-or-sort-solve-1-rebuild": {
        "call": "cheapest_total",
        "brute": lambda prices, how_many: sum(sorted(prices)[:how_many]),
        "tests": [
            ([7, 3, 5], 2),
            ([4], 1),
            ([1, 2], 2),
            ([5, 1, 4], 1),
            ([9, 8, 7, 6], 3),
            ([1, 2, 3], 1),
            ([2, 2, 5], 3),
        ],
        "random": lambda rng: (lambda prices: (prices, rng.randint(1, len(prices))))([rng.randint(1, 9) for _ in range(rng.randint(1, 8))]),
        "says": [
            (([7, 3, 5], 2), '6'),
        ],
        "claims": [
            (([1, 2, 3], 1), '3'),
            (([5, 1, 4], 1), '5'),
        ],
    },
    "heap-or-sort-solve-2-transfer": {
        "call": "tying_cost",
        "brute": tying_cost,
        "tests": [
            ([4, 3, 2],),
            ([],),
            ([5],),
            ([1, 1],),
            ([1, 2, 3, 4],),
            ([5, 5, 5, 5],),
            ([8, 1, 1, 1],),
        ],
        "random": lambda rng: ([rng.randint(1, 9) for _ in range(rng.randint(0, 6))],),
        "says": [
            (([4, 3, 2],), '14'),
        ],
        "claims": [
            (([5],), 'IndexError'),
            (([4, 3, 2],), '9'),
            (([4, 3, 2],), '12'),
        ],
    },
}
