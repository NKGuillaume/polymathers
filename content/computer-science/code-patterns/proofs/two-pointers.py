from itertools import combinations


def some(rng, pool, most=7, least=0):
    return [rng.choice(pool) for _ in range(rng.randint(least, most))]


def in_order(rng, top=15, most=7, least=0):
    return sorted(some(rng, range(1, top), most, least))


def pairs(xs):
    return list(combinations(xs, 2))


def trios(xs):
    return list(combinations(xs, 3))


def groups_of_people(people, limit):
    if not people:
        return 0
    rest = people[1:]
    ways = [groups_of_people(rest, limit)]
    ways += [groups_of_people(rest[:i] + rest[i + 1 :], limit) for i, p in enumerate(rest) if people[0] + p <= limit]
    return 1 + min(ways)


def places_with(prices, goal):
    return [[i, k] for i, k in pairs(range(len(prices))) if prices[i] + prices[k] == goal]


def one_pair(rng):
    while True:
        prices, goal = some(rng, range(1, 20), 6), rng.randint(2, 30)
        if len(places_with(prices, goal)) < 2:
            return prices, goal


def first_or_empty(found):
    return list(min(found)) if found else []


def copies(xs, most):
    return [x for i, x in enumerate(xs) if xs[:i].count(x) < most]


def last_of_day(rows):
    return [row for i, row in enumerate(rows) if row[0] not in [day for day, _ in rows[i + 1 :]]]


def days(rng):
    names = ["Mon", "Tue", "Wed", "Thu"]
    return ([(name, rng.randint(1, 9)) for name in names for _ in range(rng.randint(0, 3))],)


def pool(walls, i, k):
    return min(walls[i], walls[k]) * (k - i)


def best_pool(walls):
    all_pools = [(pool(walls, i, k), k - i, [i, k]) for i, k in pairs(range(len(walls)))]
    return max(all_pools)[2] if all_pools and max(all_pools)[0] > 0 else []

