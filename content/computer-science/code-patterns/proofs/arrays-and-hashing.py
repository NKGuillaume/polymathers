from itertools import combinations


def some(rng, pool, most=8, least=0):
    return [rng.choice(pool) for _ in range(rng.randint(least, most))]


def pairs(xs):
    return list(combinations(xs, 2))


def named(rng, make):
    return {name: make() for name in "ABCDEF"[: rng.randint(0, 6)]}


def first_back(xs):
    ends = [i for i in range(len(xs)) if xs[i] in xs[:i]]
    return xs[ends[0]] if ends else None


def shelves(books):
    if len(books) == 0:
        return 0
    fits = [n for n in range(1, len(books) + 1) if len(set(books[:n])) == n]
    return min(1 + shelves(books[n:]) for n in fits)


def nearest_pair(prices, voucher):
    ends = [(j, -i) for j in range(len(prices)) for i in range(j) if prices[i] + prices[j] == voucher]
    return [-min(ends)[1], min(ends)[0]] if ends else []


def by_label(rows):
    return {k: [n for q, n in rows if q == k] for k in dict.fromkeys(k for k, _ in rows)}


def same_parts(boxes):
    out = []
    for name, parts in boxes.items():
        home = next((g for g in out if sorted(boxes[g[0]]) == sorted(parts)), None)
        home.append(name) if home else out.append([name])
    return out


def shapes(tunes):
    return by_label([(tuple(n - t[0] for n in t), k) for k, t in tunes.items()])


def tally(xs):
    return {x: xs.count(x) for x in dict.fromkeys(xs)}


def ranking(votes):
    return sorted(dict.fromkeys(votes), key=lambda name: -votes.count(name))


def product(xs):
    total = 1
    for x in xs:
        total *= x
    return total


def without(xs):
    return [xs[:i] + xs[i + 1 :] for i in range(len(xs))]


def with_before(costs):
    return [sum(costs[:i]) for i in range(len(costs))], costs

