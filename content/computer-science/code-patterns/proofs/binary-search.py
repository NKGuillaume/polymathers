def rising(rng, most=8, least=0, top=20):
    return sorted(rng.sample(range(top), rng.randint(least, most)))


def level(rng, most=8, least=0, top=6):
    return sorted(rng.randrange(top) for _ in range(rng.randint(least, most)))


def shift(rng, xs):
    k = rng.randrange(len(xs)) if xs else 0
    return xs[k:] + xs[:k]


def place(xs, x):
    return xs.index(x) if x in xs else -1


def first_true(tests):
    tests = list(tests)
    return next((i for i, t in enumerate(tests) if t), len(tests))


def rounded_up(n, step):
    return len(range(0, n, step))


def parts(xs, k):
    if k == 1:
        return [[xs]]
    return [[xs[:i], *rest] for i in range(1, len(xs)) for rest in parts(xs[i:], k - 1)]

PROOF = {
    'binary-search-do-3-rebuild': {
        'call': 'find_locker',
        'brute': lambda numbers, wanted: place(numbers, wanted),
        'tests': [([], 5), ([5], 5), ([5], 3), ([5], 8), ([3, 8], 3), ([3, 8], 8), ([3, 8], 5), ([2, 4, 7, 9, 12], 12), ([2, 4, 7, 9, 12], 2), ([2, 4, 7, 9, 12], 10), ([1, 3, 5, 7, 9, 11], 9), ([1, 3, 5, 7, 9, 11], 20)],
        'random': lambda rng: (rising(rng), rng.randrange(20)),
        'says': [(([2, 4, 7, 9, 12], 9), '3')],
        'claims': [
            (([3, 8], 8), '-1', 2),
            (([3, 8, 9], 3), '-1', 3),
        ],
    },
    'search-range-rule-do-3-rebuild': {
        'call': 'ranges_seen',
        'brute': lambda numbers, wanted: (lambda f: f(f, 0, len(numbers) - 1))(lambda f, a, b: [] if a > b else [[a, b]] + ([] if numbers[(a + b) // 2] == wanted else f(f, (a + b) // 2 + 1, b) if numbers[(a + b) // 2] < wanted else f(f, a, (a + b) // 2 - 1))),
        'tests': [([], 5), ([5], 5), ([5], 3), ([5], 8), ([3, 8], 3), ([3, 8], 8), ([3, 8], 5), ([2, 4, 7, 9, 12], 12), ([2, 4, 7, 9, 12], 2), ([2, 4, 7, 9, 12], 10), ([1, 3, 5, 7, 9, 11], 9), ([1, 3, 5, 7, 9, 11], 20)],
        'random': lambda rng: (rising(rng), rng.randrange(20)),
        'says': [(([3, 8, 12, 17, 21], 17), '[[0, 4], [3, 4]]')],
        'claims': [
            (([5], 5), 'never ends'),
            (([3, 8], 8), '[[0, 1]]'),
            (([5], 5), 'UnboundLocalError'),
        ],
    },
    'midpoint-updates-do-3-rebuild': {
        'call': 'find_number',
        'brute': lambda numbers, wanted: place(numbers, wanted),
        'tests': [([], 5), ([5], 5), ([5], 3), ([5], 8), ([3, 8], 3), ([3, 8], 8), ([3, 8], 5), ([2, 4, 7, 9, 12], 12), ([2, 4, 7, 9, 12], 2), ([2, 4, 7, 9, 12], 10), ([1, 3, 5, 7, 9, 11], 9), ([1, 3, 5, 7, 9, 11], 20)],
        'random': lambda rng: (rising(rng), rng.randrange(20)),
        'says': [(([4, 6, 11, 15], 15), '3')],
        'claims': [
            (([5], 5), '-1'),
            (([3, 8], 8), 'never ends'),
            (([5], 3), 'never ends'),
        ],
    },
    'binary-search-solve-1-transfer': {
        'call': 'rank_of',
        'brute': lambda scores, points: place(scores, points),
        'tests': [([], 5), ([5], 5), ([5], 3), ([5], 8), ([8, 3], 3), ([8, 3], 8), ([12, 9, 7, 4, 2], 2), ([12, 9, 7, 4, 2], 12), ([12, 9, 7, 4, 2], 5), ([12, 9, 7, 4, 2], 20), ([12, 9, 7, 4, 2], 1), ([11, 9, 7, 5, 3, 1], 3)],
        'random': lambda rng: (rising(rng)[::-1], rng.randrange(20)),
        'says': [(([90, 75, 60, 40], 40), '3')],
        'claims': [
            (([8], 8), 'TypeError'),
            (([9, 4], 4), '-1'),
            (([4], 9), 'never ends'),
        ],
    },
    'search-range-rule-solve-1-rebuild': {
        'call': 'seek',
        'brute': lambda numbers, wanted, low, high: place(numbers, wanted),
        'tests': [([], 5, 0, -1), ([5], 5, 0, 0), ([5], 3, 0, 0), ([5], 8, 0, 0), ([3, 8], 3, 0, 1), ([3, 8], 8, 0, 1), ([3, 8], 5, 0, 1), ([2, 4, 7, 9, 12], 12, 0, 4), ([2, 4, 7, 9, 12], 2, 0, 4), ([2, 4, 7, 9, 12], 10, 0, 4), ([1, 3, 5, 7, 9, 11], 9, 0, 5), ([1, 3, 5, 7, 9, 11], 20, 0, 5)],
        'random': lambda rng: (lambda xs: (xs, rng.randrange(20), 0, len(xs) - 1))(rising(rng)),
        'says': [(([4, 6, 11, 15], 11, 0, 3), '2')],
        'claims': [
            (([3, 8], 8, 0, 1), 'RecursionError', 2),
            (([3, 8, 9], 3, 0, 2), 'None', 3),
        ],
    },
    'search-range-rule-solve-2-rebuild': {
        'call': 'knows',
        'brute': lambda words, wanted: wanted in words,
        'tests': [([], 'ant'), (['ant'], 'ant'), (['ant'], 'bee'), (['bee'], 'ant'), (['ant', 'bee'], 'bee'), (['ant', 'bee'], 'ant'), (['ant', 'cat', 'dog'], 'bee'), (['ant', 'cat', 'dog'], 'dog'), (['ant', 'cat', 'dog'], 'ant'), (['ant', 'cat', 'dog', 'fox'], 'gnu')],
        'random': lambda rng: (sorted(rng.sample(["ant", "bee", "cat", "dog", "eel", "fox"], rng.randint(0, 6))), rng.choice(["ant", "bee", "cat", "dog", "eel", "fox"])),
        'says': [((['ant', 'cat', 'dog'], 'ant'), 'False')],
        'claims': [
            ((['ant'], 'bee'), 'IndexError'),
            ((['ant', 'bee'], 'bee'), 'False'),
        ],
    },
    'midpoint-updates-solve-1-rebuild': {
        'call': 'count_looks',
        'brute': lambda scores, wanted: (lambda f: f(f, scores))(lambda f, xs: 0 if not xs else 1 if xs[(len(xs) - 1) // 2] == wanted else 1 + f(f, xs[(len(xs) - 1) // 2 + 1 :] if xs[(len(xs) - 1) // 2] < wanted else xs[: (len(xs) - 1) // 2])),
        'tests': [([], 5), ([5], 5), ([5], 3), ([5], 8), ([3, 8], 3), ([3, 8], 8), ([3, 8], 5), ([2, 4, 7, 9, 12], 12), ([2, 4, 7, 9, 12], 2), ([2, 4, 7, 9, 12], 10), ([1, 3, 5, 7, 9, 11], 9), ([1, 3, 5, 7, 9, 11], 20), ([1, 3, 5, 7, 9, 11, 13], 1), ([3, 8], 1)],
        'random': lambda rng: (rising(rng), rng.randrange(20)),
        'says': [(([6], 2), 'never ends')],
        'claims': [
            (([1, 3, 5, 7, 9, 11, 13], 1), '6'),
            (([3, 8], 1), 'never ends'),
        ],
    },
    'midpoint-updates-solve-2-transfer': {
        'call': 'chapter_of',
        'brute': lambda chapters, page: next((i for i, (a, b) in enumerate(chapters) if a <= page <= b), -1),
        'tests': [([], 3), ([(1, 9)], 4), ([(1, 9)], 1), ([(1, 9)], 9), ([(1, 9)], 12), ([(5, 9)], 2), ([(1, 4), (5, 20)], 20), ([(1, 4), (5, 20)], 5), ([(3, 4), (8, 9), (12, 20)], 10), ([(1, 14), (15, 40), (41, 60)], 60), ([(1, 14), (15, 40), (41, 60)], 1), ([(1, 14), (15, 40), (41, 60), (61, 70)], 65)],
        'random': lambda rng: (lambda xs: (list(zip(xs[::2], xs[1::2])), rng.randrange(30)))(rising(rng, 10, 0, 30)),
        'says': [(([(1, 14), (15, 40), (41, 60)], 33), '1')],
        'claims': [
            (([(1, 9)], 4), '-1'),
            (([(5, 9)], 2), 'never ends'),
            (([(1, 9)], 4), '-1'),
        ],
    },
    'first-true-search-do-3-rebuild': {
        'call': 'first_hot',
        'brute': lambda xs, x: first_true(v >= x for v in xs),
        'tests': [([], 5), ([5], 5), ([5], 3), ([3], 5), ([2, 5], 5), ([2, 5], 1), ([4, 4, 4], 4), ([2, 4, 4, 4, 6], 4), ([1, 3, 5, 7], 6), ([1, 3, 5, 7], 9), ([1, 1, 1, 2, 2], 2), ([1, 2, 2, 2, 2, 2], 2)],
        'random': lambda rng: (level(rng), rng.randrange(-1, 8)),
        'says': [(([80, 120, 180, 200], 150), '2')],
        'claims': [
            (([4, 4, 4], 4), '1', 2),
            (([4, 4, 4], 4), '2', 2),
        ],
    },
    'lower-and-upper-bound-do-3-rebuild': {
        'call': 'last_affordable',
        'brute': lambda prices, money: sum(p <= money for p in prices) - 1,
        'tests': [([], 5), ([5], 5), ([5], 3), ([3], 5), ([2, 5], 5), ([2, 5], 1), ([4, 4, 4], 4), ([2, 4, 4, 4, 6], 4), ([1, 3, 5, 7], 6), ([1, 3, 5, 7], 9), ([1, 1, 1, 2, 2], 2), ([1, 2, 2, 2, 2, 2], 2), ([3, 8], 5), ([3, 4, 5], 6)],
        'random': lambda rng: (level(rng), rng.randrange(-1, 8)),
        'says': [(([20, 20, 30, 45], 35), '2')],
        'claims': [
            (([5], 5), '-1'),
            (([3, 8], 5), '-1'),
            (([3, 4, 5], 6), '0', {2: 'high = middle - 1', 3: 'low = middle + 1'}),
        ],
    },
    'half-open-ranges-do-3-rebuild': {
        'call': 'first_long',
        'brute': lambda xs, x: first_true(v >= x for v in xs),
        'tests': [([], 5), ([5], 5), ([5], 3), ([3], 5), ([2, 5], 5), ([2, 5], 1), ([4, 4, 4], 4), ([2, 4, 4, 4, 6], 4), ([1, 3, 5, 7], 6), ([1, 3, 5, 7], 9), ([1, 1, 1, 2, 2], 2), ([1, 2, 2, 2, 2, 2], 2)],
        'random': lambda rng: (level(rng), rng.randrange(-1, 8)),
        'says': [(([2, 3, 3, 5, 6], 4), '3')],
        'claims': [
            (([5], 5), 'never ends'),
            (([2, 5], 5), '0'),
            (([3], 5), 'never ends', {4: 'middle'}),
        ],
    },
    'first-true-search-solve-1-transfer': {
        'call': 'missing_ticket',
        'brute': lambda tickets: next(i for i in range(len(tickets) + 1) if i not in tickets),
        'tests': [([],), ([0],), ([1],), ([0, 1],), ([0, 2],), ([1, 2],), ([0, 1, 2, 4, 5],), ([0, 1, 3, 4, 5, 6],), ([1, 2, 3, 4, 5],), ([0, 1, 2, 3, 4],)],
        'random': lambda rng: (lambda n: ((lambda gap: [i for i in range(n + 1) if i != gap])(rng.randint(0, n)),))(rng.randint(0, 12)),
        'says': [(([0, 1, 2, 4, 5],), '3')],
        'claims': [
            (([0, 1],), '0'),
            (([0, 2],), '2'),
            (([1, 2],), '1'),
        ],
    },
    'first-true-search-solve-2-rebuild': {
        'call': 'first_late',
        'brute': lambda xs, x: first_true(v > x for v in xs),
        'tests': [([], 5), ([5], 5), ([5], 3), ([3], 5), ([2, 5], 5), ([2, 5], 1), ([4, 4, 4], 4), ([2, 4, 4, 4, 6], 4), ([1, 3, 5, 7], 6), ([1, 3, 5, 7], 9), ([1, 1, 1, 2, 2], 2), ([1, 2, 2, 2, 2, 2], 2), ([4, 5, 6], 3)],
        'random': lambda rng: (level(rng), rng.randrange(-1, 8)),
        'says': [(([1, 4, 6, 8, 9], 3), '2')],
        'claims': [
            (([5], 3), 'never ends'),
            (([4, 5, 6], 3), '2'),
        ],
    },
    'lower-and-upper-bound-solve-1-transfer': {
        'call': 'count_ages',
        'brute': lambda ages, youngest, oldest: sum(youngest <= a <= oldest for a in ages),
        'tests': [([], 1, 9), ([7], 5, 7), ([5], 5, 7), ([5, 5, 5], 5, 5), ([4, 5, 7, 8], 5, 7), ([4, 8], 5, 7), ([1, 2, 2, 3, 3, 3, 9], 2, 3), ([10, 20], 1, 5)],
        'random': lambda rng: (lambda a: (level(rng), a, a + rng.randrange(5)))(rng.randrange(6)),
        'says': [(([12, 15, 15, 18, 21, 30], 15, 21), '4')],
        'claims': [
            (([7], 5, 7), '0'),
            (([5], 5, 7), '0'),
        ],
    },
    'lower-and-upper-bound-solve-2-rebuild': {
        'call': 'next_bus',
        'brute': lambda times, now: next((t for t in times if t >= now), None),
        'tests': [([], 5), ([5], 5), ([5], 3), ([3], 5), ([2, 5], 5), ([2, 5], 1), ([4, 4, 4], 4), ([2, 4, 4, 4, 6], 4), ([1, 3, 5, 7], 6), ([1, 3, 5, 7], 9), ([1, 1, 1, 2, 2], 2), ([1, 2, 2, 2, 2, 2], 2), ([1, 4], 5)],
        'random': lambda rng: (level(rng), rng.randrange(-1, 8)),
        'says': [(([10, 25, 40], 25), '40')],
        'claims': [
            (([5], 3), 'None'),
            (([1, 4], 5), '1'),
        ],
    },
    'half-open-ranges-solve-1-rebuild': {
        'call': 'place_behind',
        'brute': lambda xs, x: first_true(v > x for v in xs),
        'tests': [([], 5), ([5], 5), ([5], 3), ([3], 5), ([2, 5], 5), ([2, 5], 1), ([4, 4, 4], 4), ([2, 4, 4, 4, 6], 4), ([1, 3, 5, 7], 6), ([1, 3, 5, 7], 9), ([1, 1, 1, 2, 2], 2), ([1, 2, 2, 2, 2, 2], 2)],
        'random': lambda rng: (level(rng), rng.randrange(-1, 8)),
        'says': [(([1, 2, 2, 5], 2), '3')],
        'claims': [
            (([4, 4, 4], 4), '0', 2),
            (([3], 5), 'never ends', 3),
        ],
    },
    'half-open-ranges-solve-2-transfer': {
        'call': 'own_place',
        'brute': lambda numbers: next((i for i, n in enumerate(numbers) if i == n), -1),
        'tests': [([],), ([0],), ([3],), ([-2],), ([0, 3],), ([-1, 1],), ([-3, -1, 2, 5],), ([-4, 0, 1, 3],), ([0, 1, 2, 3],), ([-5, -4, -3, 0, 4],), ([1, 2, 3, 4],), ([-2, 0, 3, 4, 9],)],
        'random': lambda rng: (sorted(rng.sample(range(-5, 9), rng.randint(0, 8))),),
        'says': [(([-3, 0, 1, 3, 7],), '3')],
        'claims': [
            (([0],), 'never ends'),
            (([0, 3],), '-1'),
            (([3],), '0'),
        ],
    },
    'rotated-order-do-3-rebuild': {
        'call': 'halves_in_order',
        'brute': lambda books: (lambda m: [books[: m + 1] == sorted(books[: m + 1]), books[m:] == sorted(books[m:])])((len(books) - 1) // 2),
        'tests': [([7],), ([5, 1],), ([1, 5],), ([1, 2, 3],), ([2, 3, 1],), ([3, 1, 2],), ([5, 6, 8, 9, 1, 3, 4],), ([8, 9, 1, 3, 4, 5, 6],), ([4, 1, 2, 3],), ([2, 3, 4, 1],)],
        'random': lambda rng: (shift(rng, rising(rng, 8, 1)),),
        'says': [(([6, 8, 9, 1, 4],), '[True, False]')],
        'claims': [
            (([5, 1],), '[False, True]'),
            (([7],), '[False, True]'),
            (([1, 2, 3],), '[True, False]'),
        ],
    },
    'which-half-to-keep-do-3-rebuild': {
        'call': 'find_volume',
        'brute': lambda books, wanted: place(books, wanted),
        'tests': [([], 5), ([5], 5), ([5], 3), ([2, 6], 6), ([6, 2], 6), ([6, 2], 2), ([5, 6, 1], 5), ([6, 1, 2], 2), ([1, 3, 4], 1), ([5, 6, 8, 9, 1, 3, 4], 1), ([5, 6, 8, 9, 1, 3, 4], 7), ([7, 9, 1, 2, 3, 5], 9), ([7, 9, 1, 2, 3, 5], 5), ([2, 3, 4, 7, 9, 1], 1)],
        'random': lambda rng: (shift(rng, rising(rng)), rng.randrange(20)),
        'says': [(([5, 6, 8, 9, 1, 3, 4], 3), '5')],
        'claims': [
            (([5, 6, 1], 5), '-1', 2),
            (([6, 1, 2], 2), '-1', 3),
        ],
    },
    'rotation-with-repeats-do-3-rebuild': {
        'call': 'holds',
        'brute': lambda books, wanted: wanted in books,
        'tests': [([], 1), ([4], 4), ([4], 1), ([2, 5, 2], 2), ([4, 1, 4, 4, 4], 1), ([4, 4, 4, 1, 4], 1), ([1, 3, 4], 1), ([4, 4, 4, 4], 1), ([3, 4, 1, 1, 3], 4), ([5, 1, 2, 2, 5, 5], 2), ([2, 2, 3, 0, 1], 0), ([2, 2, 3, 0, 1], 5)],
        'random': lambda rng: (shift(rng, level(rng)), rng.randrange(7)),
        'says': [(([4, 4, 4, 1, 4], 1), 'True')],
        'claims': [
            (([2, 5, 2], 2), 'False'),
            (([4, 1, 4, 4, 4], 1), 'False'),
            (([1, 3, 4], 1), 'False'),
        ],
    },
    'rotated-order-solve-1-transfer': {
        'call': 'oldest_entry',
        'brute': lambda times: times.index(min(times)),
        'tests': [([7],), ([5, 1],), ([1, 5],), ([1, 2, 3],), ([2, 3, 1],), ([3, 1, 2],), ([5, 6, 8, 9, 1, 3, 4],), ([9, 1, 3, 4, 5, 6, 8],), ([3, 4, 5, 6, 8, 9, 1],), ([4, 6, 1, 2],)],
        'random': lambda rng: (shift(rng, rising(rng, 8, 1)),),
        'says': [(([41, 55, 8, 13, 29],), '2')],
        'claims': [
            (([1, 2, 3],), '2'),
            (([5, 1],), 'never ends'),
            (([3, 1, 2],), '0'),
        ],
    },
    'rotated-order-solve-2-rebuild': {
        'call': 'is_shifted',
        'brute': lambda numbers: any(numbers[k:] + numbers[:k] == sorted(numbers) for k in range(len(numbers) + 1)),
        'tests': [([],), ([5],), ([1, 3, 2],), ([1, 2, 5, 3],), ([2, 1],), ([3, 2, 1],), ([4, 5, 1, 2],), ([1, 2, 3, 4],), ([7, 9, 1, 8],), ([3, 1, 2, 5],), ([2, 2, 1, 2],)],
        'random': lambda rng: ([rng.randrange(6) for _ in range(rng.randint(0, 5))],),
        'says': [(([1, 3, 2],), 'True')],
        'claims': [
            (([1, 2, 5, 3],), 'True'),
            (([5],), 'IndexError'),
        ],
    },
    'which-half-to-keep-solve-1-transfer': {
        'call': 'locate',
        'brute': lambda cards, start, wanted: place(cards, wanted),
        'tests': [([], 0, 3), ([4], 0, 4), ([4], 0, 1), ([5, 1], 1, 5), ([5, 1], 1, 1), ([1, 5], 0, 5), ([3, 1, 2], 1, 3), ([3, 1, 2], 1, 2), ([2, 3, 1], 2, 3), ([5, 6, 8, 9, 1, 3, 4], 4, 9), ([5, 6, 8, 9, 1, 3, 4], 4, 1), ([5, 6, 8, 9, 1, 3, 4], 4, 7), ([5, 6, 8, 9, 1, 3, 4], 4, 4)],
        'random': lambda rng: (lambda xs: (xs, xs.index(min(xs)) if xs else 0, rng.randrange(20)))(shift(rng, rising(rng))),
        'says': [(([12, 15, 3, 7, 9], 2, 15), '1')],
        'claims': [
            (([5, 1], 1, 5), 'IndexError'),
            (([5, 1], 1, 1), '0'),
            (([2, 3, 1], 2, 3), '-1'),
        ],
    },
    'which-half-to-keep-solve-2-rebuild': {
        'call': 'half_of',
        'brute': lambda numbers, wanted: "left" if wanted in numbers[: (len(numbers) - 1) // 2 + 1] else "right",
        'tests': [([4], 4), ([6, 1, 2], 6), ([6, 1, 2], 2), ([6, 1, 2], 1), ([1, 2], 2), ([2, 1], 1), ([2, 1], 2), ([5, 6, 8, 9, 1, 3, 4], 3), ([5, 6, 8, 9, 1, 3, 4], 5), ([8, 9, 1, 3, 4, 5, 6], 9), ([8, 9, 1, 3, 4, 5, 6], 5)],
        'random': lambda rng: (lambda xs: (xs, rng.choice(xs)))(shift(rng, rising(rng, 8, 1))),
        'says': [(([8, 9, 1, 3, 4, 5, 6], 4), "'left'")],
        'claims': [
            (([6, 1, 2], 6), "'right'"),
            (([6, 1, 2], 2), "'left'"),
        ],
    },
    'rotation-with-repeats-solve-1-transfer': {
        'call': 'lowest',
        'brute': lambda prices: min(prices),
        'tests': [([4],), ([3, 1],), ([1, 3],), ([3, 1, 2],), ([3, 3, 3, 1, 3],), ([3, 1, 3, 3, 3],), ([2, 2, 2],), ([5, 6, 1, 2, 2],), ([2, 2, 5, 6, 1],), ([1, 1, 2, 3],), ([4, 4, 1, 1, 4],)],
        'random': lambda rng: (shift(rng, level(rng, 8, 1)),),
        'says': [(([20, 35, 35, 10, 20],), '10')],
        'claims': [
            (([3, 3, 3, 1, 3],), '3', 3),
            (([3, 1, 2],), '3', 2),
        ],
    },
    'search-on-the-answer-do-3-rebuild': {
        'call': 'slowest_speed',
        'brute': lambda xs, hours: next(s for s in range(1, max(xs) + 1) if sum(rounded_up(n, s) for n in xs) <= hours),
        'tests': [([4], 2), ([1], 1), ([7, 3, 9], 5), ([7, 3, 9], 3), ([7, 3, 9], 30), ([5, 5, 5], 4), ([10, 4, 3], 4), ([1, 1], 2), ([8], 3), ([2, 6], 4), ([5], 1)],
        'random': lambda rng: (lambda xs: (xs, len(xs) + rng.randrange(6)))([rng.randint(1, 12) for _ in range(rng.randint(1, 4))]),
        'says': [(([10, 4, 3], 4), '5')],
        'claims': [
            (([4], 2), '4', 1),
            (([4], 2), 'never ends', 2),
        ],
    },
    'feasibility-check-do-3-rebuild': {
        'call': 'hours_needed',
        'brute': lambda streets, speed: sum(rounded_up(n, speed) for n in streets),
        'tests': [([], 3), ([7], 4), ([8], 4), ([3], 4), ([7, 3, 9], 5), ([7, 3, 9], 1), ([1, 1, 1], 9), ([12, 13], 6), ([5, 5], 5)],
        'random': lambda rng: ([rng.randint(1, 15) for _ in range(rng.randint(0, 5))], rng.randint(1, 8)),
        'says': [(([7, 3, 9], 4), '6')],
        'claims': [
            (([7], 4), '3'),
            (([8], 4), '3'),
            (([8], 4), '3'),
        ],
    },
    'monotone-answers-do-3-rebuild': {
        'call': 'longest_piece',
        'brute': lambda ropes, pieces: max([0] + [n for n in range(1, max(ropes) + 1) if sum(r // n for r in ropes) >= pieces]),
        'tests': [([3], 1), ([3], 3), ([3], 4), ([1], 1), ([5, 9], 3), ([5, 9], 14), ([5, 9], 15), ([4, 4, 4], 6), ([10, 2], 2), ([7, 8, 9], 5)],
        'random': lambda rng: ([rng.randint(1, 15) for _ in range(rng.randint(1, 4))], rng.randint(1, 12)),
        'says': [(([8, 5, 11], 5), '4')],
        'claims': [
            (([3], 1), 'never ends'),
            (([3], 3), '2'),
            (([3], 3), 'never ends'),
        ],
    },
    'search-on-the-answer-solve-1-transfer': {
        'call': 'longest_side',
        'brute': lambda tiles: max(s for s in range(tiles + 1) if s * s <= tiles),
        'tests': [(0,), (1,), (2,), (3,), (4,), (8,), (9,), (10,), (24,), (25,), (99,)],
        'random': lambda rng: (rng.randint(0, 150),),
        'says': [((30,), '5')],
        'claims': [
            ((1,), 'never ends'),
            ((1,), '0'),
            ((2,), 'never ends'),
        ],
    },
    'search-on-the-answer-solve-2-rebuild': {
        'call': 'pages_a_day',
        'brute': lambda xs, hours: next(s for s in range(1, max(xs) + 1) if sum(rounded_up(n, s) for n in xs) <= hours),
        'tests': [([4], 2), ([1], 1), ([7, 3, 9], 5), ([7, 3, 9], 3), ([7, 3, 9], 30), ([5, 5, 5], 4), ([10, 4, 3], 4), ([1, 1], 2), ([8], 3), ([2, 6], 4), ([5], 1), ([5], 1)],
        'random': lambda rng: (lambda xs: (xs, len(xs) + rng.randrange(6)))([rng.randint(1, 12) for _ in range(rng.randint(1, 4))]),
        'says': [(([10, 4, 3], 4), '4')],
        'claims': [
            (([1], 1), 'ZeroDivisionError'),
            (([5], 1), '1'),
        ],
    },
    'feasibility-check-solve-1-rebuild': {
        'call': 'days_needed',
        'brute': lambda jobs, minutes: next(k for k in range(1, len(jobs) + 1) if any(all(sum(p) <= minutes for p in ps) for ps in parts(jobs, k))),
        'tests': [([5], 5), ([2, 2, 1], 3), ([3, 3, 1], 3), ([1, 1, 1], 9), ([4, 2, 3, 3], 6), ([5, 1, 5, 1], 5), ([1, 2, 3, 4], 4), ([6, 6, 6], 6), ([2, 2, 2, 2], 4)],
        'random': lambda rng: (lambda xs: (xs, max(xs) + rng.randrange(5)))([rng.randint(1, 6) for _ in range(rng.randint(1, 6))]),
        'says': [(([30, 50, 20, 40, 10], 80), '2')],
        'claims': [
            (([5], 5), '2', 2),
            (([2, 2, 1], 3), '3', 2),
        ],
    },
    'feasibility-check-solve-2-transfer': {
        'call': 'all_lit',
        'brute': lambda lamps, length, reach: all(any(abs(x / 2 - lamp) <= reach for lamp in lamps) for x in range(2 * length + 1)),
        'tests': [([], 4, 2), ([3], 5, 3), ([3], 6, 3), ([3], 7, 3), ([4], 5, 3), ([2, 6], 8, 2), ([2, 7], 9, 2), ([1, 9], 10, 3), ([1, 5, 9], 10, 2), ([0, 0, 5], 5, 3), ([2, 3], 9, 2)],
        'random': lambda rng: (lambda n: (sorted(rng.randint(0, n) for _ in range(rng.randint(0, 4))), n, rng.randint(0, 5)))(rng.randint(1, 12)),
        'says': [(([2, 6, 11], 12, 3), 'True')],
        'claims': [
            (([3], 5, 3), 'False'),
            (([3], 5, 3), 'False'),
            (([3], 6, 3), 'False'),
        ],
    },
    'monotone-answers-solve-1-transfer': {
        'call': 'minutes_until',
        'brute': lambda machines, amount: next(t for t in range(1, 200) if sum(t // m for m in machines) >= amount),
        'tests': [([1], 1), ([2], 1), ([2], 2), ([1, 1], 2), ([2, 2], 2), ([2, 3], 5), ([5, 7], 1), ([3, 3, 3], 4), ([2, 4, 4], 7), ([6, 1], 7)],
        'random': lambda rng: ([rng.randint(1, 8) for _ in range(rng.randint(1, 4))], rng.randint(1, 9)),
        'says': [(([2, 3, 6], 4), '6')],
        'claims': [
            (([2, 2], 2), '1', 1),
            (([1, 1], 2), '2', 2),
        ],
    },
    'monotone-answers-solve-2-rebuild': {
        'call': 'full_steps',
        'brute': lambda blocks: max(k for k in range(blocks + 1) if sum(range(k + 1)) <= blocks),
        'tests': [(0,), (1,), (2,), (3,), (5,), (6,), (7,), (10,), (14,), (15,), (40,)],
        'random': lambda rng: (rng.randint(0, 120),),
        'says': [((3,), 'never ends')],
        'claims': [
            ((1,), 'never ends'),
            ((6,), 'never ends'),
        ],
    },
}