PROOF = {
    'two-pointers-do-3-rebuild': {
        'call': 'two_books',
        'brute': lambda shelf, gap: first_or_empty([p for p in pairs(shelf) if sum(p) == gap]),
        'tests': [([3, 9, 13, 20], 22), ([], 10), ([5], 10), ([2, 5, 8], 13), ([2, 5, 8], 7), ([5, 5], 10), ([1, 4, 6, 9], 10), ([1, 2, 3], 50), ([2, 5, 8, 11], 16), ([4, 9], 5)],
        'random': lambda r: (in_order(r), r.randint(2, 28)),
        'says': [(([3, 9, 13, 20], 22), '[9, 13]')],
        'claims': [
            (([2, 5, 8], 13), '[]', 3),
            (([5], 10), '[5, 5]', 1),
        ],
    },
    'safe-pointer-moves-do-3-rebuild': {
        'call': 'kayaks',
        'brute': groups_of_people,
        'tests': [([50, 60, 70], 120), ([], 100), ([50], 120), ([60, 100], 120), ([50, 60], 120), ([40, 50, 60, 70], 110), ([50, 50, 50], 120), ([90, 95], 100), ([30, 40, 80, 90], 120)],
        'random': lambda r: (sorted(some(r, range(40, 100, 5), 6)), r.randrange(100, 160, 5)),
        'says': [(([50, 60, 70], 120), '2')],
        'claims': [
            (([50], 120), '0', 1),
            (([50, 60], 120), '0', 3),
            (([60, 100], 120), '1'),
        ],
    },
    'two-pointers-or-map-do-3-rebuild': {
        'call': 'places_of_pair',
        'brute': lambda prices, goal: first_or_empty(places_with(prices, goal)),
        'tests': [([30, 22, 8, 17], 25), ([], 5), ([5], 10), ([5, 5], 10), ([9, 4, 6], 10), ([1, 2, 9], 11), ([3, 1, 2], 50), ([7, 1, 3], 8), ([12, 3, 5], 8)],
        'random': one_pair,
        'says': [(([30, 22, 8, 17], 25), '[2, 3]')],
        'claims': [
            (([30, 22, 8, 17], 25), '[]'),
            (([30, 22, 8, 17], 25), '[8, 17]'),
            (([9, 4, 6], 10), '[]'),
        ],
    },
    'two-pointers-solve-1-transfer': {
        'call': 'far_to_near',
        'brute': lambda places: sorted([abs(p) for p in places], reverse=True),
        'tests': [([-7, -2, 3, 5],), ([],), ([4],), ([-4],), ([-7, 5],), ([3, 5],), ([-5, -3],), ([-3, 0, 3],), ([-9, -8, 1],)],
        'random': lambda r: (sorted(some(r, range(-9, 10))),),
        'says': [(([-7, -2, 3, 5],), '[7, 5, 3, 2]')],
        'claims': [
            (([-7, 5],), '[7]'),
            (([-7, 5],), '[5, 7]'),
            (([3, 5],), 'IndexError'),
        ],
    },
    'safe-pointer-moves-solve-1-transfer': {
        'call': 'pairs_that_fit',
        'brute': lambda parcels, limit: sum(a + b <= limit for a, b in pairs(parcels)),
        'tests': [([1, 3, 4, 8], 7), ([], 5), ([4], 9), ([1, 2], 5), ([5, 6], 3), ([1, 2, 3], 10), ([2, 2, 2, 2], 4), ([1, 5, 9, 12], 13)],
        'random': lambda r: (in_order(r), r.randint(2, 28)),
        'says': [(([1, 3, 4, 8], 7), '3')],
        'claims': [
            (([5, 6], 3), '1'),
            (([1, 2, 3], 10), '2'),
            (([1, 2], 5), '2'),
        ],
    },
    'safe-pointer-moves-solve-2-rebuild': {
        'call': 'can_fill',
        'brute': lambda sizes, goal: any(a + b == goal for a, b in pairs(sizes)),
        'tests': [([2, 5, 9, 14], 14), ([], 4), ([2], 4), ([2, 5, 9], 14), ([2, 5, 9], 7), ([3, 3], 6), ([1, 4, 6], 20)],
        'random': lambda r: (in_order(r), r.randint(2, 28)),
        'says': [(([2, 5, 9, 14], 14), 'False')],
        'claims': [
            (([2, 5, 9], 14), 'False'),
            (([2, 5, 9], 7), 'False'),
        ],
    },
    'two-pointers-or-map-solve-2-transfer': {
        'call': 'meal_for',
        'brute': lambda starters, mains, voucher: any(a + b == voucher for a in starters for b in mains),
        'tests': [([4, 6], [9, 14, 18], 20), ([], [9], 9), ([4], [], 4), ([6], [14], 20), ([4, 6], [9, 14], 20), ([4, 6], [9, 14], 13), ([1, 2, 3, 4], [5], 9), ([5], [5, 6], 12), ([3, 8], [10, 12], 18), ([5], [6], 3)],
        'random': lambda r: (in_order(r, 12, 5), in_order(r, 12, 5), r.randint(2, 22)),
        'says': [(([4, 6], [9, 14, 18], 20), 'True')],
        'claims': [
            (([4, 6], [9, 14], 20), 'IndexError'),
            (([6], [14], 20), 'False'),
            (([4, 6], [9, 14], 20), 'False'),
        ],
    },
    'two-pointers-or-map-solve-3-rebuild': {
        'call': 'has_pair',
        'brute': lambda numbers, goal: any(a + b == goal for a, b in pairs(numbers)),
        'tests': [([20, 8, 40, 12], 48), ([], 4), ([4], 8), ([4, 4], 8), ([9, 1, 5], 6), ([5, 9, 1], 10), ([3, 1, 2], 9)],
        'random': lambda r: (some(r, range(1, 15)), r.randint(2, 28)),
        'says': [(([20, 8, 40, 12], 48), 'False')],
        'claims': [
            (([20, 8, 40, 12], 48), 'TypeError'),
            (([5, 9, 1], 10), 'False'),
        ],
    },
    'read-and-write-pointers-do-3-rebuild': {
        'call': 'full_jars',
        'brute': lambda row: [x for x in row if x > 0],
        'tests': [([3, 0, 4, 0, 5],), ([],), ([0],), ([4],), ([0, 4],), ([4, 5],), ([0, 0, 7, 7],), ([1, 0, 0, 2, 3, 0],)],
        'random': lambda r: (some(r, [0, 0, 1, 2, 3, 4]),),
        'says': [(([3, 0, 4, 0, 5],), '[3, 4, 5]')],
        'claims': [
            (([0, 4],), '[0]', 3),
            (([4, 5],), '[5]', 4),
            (([4],), 'IndexError'),
        ],
    },
    'write-boundary-rule-do-3-rebuild': {
        'call': 'one_of_each',
        'brute': lambda prices: copies(prices, 1),
        'tests': [([2, 2, 3, 3, 3, 5],), ([],), ([4],), ([4, 4],), ([4, 5],), ([1, 1, 2, 2],), ([1, 2, 3],), ([7, 7, 7, 8, 9, 9],)],
        'random': lambda r: (in_order(r, 7),),
        'says': [(([2, 2, 3, 3, 3, 5],), '[2, 3, 5]')],
        'claims': [
            (([4, 5],), '[4]', 2),
            (([4, 4],), '[]', 2),
            (([4],), 'IndexError'),
        ],
    },
    'in-place-filtering-do-3-rebuild': {
        'call': 'keep_large',
        'brute': lambda amounts, least: [x for x in amounts if x >= least],
        'tests': [([5, 1, 8, 4], 4), ([], 3), ([2], 3), ([3], 3), ([5, 1, 8], 4), ([1, 2, 9], 5), ([1, 2, 1], 5), ([6, 7, 8], 5)],
        'random': lambda r: (some(r, range(1, 9)), r.randint(1, 9)),
        'says': [(([5, 1, 8, 4], 4), '[5, 8, 4]')],
        'claims': [
            (([5, 1, 8], 4), '[1]'),
            (([5, 1, 8], 4), '[8]'),
            (([1, 2, 9], 5), '[9, 9]'),
        ],
    },
    'read-and-write-pointers-solve-1-rebuild': {
        'call': 'without',
        'brute': lambda names, gone: [n for n in names if n != gone],
        'tests': [(['Ana', 'Ben', 'Cy', 'Ben'], 'Ben'), ([], 'Ana'), (['Ana'], 'Ana'), (['Ana'], 'Ben'), (['Ana', 'Ben'], 'Ben'), (['Ben', 'Ben', 'Cy'], 'Ben'), (['Cy', 'Ana', 'Ben', 'Ana'], 'Ana')],
        'random': lambda r: (some(r, ["Ana", "Ben", "Cy"]), r.choice(["Ana", "Ben", "Cy"])),
        'says': [((['Ana', 'Ben', 'Cy', 'Ben'], 'Ben'), "['Ana', 'Cy']")],
        'claims': [
            ((['Ben', 'Ana', 'Cy'], 'Ben'), "['Ben', 'Ana', 'Cy']"),
            ((['Ana', 'Ben'], 'Ben'), "['Ben']"),
            ((['Ana', 'Ben'], 'Ben'), "['Ben']"),
        ],
    },
    'read-and-write-pointers-solve-2-transfer': {
        'call': 'move_up',
        'brute': lambda seats: [s for s in seats if s != "-"] + [s for s in seats if s == "-"],
        'tests': [(['Ana', '-', 'Ben', '-', 'Cy'],), ([],), (['-'],), (['Ana'],), (['-', 'Ana'],), (['Ana', '-'],), (['-', '-', 'Ben', 'Cy'],)],
        'random': lambda r: (some(r, ["-", "-", "Ana", "Ben", "Cy"]),),
        'says': [((['Ana', '-', 'Ben', '-', 'Cy'],), "['Ana', 'Ben', 'Cy', '-', '-']")],
        'claims': [
            ((['-', 'Ana'],), "['-', '-']"),
            ((['-', 'Ana'],), "['Ana', 'Ana']"),
            ((['-', 'Ana'],), "['Ana', 'Ana']"),
        ],
    },
    'write-boundary-rule-solve-1-rebuild': {
        'call': 'at_most_two',
        'brute': lambda stamps: copies(stamps, 2),
        'tests': [([4, 4, 4, 7, 7],), ([],), ([1],), ([1, 1],), ([1, 1, 1, 1],), ([1, 2],), ([1, 2, 3],), ([1, 1, 2, 2, 2, 3, 3],)],
        'random': lambda r: (in_order(r, 6, 8),),
        'says': [(([4, 4, 4, 7, 7],), '[4, 4, 7]')],
        'claims': [
            (([1, 2, 3],), '[1, 2]'),
            (([1, 2],), '[2]'),
        ],
    },
    'write-boundary-rule-solve-2-transfer': {
        'call': 'last_of_day',
        'brute': last_of_day,
        'tests': [([('Mon', 3), ('Mon', 5), ('Tue', 2)],), ([],), ([('Mon', 3)],), ([('Mon', 3), ('Tue', 5)],), ([('Mon', 3), ('Mon', 5)],), ([('Mon', 1), ('Mon', 2), ('Mon', 3)],), ([('Mon', 1), ('Tue', 2), ('Tue', 3), ('Wed', 4)],)],
        'random': days,
        'says': [(([('Mon', 3), ('Mon', 5), ('Tue', 2)],), "[('Mon', 5), ('Tue', 2)]")],
        'claims': [
            (([('Mon', 3), ('Tue', 5)],), "[('Tue', 5)]"),
            (([('Mon', 3), ('Mon', 5)],), "[('Mon', 3), ('Mon', 5)]"),
            (([('Mon', 3), ('Mon', 5), ('Tue', 2)],), 'IndexError'),
        ],
    },
    'in-place-filtering-solve-1-rebuild': {
        'call': 'remove_blanks',
        'brute': lambda words: [w for w in words if w],
        'tests': [(['a', '', '', 'b'],), ([],), ([''],), (['a'],), (['', ''],), (['a', 'b'],), (['', 'a', '', '', 'b', ''],)],
        'random': lambda r: (some(r, ["", "", "a", "b"]),),
        'says': [((['a', '', '', 'b'],), 'IndexError')],
        'claims': [
            ((['', ''],), "['']"),
            ((['a'],), 'IndexError'),
        ],
    },
    'in-place-filtering-solve-2-transfer': {
        'call': 'throw_out',
        'brute': lambda bag, bad: sorted(x for x in bag if x != bad),
        'tests': [([3, 8, 3, 5], 3), ([], 3), ([3], 3), ([4], 3), ([3, 3], 3), ([7, 3, 5], 3), ([5, 3, 7], 3), ([5, 3], 3), ([1, 2, 6, 4], 9)],
        'random': lambda r: (some(r, range(1, 6)), r.randint(1, 5)),
        'says': [(([3, 8, 3, 5], 3), '[5, 8]')],
        'claims': [
            (([7, 3, 5], 3), '[7]'),
            (([5, 3, 7], 3), '[7, 7]'),
            (([5, 3], 3), '[3, 5]'),
        ],
    },
    'fix-one-then-scan-do-3-rebuild': {
        'call': 'three_fill',
        'brute': lambda sizes, gap: first_or_empty([t for t in trios(sorted(sizes)) if sum(t) == gap]),
        'tests': [([9, 2, 12, 4, 7], 20), ([], 5), ([2, 5], 9), ([3, 3, 3], 9), ([5, 1, 2], 8), ([1, 2, 4, 8], 13), ([1, 2, 4, 8], 11), ([6, 1, 5, 2, 3], 9), ([1, 2, 3], 50)],
        'random': lambda r: (some(r, range(1, 13)), r.randint(3, 34)),
        'says': [(([9, 2, 12, 4, 7], 20), '[4, 7, 9]')],
        'claims': [
            (([2, 5], 9), '[2, 2, 5]', 1),
            (([1, 2, 4, 8], 13), '[]', 4),
            (([1, 2, 5, 9], 12), '[1, 2, 5]'),
        ],
    },
    'skipping-equal-values-do-3-rebuild': {
        'call': 'all_trios',
        'brute': lambda sizes, gap: [list(t) for t in sorted(set(trios(sorted(sizes)))) if sum(t) == gap],
        'tests': [([1, 1, 3, 3, 5, 7], 9), ([], 5), ([2, 2], 6), ([2, 2, 2, 2], 6), ([1, 3, 5], 9), ([1, 3, 3, 5], 9), ([1, 1, 2, 4, 4, 5], 10), ([1, 2, 3], 30), ([2, 2, 2, 4, 4, 4], 8)],
        'random': lambda r: (some(r, range(1, 8)), r.randint(3, 20)),
        'says': [(([1, 1, 3, 3, 5, 7], 9), '[[1, 1, 7], [1, 3, 5]]')],
        'claims': [
            (([1, 3, 5], 9), 'IndexError'),
            (([1, 3, 3, 5], 9), '[[1, 3, 5], [1, 3, 5]]'),
            (([1, 3, 5], 9), 'IndexError'),
        ],
    },
    'sorted-scan-cost-do-3-rebuild': {
        'call': 'trios_that_fit',
        'brute': lambda weights, limit: sum(sum(t) <= limit for t in trios(weights)),
        'tests': [([5, 1, 4, 2], 10), ([], 5), ([1, 2], 9), ([1, 1, 1], 3), ([1, 1, 1, 1], 3), ([2, 3, 4], 8), ([1, 2, 3, 4, 5], 9), ([6, 1, 1, 2], 4)],
        'random': lambda r: (some(r, range(1, 10)), r.randint(3, 26)),
        'says': [(([5, 1, 4, 2], 10), '3')],
        'claims': [
            (([1, 1, 1, 1], 3), '3', 3),
            (([1, 1, 1], 3), '9', 1),
        ],
    },
    'fix-one-then-scan-solve-1-rebuild': {
        'call': 'trio_exists',
        'brute': lambda weights, load: any(sum(t) == load for t in trios(weights)),
        'tests': [([4, 1, 6], 11), ([], 3), ([5, 5], 10), ([5, 5], 15), ([6, 1, 4], 11), ([2, 2, 2], 6), ([1, 2, 3, 9], 13), ([1, 2, 3], 5), ([3, 1, 2], 4), ([1, 5, 6], 6)],
        'random': lambda r: (some(r, range(1, 13)), r.randint(3, 34)),
        'says': [(([4, 1, 6], 11), 'False')],
        'claims': [
            (([6, 1, 4], 11), 'False'),
            (([6, 1, 4], 11), 'False'),
        ],
    },
    'fix-one-then-scan-solve-2-transfer': {
        'call': 'one_is_a_sum',
        'brute': lambda numbers: any(a + b == c for a, b, c in trios(numbers)),
        'tests': [([3, 5, 7, 8],), ([],), ([4],), ([2, 4],), ([2, 2, 4],), ([3, 5, 8],), ([1, 3, 5, 8],), ([1, 4, 6],), ([2, 3, 4, 9, 12],), ([1, 1, 1],)],
        'random': lambda r: (in_order(r, 25, 6),),
        'says': [(([3, 5, 7, 8],), 'True')],
        'claims': [
            (([3, 5, 8],), 'False'),
            (([3, 5, 8],), 'False'),
            (([1, 3, 5, 8],), 'False'),
        ],
    },
    'skipping-equal-values-solve-1-rebuild': {
        'call': 'different_pairs',
        'brute': lambda sizes, goal: sorted(set(p for p in pairs(sizes) if sum(p) == goal)),
        'tests': [([2, 4, 4, 6], 8), ([], 4), ([4], 8), ([4, 4], 8), ([4, 4, 4], 8), ([3, 5], 8), ([2, 3, 3, 5], 8), ([3, 3, 5, 5], 8), ([1, 2], 9)],
        'random': lambda r: (in_order(r, 9), r.randint(2, 16)),
        'says': [(([2, 4, 4, 6], 8), '[(2, 6)]')],
        'claims': [
            (([2, 3, 3, 5], 8), '[(3, 5), (3, 5)]'),
            (([3, 5], 8), '[]'),
        ],
    },
    'skipping-equal-values-solve-2-transfer': {
        'call': 'score_runs',
        'brute': lambda scores: [(x, scores.count(x)) for x in sorted(set(scores))],
        'tests': [([5, 5, 7, 8, 8, 8],), ([],), ([4],), ([5, 5],), ([5, 7],), ([1, 2, 2],), ([1, 1, 1, 1],)],
        'random': lambda r: (in_order(r, 7),),
        'says': [(([5, 5, 7, 8, 8, 8],), '[(5, 2), (7, 1), (8, 3)]')],
        'claims': [
            (([5, 5],), 'IndexError'),
            (([5, 5],), '[(5, 3)]'),
            (([5, 7],), '[(5, 1)]'),
        ],
    },
    'sorted-scan-cost-solve-2-rebuild': {
        'call': 'most_totals',
        'brute': lambda n: len(pairs(range(n - 1))),
        'tests': [(6,), (0,), (1,), (2,), (3,), (4,), (10,)],
        'random': lambda r: (r.randint(0, 14),),
        'says': [((6,), '15')],
        'claims': [
            ((6,), '24'),
            ((6,), '6'),
        ],
    },
    'limiting-side-do-3-rebuild': {
        'call': 'amount',
        'brute': pool,
        'tests': [([5, 2, 9, 6], 0, 3), ([5, 2, 9, 6], 1, 2), ([5, 2, 9, 6], 2, 3), ([4, 4], 0, 1), ([0, 7, 3], 0, 2), ([1, 7, 3], 1, 2), ([3, 1, 1, 1, 8], 0, 4)],
        'random': lambda r: (lambda w: (w, *sorted(r.sample(range(len(w)), 2))))(some(r, range(0, 12), 7, 2)),
        'says': [(([5, 2, 9, 6], 0, 3), '15')],
        'claims': [
            (([5, 2, 9, 6], 0, 3), '18'),
            (([4, 9], 0, 1), '1'),
            (([5, 2, 9, 6], 0, 3), '20'),
        ],
    },
    'discarding-by-argument-do-3-rebuild': {
        'call': 'most_water',
        'brute': lambda walls: max([pool(walls, i, k) for i, k in pairs(range(len(walls)))], default=0),
        'tests': [([2, 6, 4, 7, 3],), ([],), ([5],), ([3, 8],), ([4, 4, 4],), ([4, 9, 3, 10, 5],), ([2, 9, 8, 1, 3],), ([1, 2, 9, 9, 2, 1],), ([7, 6, 5, 1, 1],), ([1, 1, 8, 9],)],
        'random': lambda r: (some(r, range(0, 14)),),
        'says': [(([2, 6, 4, 7, 3],), '12')],
        'claims': [
            (([2, 9, 8, 1, 3],), '8', 3),
            (([4, 4, 4],), '4', 2),
        ],
    },
    'best-so-far-do-3-rebuild': {
        'call': 'best_pool',
        'brute': best_pool,
        'tests': [([2, 6, 4, 7, 3],), ([],), ([5],), ([0, 0],), ([3, 8],), ([4, 4, 4],), ([4, 9, 3, 10, 5],), ([4, 8, 8],), ([1, 2, 9, 9, 2, 1],), ([9, 1, 1, 1],), ([0, 5, 5, 0],)],
        'random': lambda r: (some(r, range(0, 10)),),
        'says': [(([2, 6, 4, 7, 3],), '[1, 3]')],
        'claims': [
            (([4, 4, 4],), '[0, 1]', 2),
            (([4, 4, 4],), '[0, 0]', 5),
        ],
    },
    'limiting-side-solve-1-transfer': {
        'call': 'bicycles',
        'brute': lambda frames, wheels: sum(n <= frames and 2 * n <= wheels for n in range(1, frames + 1)),
        'tests': [(5, 8), (0, 0), (0, 6), (3, 0), (3, 7), (2, 9), (4, 8), (6, 3)],
        'random': lambda r: (r.randint(0, 9), r.randint(0, 19)),
        'says': [((5, 8), '4')],
        'claims': [
            ((5, 8), '5'),
            ((5, 8), '5'),
            ((5, 8), '5'),
        ],
    },
    'limiting-side-solve-2-rebuild': {
        'call': 'largest_sheet',
        'brute': lambda posts: max([pool(posts, i, k) for i, k in pairs(range(len(posts)))], default=0),
        'tests': [([7, 2, 5],), ([],), ([4],), ([3, 8],), ([8, 3],), ([4, 4, 4],), ([1, 9, 9, 1],)],
        'random': lambda r: (some(r, range(0, 12)),),
        'says': [(([7, 2, 5],), '14')],
        'claims': [
            (([3, 8],), '8'),
            (([3, 8],), '0'),
        ],
    },
    'discarding-by-argument-solve-1-transfer': {
        'call': 'largest_banner',
        'brute': lambda posts: max([min(posts[i], posts[k]) * len(posts[i + 1 : k]) for i, k in pairs(range(len(posts)))], default=0),
        'tests': [([1, 9, 2, 3, 8],), ([],), ([4],), ([4, 4],), ([4, 1, 5],), ([8, 3, 2, 9, 1],), ([2, 2, 2, 2],), ([1, 2, 3, 9, 9, 1, 9],), ([9, 1, 9, 1, 2],)],
        'random': lambda r: (some(r, range(0, 14)),),
        'says': [(([1, 9, 2, 3, 8],), '16')],
        'claims': [
            (([4, 4],), '4'),
            (([1, 9, 2, 3, 8],), '3'),
            (([1, 9, 2, 3, 8],), '3'),
        ],
    },
    'best-so-far-solve-1-rebuild': {
        'call': 'best_day',
        'brute': lambda sales: sales.index(max(sales)),
        'tests': [([3, 9, 5],), ([4],), ([0, 0],), ([7, 7],), ([9, 5],), ([1, 2, 3],), ([5, 8, 8, 6],), ([0, 0, 1, 1],)],
        'random': lambda r: (some(r, range(0, 10), 7, 1),),
        'says': [(([3, 9, 5],), '2')],
        'claims': [
            (([9, 5],), '1'),
            (([7, 7],), '1'),
        ],
    },
    'best-so-far-solve-2-transfer': {
        'call': 'largest_climb',
        'brute': lambda heights: max([b - a for a, b in pairs(heights)] + [0]),
        'tests': [([6, 2, 5, 9, 1, 4],), ([5],), ([2, 9, 4],), ([5, 2, 9],), ([9, 5, 2],), ([3, 3],), ([4, 8, 1, 3],), ([1, 6, 0, 9],)],
        'random': lambda r: (some(r, range(0, 14), 7, 1),),
        'says': [(([6, 2, 5, 9, 1, 4],), '7')],
        'claims': [
            (([2, 9, 4],), '2'),
            (([5, 2, 9],), '4'),
            (([5, 2, 9],), '4'),
        ],
    },
}