PROOF = {
    'seen-set-do-3-rebuild': {
        'call': 'came_twice',
        'brute': lambda names: any(a == b for a, b in pairs(names)),
        'tests': [(['Lea', 'Tom', 'Lea'],), ([],), (['Lea'],), (['Lea', 'Lea'],), (['Lea', 'Tom'],), (['Tom', 'Lea', 'Ali', 'Mia'],), (['Tom', 'Lea', 'Ali', 'Lea'],)],
        'random': lambda r: (some(r, ["Lea", "Tom", "Ali", "Mia", "Ben"], 7),),
        'says': [((['Lea', 'Tom', 'Lea'],), 'True')],
        'claims': [
            ((['Lea', 'Lea'],), 'False', 1),
            ((['Lea', 'Tom', 'Tom'],), 'False', 2),
        ],
    },
    'check-before-store-do-3-rebuild': {
        'call': 'first_back',
        'brute': first_back,
        'tests': [(['Lea', 'Tom', 'Tom', 'Lea'],), ([],), (['Lea'],), (['Lea', 'Lea'],), (['Lea', 'Tom', 'Ali'],), (['Ali', 'Lea', 'Tom', 'Lea', 'Ali'],), (['Mia', 'Ben', 'Mia'],)],
        'random': lambda r: (some(r, ["Lea", "Tom", "Ali", "Mia", "Ben"], 7),),
        'says': [((['Lea', 'Tom', 'Tom', 'Lea'],), "'Tom'")],
        'claims': [
            ((['Lea', 'Tom'],), "'Lea'", 2),
            ((['Lea', 'Tom', 'Tom'],), 'None', 4),
            ((['Lea', 'Tom'],), "'Lea'"),
        ],
    },
    'set-or-sort-do-3-rebuild': {
        'call': 'came_twice',
        'brute': lambda names: any(a == b for a, b in pairs(names)),
        'tests': [(['Tom', 'Lea', 'Tom'],), ([],), (['Lea'],), (['Lea', 'Lea'],), (['Lea', 'Tom', 'Lea'],), (['Mia', 'Lea', 'Tom'],), (['Ben', 'Ali', 'Mia', 'Ben'],)],
        'random': lambda r: (some(r, ["Lea", "Tom", "Ali", "Mia", "Ben"], 7),),
        'says': [((['Tom', 'Lea', 'Tom'],), 'True')],
        'claims': [
            ((['Lea', 'Tom', 'Lea'],), 'False'),
            ((['Lea'],), 'True'),
            ((['Lea', 'Tom'],), 'IndexError'),
        ],
    },
    'seen-set-solve-2-rebuild': {
        'call': 'returning',
        'brute': lambda visitors: sum(v in visitors[:i] for i, v in enumerate(visitors)),
        'tests': [(['Ana', 'Ben', 'Ana', 'Ana'],), ([],), (['Ana'],), (['Ana', 'Ben'],), (['Ana', 'Ben', 'Cy', 'Ana'],), (['Ben', 'Ben', 'Ben'],)],
        'random': lambda r: (some(r, ["Ana", "Ben", "Cy", "Dev"]),),
        'says': [((['Ana', 'Ben', 'Ana', 'Ana'],), '1')],
        'claims': [
            ((['Ana', 'Ana'],), '0'),
            ((['Ana', 'Ben'],), 'KeyError'),
        ],
    },
    'seen-set-solve-3-transfer': {
        'call': 'back_again',
        'brute': lambda moves: first_back([sum(moves[:i]) for i in range(len(moves) + 1)]),
        'tests': [([2, 3, -4, 4],), ([],), ([5],), ([1, 1],), ([2, -2],), ([1, 2, -3],), ([4, -1, -1, 2],), ([1, 2, 3, -5],)],
        'random': lambda r: (some(r, [-3, -2, -1, 1, 2, 3], 7),),
        'says': [(([2, 3, -4, 4],), '5')],
        'claims': [
            (([1, 1],), '2'),
            (([2, 3, -4, 4],), '4'),
            (([2, 3, -4, 4],), 'None'),
        ],
    },
    'check-before-store-solve-1-rebuild': {
        'call': 'no_clash',
        'brute': lambda seats: all(a != b for a, b in pairs(seats)),
        'tests': [(['A1', 'B2', 'B2'],), ([],), (['A1'],), (['A1', 'B2'],), (['A1', 'A1'],), (['A1', 'B2', 'C3', 'A1'],)],
        'random': lambda r: (some(r, ["A1", "A2", "B1", "B2", "C3"], 6),),
        'says': [((['A1', 'B2', 'B2'],), 'True')],
        'claims': [
            ((['A1', 'B2'],), 'False'),
            ((['A1', 'B2'],), "'A1'"),
        ],
    },
    'check-before-store-solve-3-transfer': {
        'call': 'shelves_needed',
        'brute': shelves,
        'tests': [(['A', 'B', 'A', 'C', 'C'],), (['A'],), (['A', 'A'],), (['A', 'B'],), (['A', 'B', 'B', 'A'],), (['A', 'A', 'A'],), (['A', 'B', 'C', 'A', 'B', 'C'],)],
        'random': lambda r: (some(r, "ABCD", 8, 1),),
        'says': [((['A', 'B', 'A', 'C', 'C'],), '3')],
        'claims': [
            ((['A', 'B'],), '3'),
            ((['A', 'A'],), 'AttributeError'),
            ((['A'],), 'KeyError'),
        ],
    },
    'set-or-sort-solve-1-rebuild': {
        'call': 'extra_copies',
        'brute': lambda cards: len(cards) - len(set(cards)),
        'tests': [([7, 4, 9, 7],), ([],), ([5],), ([4, 6],), ([3, 3, 3],), ([8, 2, 8, 2],), ([9, 1, 5],)],
        'random': lambda r: (some(r, range(1, 7)),),
        'says': [(([7, 4, 9, 7],), '0')],
        'claims': [
            (([4, 6],), '1'),
            (([4, 6],), '1'),
        ],
    },
    'set-or-sort-solve-3-transfer': {
        'call': 'shortest_wait',
        'brute': lambda arrivals: min(abs(a - b) for a, b in pairs(arrivals)),
        'tests': [([40, 12, 25, 17],), ([5, 9],), ([9, 5],), ([20, 50, 21],), ([1, 10, 12],), ([5, 9, 12],), ([7, 3, 7],), ([30, 10, 20, 26],)],
        'random': lambda r: (some(r, range(60), 7, 2),),
        'says': [(([40, 12, 25, 17],), '5')],
        'claims': [
            (([20, 50, 21],), '-29'),
            (([1, 10, 12],), '9'),
            (([5, 9, 12],), '-3'),
        ],
    },
    'complement-lookup-do-3-rebuild': {
        'call': 'uses_it_up',
        'brute': lambda prices, voucher: any(a + b == voucher for a, b in pairs(prices)),
        'tests': [([10, 35, 15], 50), ([], 50), ([25], 50), ([25, 25], 50), ([10, 30, 5], 50), ([40, 7, 3, 10], 50), ([30, 30], 50), ([20, 30], 50)],
        'random': lambda r: (some(r, range(1, 15)), r.randint(2, 28)),
        'says': [(([10, 35, 15], 50), 'True')],
        'claims': [
            (([20, 30], 50), 'False', 2),
            (([30, 30], 50), 'True', 4),
            (([25], 50), 'True'),
        ],
    },
    'value-to-position-map-do-3-rebuild': {
        'call': 'places',
        'brute': nearest_pair,
        'tests': [([20, 5, 30, 45], 50), ([], 50), ([25], 50), ([25, 25], 50), ([20, 30], 50), ([10, 10, 40], 50), ([1, 2, 3], 50), ([7, 45, 8, 5], 50)],
        'random': lambda r: (some(r, range(1, 12)), r.randint(2, 22)),
        'says': [(([20, 5, 30, 45], 50), '[0, 2]')],
        'claims': [
            (([20, 30], 50), '[20, 1]', 3),
            (([20, 30], 50), '[]', 4),
            (([25], 50), '[0, 0]'),
        ],
    },
    'group-by-key-do-3-rebuild': {
        'call': 'same_parts',
        'brute': same_parts,
        'tests': [({'A': ['nut', 'bolt'], 'B': ['cap'], 'C': ['bolt', 'nut']},), ({},), ({'A': []},), ({'A': ['nut'], 'B': ['nut', 'nut']},), ({'A': ['nut', 'bolt'], 'B': ['bolt', 'nut']},), ({'A': ['cap', 'nut', 'bolt'], 'B': ['nut', 'bolt', 'cap'], 'C': ['bolt', 'cap', 'nut']},), ({'A': ['nut'], 'B': ['cap'], 'C': ['nut'], 'D': ['cap']},)],
        'random': lambda r: (named(r, lambda: some(r, ["nut", "bolt", "cap"], 3)),),
        'says': [(({'A': ['nut', 'bolt'], 'B': ['cap'], 'C': ['bolt', 'nut']},), "[['A', 'C'], ['B']]")],
        'claims': [
            (({'A': ['nut', 'bolt'], 'B': ['bolt', 'nut']},), "[['A'], ['B']]", 2),
            (({'A': ['cap'], 'B': ['cap']},), "[['B']]", 4),
            (({'A': ['cap']},), 'KeyError'),
        ],
    },
    'complement-lookup-solve-2-transfer': {
        'call': 'exactly_apart',
        'brute': lambda floors, gap: any(abs(a - b) == gap for a, b in pairs(floors)),
        'tests': [([9, 2, 5], 4), ([], 4), ([5], 4), ([5, 9], 4), ([9, 5], 4), ([3, 3], 4), ([1, 2, 3], 4), ([-1, 8, 3], 4)],
        'random': lambda r: (some(r, range(-6, 9), 6), r.randint(1, 6)),
        'says': [(([9, 2, 5], 4), 'True')],
        'claims': [
            (([9, 5], 4), 'False'),
            (([5, 9], 4), 'False'),
            (([5], 4), 'True'),
        ],
    },
    'complement-lookup-solve-3-rebuild': {
        'call': 'pair_for',
        'brute': lambda weights, load: next(((load - w, w) for i, w in enumerate(weights) if load - w in weights[:i]), None),
        'tests': [([6, 1, 4], 12), ([], 12), ([6], 12), ([6, 6], 12), ([5, 9], 14), ([9, 5, 2], 7), ([1, 2, 3], 20), ([8, 1, 4], 12)],
        'random': lambda r: (some(r, range(1, 12)), r.randint(2, 22)),
        'says': [(([6, 1, 4], 12), '(6, 6)')],
        'claims': [
            (([5, 9], 14), 'None'),
            (([5, 9], 14), '(9, 5)'),
        ],
    },
    'value-to-position-map-solve-1-transfer': {
        'call': 'too_soon',
        'brute': lambda badges, gap: any(badges[i] == badges[j] and j - i <= gap for i, j in pairs(range(len(badges)))),
        'tests': [(['A', 'B', 'A'], 2), (['A', 'B', 'A'], 1), ([], 3), (['A'], 1), (['A', 'A'], 1), (['A', 'B', 'C', 'A'], 2), (['A', 'B', 'C', 'A', 'A'], 1), (['A', 'B'], 5)],
        'random': lambda r: (some(r, "ABCDE"), r.randint(1, 4)),
        'says': [((['A', 'B', 'A'], 2), 'True'), ((['A', 'B', 'A'], 1), 'False')],
        'claims': [
            ((['A', 'B', 'A'], 1), 'True'),
            ((['A', 'A'], 1), 'False', {2: 'i', 3: 'badge'}),
            ((['A', 'B'], 1), 'True'),
        ],
    },
    'value-to-position-map-solve-2-rebuild': {
        'call': 'widest',
        'brute': lambda stamps: max((j - i for i, j in pairs(range(len(stamps))) if stamps[i] == stamps[j]), default=0),
        'tests': [(['A', 'B', 'A', 'C'],), ([],), (['A'],), (['A', 'A'],), (['A', 'A', 'B'],), (['A', 'B', 'C'],), (['B', 'A', 'B', 'A', 'B'],), (['C', 'A', 'B', 'B'],)],
        'random': lambda r: (some(r, "ABCD"),),
        'says': [((['A', 'B', 'A', 'C'],), '3')],
        'claims': [
            ((['A', 'A'],), '0'),
            ((['A', 'A', 'B'],), '0'),
        ],
    },
    'group-by-key-solve-1-rebuild': {
        'call': 'by_minute',
        'brute': lambda runners: by_label([(s // 60, n) for n, s in runners]),
        'tests': [([('Ana', 210), ('Ben', 195), ('Cy', 250)],), ([],), ([('Ana', 59)],), ([('Ana', 60), ('Ben', 119)],), ([('Ana', 210), ('Ben', 195)],), ([('Ana', 130), ('Ben', 70), ('Cy', 179)],), ([('Ana', 65), ('Ben', 125)],)],
        'random': lambda r: ([(n, r.randint(0, 400)) for n in "ABCDEF"[: r.randint(0, 6)]],),
        'says': [(([('Ana', 210), ('Ben', 195), ('Cy', 250)],), "{3: ['Ana', 'Ben'], 4: ['Cy']}")],
        'claims': [
            (([('Ana', 210), ('Ben', 195)],), "{30: ['Ana'], 15: ['Ben']}"),
            (([('Ana', 210), ('Ben', 195)],), "{3.5: ['Ana'], 3.25: ['Ben']}"),
            (([('Ana', 210)],), 'AttributeError'),
        ],
    },
    'group-by-key-solve-2-rebuild': {
        'call': 'by_team',
        'brute': lambda players: by_label([(t, n) for n, t in players]),
        'tests': [([('Ana', 'red'), ('Ben', 'red')],), ([],), ([('Ana', 'red')],), ([('Ana', 'red'), ('Ben', 'blue')],), ([('Ana', 'red'), ('Ben', 'blue'), ('Cy', 'red')],), ([('Ana', 'blue'), ('Ben', 'blue'), ('Cy', 'blue')],)],
        'random': lambda r: ([(n, r.choice(["red", "blue", "green"])) for n in "ABCDEF"[: r.randint(0, 6)]],),
        'says': [(([('Ana', 'red'), ('Ben', 'red')],), "{'red': ['Ben']}")],
        'claims': [
            (([('Ana', 'red')],), 'KeyError'),
            (([('Ana', 'red'), ('Ben', 'blue')],), 'KeyError'),
        ],
    },
    'group-by-key-solve-3-transfer': {
        'call': 'shapes',
        'brute': shapes,
        'tests': [({'A': [1, 3], 'B': [4, 6], 'C': [5, 6]},), ({},), ({'A': [7]},), ({'A': [1, 3], 'B': [3, 1]},), ({'A': [1, 3, 5], 'B': [4, 6, 8]},), ({'A': [2, 2], 'B': [5, 5], 'C': [2, 5]},), ({'A': [1, 3]},), ({'A': [1, 3], 'B': [4, 6]},)],
        'random': lambda r: (named(r, lambda: [r.randint(1, 4) for _ in range(r.randint(1, 3))]),),
        'says': [(({'A': [1, 3], 'B': [4, 6], 'C': [5, 6]},), "{(0, 2): ['A', 'B'], (0, 1): ['C']}")],
        'claims': [
            (({'A': [1, 3]},), "{(0, -2): ['A']}"),
            (({'A': [1, 3], 'B': [4, 6]},), "{(1, 3): ['A'], (4, 6): ['B']}"),
            (({'A': [1, 3]},), 'KeyError'),
        ],
    },
    'frequency-map-do-3-rebuild': {
        'call': 'tally',
        'brute': tally,
        'tests': [(['Ana', 'Ben', 'Ana'],), ([],), (['Ana'],), (['Ana', 'Ana'],), (['Ben', 'Ana', 'Cy'],), (['Cy', 'Cy', 'Ben', 'Cy'],)],
        'random': lambda r: (some(r, ["Ana", "Ben", "Cy", "Dana"], 8),),
        'says': [((['Ana', 'Ben', 'Ana'],), "{'Ana': 2, 'Ben': 1}")],
        'claims': [
            ((['Ana'],), "{'Ana': 2}", 2),
            ((['Ana', 'Ana'],), "{'Ana': 1}", 3),
            ((['Ana'],), 'KeyError'),
        ],
    },
    'comparing-counts-do-3-rebuild': {
        'call': 'same_tiles',
        'brute': lambda first, second: sorted(first) == sorted(second),
        'tests': [('loop', 'pool'), ('loop', 'plop'), ('', ''), ('a', 'a'), ('a', 'b'), ('ab', 'a'), ('aab', 'abb'), ('noon', 'onno'), ('a', '')],
        'random': lambda r: (lambda word: ("".join(word), "".join(r.sample(word, len(word)) if r.random() < 0.5 else some(r, "abc", 5))))(some(r, "abc", 5)),
        'says': [(('loop', 'pool'), 'True'), (('loop', 'plop'), 'False')],
        'claims': [
            (('loop', 'plop'), 'True', 3),
            (('oo', 'oo'), 'False', 4),
            (('a', 'a'), 'False'),
        ],
    },
    'buckets-by-frequency-do-3-rebuild': {
        'call': 'most_votes',
        'brute': lambda votes, k: ranking(votes)[:k],
        'tests': [(['Cy', 'Ana', 'Ben', 'Ana', 'Cy', 'Ana'], 2), ([], 1), (['Ana'], 1), (['Ana', 'Ana'], 1), (['Ana', 'Ben', 'Ana'], 1), (['Ben', 'Ana'], 2), (['Ana', 'Ben', 'Ben', 'Cy', 'Cy', 'Cy'], 3), (['Ana', 'Ben'], 5)],
        'random': lambda r: (some(r, ["Ana", "Ben", "Cy", "Dana"], 9), r.randint(1, 4)),
        'says': [((['Cy', 'Ana', 'Ben', 'Ana', 'Cy', 'Ana'], 2), "['Ana', 'Cy']")],
        'claims': [
            ((['Ana', 'Ana'], 1), 'IndexError'),
            ((['Ana', 'Ana'], 1), 'IndexError'),
            ((['Ana', 'Ben', 'Ana'], 1), "['Ben']"),
        ],
    },
    'frequency-map-solve-1-rebuild': {
        'call': 'birds_seen',
        'brute': tally,
        'tests': [(['owl', 'crow', 'owl'],), ([],), (['owl'],), (['owl', 'owl'],), (['crow', 'owl', 'wren'],), (['wren', 'wren', 'crow', 'wren'],)],
        'random': lambda r: (some(r, ["owl", "crow", "wren"]),),
        'says': [((['owl', 'crow', 'owl'],), "{'owl': 3, 'crow': 2}")],
        'claims': [
            ((['owl', 'owl'],), "{'owl': 0}"),
            ((['owl'],), 'KeyError'),
        ],
    },
    'frequency-map-solve-2-transfer': {
        'call': 'winner',
        'brute': lambda points, goal: next((p for i, p in enumerate(points) if points[: i + 1].count(p) == goal), None),
        'tests': [(['Ben', 'Ana', 'Ana', 'Ben'], 2), ([], 1), (['Ana'], 1), (['Ana'], 2), (['Ana', 'Ana'], 2), (['Ana', 'Ben', 'Cy', 'Ben', 'Ana'], 2), (['Ana', 'Ben', 'Ana', 'Ben', 'Ben'], 3)],
        'random': lambda r: (some(r, ["Ana", "Ben", "Cy"], 9), r.randint(1, 4)),
        'says': [((['Ben', 'Ana', 'Ana', 'Ben'], 2), "'Ana'")],
        'claims': [
            ((['Ana'], 1), 'None'),
            ((['Ana'], 1), 'None'),
            ((['Ana', 'Ana'], 2), '2'),
        ],
    },
    'comparing-counts-solve-1-transfer': {
        'call': 'can_write',
        'brute': lambda word, bag: all(word.count(c) <= bag.count(c) for c in word),
        'tests': [('pool', 'pillow o'), ('noon', 'onto'), ('', ''), ('', 'a'), ('a', ''), ('oo', 'o'), ('oo', 'oo'), ('o', 'to'), ('aab', 'baba')],
        'random': lambda r: ("".join(some(r, "abc", 4)), "".join(some(r, "abc", 7))),
        'says': [(('pool', 'pillow o'), 'True'), (('noon', 'onto'), 'False')],
        'claims': [
            (('oo', 'o'), 'True'),
            (('oo', 'oo'), 'False'),
            (('o', 'to'), 'False'),
        ],
    },
    'comparing-counts-solve-2-rebuild': {
        'call': 'still_missing',
        'brute': lambda needed, packed: {p: n - packed.get(p, 0) for p, n in needed.items() if packed.get(p, 0) < n},
        'tests': [({'nut': 2, 'cap': 1}, {'cap': 1}), ({}, {}), ({'nut': 2}, {}), ({'nut': 2}, {'nut': 2}), ({'nut': 1}, {'nut': 5}), ({'nut': 4, 'cap': 2}, {'nut': 1, 'cap': 2}), ({}, {'cap': 1})],
        'random': lambda r: tuple({p: r.randint(1, 4) for p in ["nut", "cap", "bolt"] if r.random() < 0.7} for _ in range(2)),
        'says': [(({'nut': 2, 'cap': 1}, {'cap': 1}), 'KeyError')],
        'claims': [
            (({'nut': 2}, {}), 'TypeError'),
            (({'nut': 2}, {}), '{}'),
        ],
    },
    'buckets-by-frequency-solve-1-rebuild': {
        'call': 'by_count',
        'brute': lambda counts, most: [[k for k, n in counts.items() if n == i] for i in range(most + 1)],
        'tests': [({'Ana': 2, 'Ben': 1}, 2), ({}, 1), ({'Ana': 1}, 1), ({'Ana': 3}, 3), ({'Ana': 1, 'Ben': 1}, 1), ({'Ana': 1, 'Ben': 3, 'Cy': 1}, 3)],
        'random': lambda r: (lambda c: (c, max(c.values(), default=1)))(named(r, lambda: r.randint(1, 4))),
        'says': [(({'Ana': 2, 'Ben': 1}, 2), "[['Ana', 'Ben'], ['Ana', 'Ben'], ['Ana', 'Ben']]")],
        'claims': [
            (({'Ana': 1}, 1), 'IndexError'),
            (({'Ana': 1}, 1), 'AttributeError'),
        ],
    },
    'buckets-by-frequency-solve-2-transfer': {
        'call': 'in_order',
        'brute': lambda marks, top: [m for m in range(top + 1) for x in marks if x == m],
        'tests': [([4, 0, 2, 4], 5), ([], 2), ([0], 0), ([1], 1), ([1, 1], 1), ([2, 2], 2), ([3, 1, 2], 3), ([5, 5, 0, 5], 5)],
        'random': lambda r: (lambda top: (some(r, range(top + 1)), top))(r.randint(0, 5)),
        'says': [(([4, 0, 2, 4], 5), '[0, 2, 4, 4]')],
        'claims': [
            (([1], 1), 'IndexError'),
            (([2, 2], 2), '[2]'),
            (([1, 1], 1), '[1]'),
        ],
    },
    'prefix-accumulation-do-3-rebuild': {
        'call': 'before_each',
        'brute': lambda costs: [sum(costs[:i]) for i in range(len(costs))],
        'tests': [([4, 7, 2],), ([],), ([5],), ([3, 3],), ([6, 1, 8, 2],), ([0, 9, 0, 1],), ([2, 5, 4],)],
        'random': lambda r: (some(r, range(1, 10), 6),),
        'says': [(([4, 7, 2],), '[0, 4, 11]')],
        'claims': [
            (([5, 3],), '[5, 10]', 1),
            (([2, 5, 4],), '[0, 2, 5]', 4),
            (([5, 3],), '[5, 8]'),
        ],
    },
    'suffix-accumulation-do-3-rebuild': {
        'call': 'after_each',
        'brute': lambda costs: [sum(costs[i + 1 :]) for i in range(len(costs))],
        'tests': [([4, 7, 2],), ([],), ([5],), ([5, 3],), ([3, 3],), ([6, 1, 8, 2],), ([0, 9, 0, 1],)],
        'random': lambda r: (some(r, range(1, 10), 6),),
        'says': [(([4, 7, 2],), '[9, 2, 0]')],
        'claims': [
            (([5, 3],), '[0, 0]'),
            (([5, 3],), 'IndexError'),
            (([5, 3],), '[1, 0]'),
        ],
    },
    'two-pass-combination-do-3-rebuild': {
        'call': 'without_each',
        'brute': lambda factors: [product(rest) for rest in without(factors)],
        'tests': [([2, 5, 3],), ([],), ([7],), ([4, 6],), ([3, 0, 5],), ([0, 2, 0],), ([2, 2, 2, 2],), ([-2, 5, 3],)],
        'random': lambda r: (some(r, range(-3, 7), 6),),
        'says': [(([2, 5, 3],), '[15, 6, 10]')],
        'claims': [
            (([4, 6, 5],), '[30, 5, 1]', 3),
            (([4, 6],), '[0, 0]', 1),
            (([4, 6],), '[24, 24]'),
        ],
    },
    'prefix-accumulation-solve-1-transfer': {
        'call': 'record_days',
        'brute': lambda jumps: [i for i in range(len(jumps)) if all(jumps[i] > j for j in jumps[:i])],
        'tests': [([31, 28, 35, 35, 40],), ([],), ([30],), ([30, 30],), ([30, 40],), ([40, 30, 35],), ([10, 30, 20, 30, 50],)],
        'random': lambda r: (some(r, range(1, 12)),),
        'says': [(([31, 28, 35, 35, 40],), '[0, 2, 4]')],
        'claims': [
            (([30, 30],), '[0, 1]'),
            (([30, 40],), '[30, 40]'),
            (([30, 40, 50],), '[0, 1]'),
        ],
    },
    'prefix-accumulation-solve-2-rebuild': {
        'call': 'balances',
        'brute': lambda start, changes: [start + sum(changes[: i + 1]) for i in range(len(changes))],
        'tests': [(50, [10, -5, 20]), (50, []), (0, [5]), (50, [10, -5]), (20, [-20, 3]), (7, [1, 1, 1])],
        'random': lambda r: (r.randint(1, 50), some(r, range(-9, 10), 6)),
        'says': [((50, [10, -5, 20]), '[60, 45, 70]')],
        'claims': [
            ((50, [10, -5]), '[10, -5]'),
            ((50, [10, -5]), '[100, 150]'),
        ],
    },
    'suffix-accumulation-solve-1-transfer': {
        'call': 'cheapest_from',
        'brute': lambda prices: [min(prices[i:]) for i in range(len(prices))],
        'tests': [([70, 55, 90, 60],), ([],), ([5],), ([5, 8],), ([9, 6],), ([3, 3],), ([9, 8, 7, 6],), ([1, 4, 2, 5],)],
        'random': lambda r: (some(r, range(1, 10), 6),),
        'says': [(([70, 55, 90, 60],), '[55, 55, 60, 60]')],
        'claims': [
            (([5, 8],), '[0, 8]'),
            (([5, 8],), '[inf, inf]'),
            (([9, 6],), '[9, 6]'),
        ],
    },
    'suffix-accumulation-solve-2-rebuild': {
        'call': 'minutes_left',
        'brute': lambda songs: [sum(songs[i + 1 :]) for i in range(len(songs))],
        'tests': [([3, 4, 5],), ([],), ([3],), ([2, 6],), ([4, 4, 4],), ([5, 1, 2, 7],)],
        'random': lambda r: (some(r, range(1, 10), 6),),
        'says': [(([3, 4, 5],), '[0, 3, 7]')],
        'claims': [
            (([2, 6],), '[0, 0]'),
            (([2, 6],), 'IndexError'),
        ],
    },
    'two-pass-combination-solve-1-transfer': {
        'call': 'fairest_cut',
        'brute': lambda weights: min(abs(sum(weights[:i]) - sum(weights[i:])) for i in range(len(weights) + 1)),
        'tests': [([2, 6, 5, 1],), ([],), ([5],), ([4, 4],), ([3, 1, 4],), ([9, 1, 1],), ([1, 1, 9],), ([2, 9],)],
        'random': lambda r: (some(r, range(1, 10), 7),),
        'says': [(([2, 6, 5, 1],), '2')],
        'claims': [
            (([3, 1, 4],), '2'),
            (([1, 9],), '-8'),
            (([2, 9],), '0'),
        ],
    },
    'two-pass-combination-solve-2-rebuild': {
        'call': 'add_after',
        'brute': lambda before, costs: [sum(rest) for rest in without(costs)],
        'tests': [([0, 4, 11], [4, 7, 2]), ([], []), ([0], [5]), ([0, 3], [3, 8]), ([0, 3, 4], [3, 1, 2]), ([0, 2, 4, 6], [2, 2, 2, 2])],
        'random': lambda r: with_before(some(r, range(1, 10), 6)),
        'says': [(([0, 4, 11], [4, 7, 2]), '[7, 6, 11]')],
        'claims': [
            (([0, 3, 4], [3, 1, 2]), '[11, 7, 4]'),
            (([0, 3, 4], [3, 1, 2]), '[7, 7, 4]'),
        ],
    },
    'two-pass-combination-solve-3-transfer': {
        'call': 'tallest_other',
        'brute': lambda heights: [max(rest, default=0) for rest in without(heights)],
        'tests': [([160, 185, 170],), ([],), ([170],), ([170, 160],), ([150, 160, 170],), ([180, 180],), ([165, 180, 150, 175],)],
        'random': lambda r: (some(r, range(150, 160), 6),),
        'says': [(([160, 185, 170],), '[185, 170, 185]')],
        'claims': [
            (([170, 160],), '[170, 170]'),
            (([170, 160],), '[170, 160]'),
            (([150, 160, 170],), '[160, 160, 160]'),
        ],
    },
}
