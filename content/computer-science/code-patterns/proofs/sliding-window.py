def some(rng, pool, most=7, least=0):
    return [rng.choice(pool) for _ in range(rng.randint(least, most))]


def places(xs):
    return [(i, k) for i in range(len(xs)) for k in range(i, len(xs))]


def stretches(xs):
    return [xs[i : k + 1] for i, k in places(xs)]


def frames(xs, size):
    return [x for x in stretches(xs) if len(x) == size]


def with_size(rng, pool, most=8):
    xs = some(rng, pool, most, 1)
    return xs, rng.randint(1, len(xs))


def longest(xs, rule):
    return max([len(x) for x in stretches(xs) if rule(x)], default=0)


def shortest(xs, rule):
    return min([len(x) for x in stretches(xs) if rule(x)], default=0)


def first_longest(xs, rule):
    return max([x for x in stretches(xs) if rule(x)], key=len, default=[])


def holds(part, need):
    return all(part.count(name) >= n for name, n in need.items())


def a_need(rng):
    return {name: rng.randint(1, 2) for name in rng.sample(["nut", "bolt", "ring"], rng.randint(1, 3))}


def leaving(rng):
    basket = some(rng, ["nut", "bolt", "ring"], 6)
    need = {name: rng.randint(1, 3) for name in ["nut", "bolt", "ring"]}
    out = rng.sample(basket, rng.randint(0, len(basket)))
    return basket, out, need


def rest_of(basket, out):
    left = list(basket)
    for part in out:
        left.remove(part)
    return left


def raised_so_far(gifts, project):
    return sum(amount for name, amount in gifts if name == project)

PROOF = {
    'fixed-size-window-do-3-rebuild': {
        'call': 'window_totals',
        'brute': lambda cells, size: [sum(x) for x in frames(cells, size)],
        'tests': [([5, 2, 8, 3, 6], 3), ([], 1), ([4], 1), ([4, 9], 1), ([4, 9], 2), ([4, 9], 3), ([3, 3, 3, 3], 2), ([1, 0, -2, 5], 2)],
        'random': lambda r: (some(r, range(-5, 10)), r.randint(1, 5)),
        'says': [(([5, 2, 8, 3, 6], 3), '[15, 13, 17]')],
        'claims': [
            (([4, 9], 2), '[]', 1),
            (([5, 2, 8], 2), '[7, 2]', 2),
        ],
    },
    'add-one-drop-one-do-3-rebuild': {
        'call': 'best_total',
        'brute': lambda cells, size: max(sum(x) for x in frames(cells, size)),
        'tests': [([5, 2, 8, 3, 6], 3), ([4], 1), ([4, 9], 2), ([1, 2, 3], 2), ([3, 2, 1], 2), ([-4, -2, -7], 1), ([9, 1, 1, 1, 9], 2), ([2, 2, 2], 1)],
        'random': lambda r: with_size(r, range(-5, 10)),
        'says': [(([5, 2, 8, 3, 6], 3), '17')],
        'claims': [
            (([1, 2, 3], 2), '4', 2),
            (([5, 1, 1], 2), '10', 1),
        ],
    },
    'window-edges-do-3-rebuild': {
        'call': 'window_totals',
        'brute': lambda cells, size: [sum(x) for x in frames(cells, size)],
        'tests': [([5, 2, 8, 3], 3), ([], 1), ([4], 1), ([4, 9, 1], 1), ([4, 9], 2), ([4, 9], 3), ([1, 2, 3, 4, 5], 2), ([7, 0, -3, 5], 2)],
        'random': lambda r: (some(r, range(-5, 10)), r.randint(1, 5)),
        'says': [(([5, 2, 8, 3], 3), '[15, 13]')],
        'claims': [
            (([5, 2, 8, 3], 3), '[15, 18]'),
            (([5, 2, 8, 3], 3), '[15, 16]'),
            (([5, 2, 8, 3], 3), '[]'),
        ],
    },
    'fixed-size-window-solve-1-transfer': {
        'call': 'busy_periods',
        'brute': lambda visitors, hours, goal: sum(sum(x) / hours >= goal for x in frames(visitors, hours)),
        'tests': [([3, 9, 6, 2, 7], 2, 6), ([], 1, 3), ([4], 1, 4), ([8, 4], 2, 5), ([1, 9, 9], 2, 6), ([5, 5, 5], 3, 5), ([5, 5], 3, 1), ([0, 0, 0], 1, 0), ([2, 4, 6, 8], 2, 5)],
        'random': lambda r: (some(r, range(0, 10)), r.randint(1, 4), r.randint(0, 9)),
        'says': [(([3, 9, 6, 2, 7], 2, 6), '2')],
        'claims': [
            (([8, 4], 2, 5), '0'),
            (([1, 9, 9], 2, 6), '0'),
            (([1, 9, 9], 2, 6), '2'),
        ],
    },
    'fixed-size-window-solve-2-rebuild': {
        'call': 'cold_spell',
        'brute': lambda temps, days, limit: any(all(t < limit for t in x) for x in frames(temps, days)),
        'tests': [([4, 6, 1], 2, 5), ([], 1, 5), ([3], 1, 5), ([3], 2, 5), ([6, 4, 1], 2, 5), ([6, 6, 4, 1], 2, 5), ([4, 4, 9], 2, 5), ([5, 5], 2, 5), ([1, 9, 1, 9, 1], 2, 5)],
        'random': lambda r: (some(r, range(0, 10)), r.randint(1, 4), r.randint(2, 9)),
        'says': [(([4, 6, 1], 2, 5), 'True')],
        'claims': [
            (([6, 4, 1], 2, 5), 'False'),
            (([6, 6, 4, 1], 2, 5), 'False'),
        ],
    },
    'add-one-drop-one-solve-1-rebuild': {
        'call': 'best_start',
        'brute': lambda steps, days: max(range(len(steps) - days + 1), key=lambda i: sum(steps[i : i + days])),
        'tests': [([4, 1, 6, 5], 2), ([4], 1), ([1, 5], 1), ([3, 3, 3], 1), ([9, 1, 1, 1], 2), ([2, 7, 2, 7], 2), ([1, 2, 3], 3), ([5, 0, 0, 5, 1], 2)],
        'random': lambda r: with_size(r, range(0, 9)),
        'says': [(([4, 1, 6, 5], 2), '2')],
        'claims': [
            (([9, 1, 1, 1], 2), '2'),
            (([3, 3, 3], 1), '2'),
            (([1, 5], 1), '0'),
        ],
    },
    'add-one-drop-one-solve-2-transfer': {
        'call': 'fewest_to_move',
        'brute': lambda seats, size: min(x.count("x") for x in frames(seats, size)),
        'tests': [('xx.x..', 3), ('.', 1), ('x', 1), ('xx.', 2), ('x...x', 2), ('..xx', 2), ('xxxx', 3), ('x.x.x', 2), ('.x..x', 3)],
        'random': lambda r: (lambda w: ("".join(w[0]), w[1]))(with_size(r, ".x")),
        'says': [(('xx.x..', 3), '2')],
        'claims': [
            (('x...x', 2), '-1'),
            (('x..', 2), '1'),
        ],
    },
    'window-edges-solve-1-transfer': {
        'call': 'in_the_hall',
        'brute': lambda arrivals, stay: [sum(n for i, n in enumerate(arrivals) if i <= hour < i + stay) for hour in range(len(arrivals))],
        'tests': [([3, 1, 4, 2], 2), ([], 1), ([5], 1), ([5], 3), ([5, 2, 9], 1), ([1, 2, 3], 3), ([4, 0, 0, 0, 1], 2)],
        'random': lambda r: (some(r, range(0, 9)), r.randint(1, 5)),
        'says': [(([3, 1, 4, 2], 2), '[3, 4, 5, 6]')],
        'claims': [
            (([3, 1, 4, 2], 2), '[3, 4, 8, 9]'),
            (([3, 1, 4, 2], 2), '[3, 2, 3, 4]'),
            (([3, 1, 4, 2], 2), '[3, 4, 5, 4]'),
        ],
    },
    'window-edges-solve-2-rebuild': {
        'call': 'warmest',
        'brute': lambda temps, days: max(sum(x) for x in frames(temps, days)),
        'tests': [([-4, -2, -3], 2), ([3], 1), ([-3], 1), ([4, 1], 1), ([-1, -5], 2), ([4, -1, 2, 6], 2), ([1, 2, 3], 3), ([-2, -9, -9, -1], 2)],
        'random': lambda r: with_size(r, range(-9, 5)),
        'says': [(([-4, -2, -3], 2), '0')],
        'claims': [
            (([-1, -5], 2), '-1'),
            (([-1, -5], 2), '-5'),
        ],
    },
    'sliding-window-do-3-rebuild': {
        'call': 'longest_load',
        'brute': lambda weights, limit: longest(weights, lambda x: sum(x) <= limit),
        'tests': [([4, 3, 5, 2, 1], 9), ([], 5), ([4], 5), ([7], 5), ([3, 4, 5, 1], 9), ([6, 2, 3, 4, 1], 10), ([9, 9, 1, 1], 3), ([1, 1, 1, 1, 4], 4)],
        'random': lambda r: (some(r, range(1, 9)), r.randint(1, 16)),
        'says': [(([4, 3, 5, 2, 1], 9), '3')],
        'claims': [
            (([3, 4, 5, 1], 9), '3', 2),
            (([4], 5), '0', 3),
        ],
    },
    'shrink-until-valid-do-3-rebuild': {
        'call': 'longest_fresh',
        'brute': lambda songs: longest(songs, lambda x: len(set(x)) == len(x)),
        'tests': [(['Moon', 'Rain', 'Fire', 'Rain'],), ([],), (['Moon'],), (['Moon', 'Moon'],), (['Moon', 'Rain'],), (['a', 'b', 'c', 'c', 'd'],), (['a', 'b', 'b', 'c'],), (['a', 'b', 'b', 'a'],), (['a', 'b', 'c', 'a', 'b'],)],
        'random': lambda r: (some(r, "abcd", 8),),
        'says': [((['Moon', 'Rain', 'Fire', 'Rain'],), '3')],
        'claims': [
            ((['a', 'b', 'c', 'c', 'd'],), '4', 2),
            ((['a', 'b', 'b', 'c'],), '3', 2),
            ((['a', 'b'],), '1'),
        ],
    },
    'window-cost-argument-do-3-rebuild': {
        'call': 'count_moves',
        'brute': lambda weights, limit: [len(weights), len(weights) - next(k for k in range(len(weights), -1, -1) if sum(weights[len(weights) - k :]) <= limit)],
        'tests': [([1, 1, 1, 1, 4], 4), ([], 3), ([2], 3), ([7], 3), ([1, 1, 2], 2), ([2, 1, 1, 5], 5), ([3, 3, 3], 3), ([1, 2, 1, 2, 1], 4)],
        'random': lambda r: (some(r, range(1, 9)), r.randint(1, 14)),
        'says': [(([1, 1, 1, 1, 4], 4), '[5, 4]')],
        'claims': [
            (([1, 1, 2], 2), '[3, 1]'),
            (([2, 1, 1, 5], 5), '[4, 1]'),
        ],
    },
    'sliding-window-solve-1-transfer': {
        'call': 'smooth_stretch',
        'brute': lambda road, repairs: longest(road, lambda x: x.count("#") <= repairs),
        'tests': [('.#..#.#', 1), ('', 1), ('.', 0), ('#', 0), ('..', 0), ('.#.', 1), ('.##', 1), ('##..#.', 2), ('###', 2), ('.#.#.#...', 0)],
        'random': lambda r: ("".join(some(r, ".#.", 9)), r.randint(0, 3)),
        'says': [(('.#..#.#', 1), '4')],
        'claims': [
            (('.#.', 1), '1'),
            (('.##.', 1), '3'),
            (('..', 0), '1'),
        ],
    },
    'sliding-window-solve-2-rebuild': {
        'call': 'most_episodes',
        'brute': lambda minutes, limit: longest(minutes, lambda x: sum(x) <= limit),
        'tests': [([20, 10, 15, 40, 5], 45), ([], 45), ([20], 45), ([50], 45), ([40, 30], 45), ([10, 10, 30, 40], 45), ([5, 5, 5, 5], 10), ([45, 1, 45], 45)],
        'random': lambda r: (some(r, range(5, 60, 5)), r.randint(1, 12) * 10),
        'says': [(([20, 10, 15, 40, 5], 45), '2')],
        'claims': [
            (([20], 45), '0'),
            (([40, 30], 45), '2'),
        ],
    },
    'shrink-until-valid-solve-1-rebuild': {
        'call': 'fullest_deck',
        'brute': lambda cars, deck: max([sum(x) for x in stretches(cars) if sum(x) <= deck], default=0),
        'tests': [([1, 4, 5, 6], 10), ([], 10), ([3], 10), ([12], 10), ([4, 6], 10), ([1, 1, 1, 9], 10), ([2, 3, 9, 4, 5], 9), ([5, 5, 5], 12)],
        'random': lambda r: (some(r, range(1, 9)), r.randint(1, 16)),
        'says': [(([1, 4, 5, 6], 10), '15')],
        'claims': [
            (([4, 6], 10), '6'),
            (([3], 10), 'IndexError'),
        ],
    },
    'shrink-until-valid-solve-2-transfer': {
        'call': 'fresh_ride',
        'brute': lambda stops: first_longest(stops, lambda x: len(set(x)) == len(x)),
        'tests': [(['A', 'B', 'B', 'C', 'A'],), ([],), (['A'],), (['A', 'A'],), (['A', 'B'],), (['A', 'B', 'B', 'C'],), (['A', 'B', 'C', 'B', 'D'],), (['A', 'B', 'C', 'D', 'C'],)],
        'random': lambda r: (some(r, "ABCD", 8),),
        'says': [((['A', 'B', 'B', 'C', 'A'],), "['B', 'C', 'A']")],
        'claims': [
            ((['A'],), 'KeyError'),
            ((['A', 'B', 'B', 'C'],), "['B', 'B', 'C']"),
            ((['A', 'B'],), "['A']"),
        ],
    },
    'window-cost-argument-solve-1-transfer': {
        'call': 'arrived_by',
        'brute': lambda arrivals, trains: [sum(a <= t for a in arrivals) for t in trains],
        'tests': [([1, 3, 4, 9], [3, 5, 9]), ([], [4]), ([4], []), ([5], [5]), ([2, 8], [5]), ([2, 2, 2], [1, 2, 3]), ([1, 2, 3], [9, 9])],
        'random': lambda r: (sorted(some(r, range(1, 12))), sorted(some(r, range(1, 12)))),
        'says': [(([1, 3, 4, 9], [3, 5, 9]), '[2, 3, 4]')],
        'claims': [
            (([5], [5]), '[0]'),
            (([2, 8], [5]), '[8]'),
        ],
    },
    'window-cost-argument-solve-2-rebuild': {
        'call': 'longest_fresh',
        'brute': lambda stops: longest(stops, lambda x: len(set(x)) == len(x)),
        'tests': [(['A', 'B', 'B', 'A'],), ([],), (['A'],), (['A', 'A'],), (['A', 'B', 'A'],), (['A', 'B', 'C', 'A', 'B'],), (['A', 'B', 'C', 'C', 'D', 'A'],)],
        'random': lambda r: (some(r, "ABCD", 8),),
        'says': [((['A', 'B', 'B', 'A'],), '3')],
        'claims': [
            ((['A', 'A'],), '2'),
            ((['A', 'B', 'A'],), '3'),
        ],
    },
    'window-frequency-map-do-3-rebuild': {
        'call': 'longest_mix',
        'brute': lambda parts, kinds: longest(parts, lambda x: len(set(x)) <= kinds),
        'tests': [(['nut', 'bolt', 'nut', 'ring'], 2), ([], 1), (['nut'], 1), (['nut', 'bolt'], 1), (['a', 'a', 'b', 'b'], 1), (['a', 'b', 'a', 'b', 'b'], 2), (['a', 'b', 'c', 'b', 'b', 'a'], 2), (['a', 'b', 'c'], 3)],
        'random': lambda r: (some(r, "abcd", 9), r.randint(1, 4)),
        'says': [((['nut', 'bolt', 'nut', 'ring'], 2), '3')],
        'claims': [
            ((['nut', 'bolt'], 1), 'IndexError', 3),
            ((['a', 'a', 'b', 'b'], 1), '3', 3),
        ],
    },
    'needs-met-counter-do-3-rebuild': {
        'call': 'parts_until_complete',
        'brute': lambda parts, need: next((k for k in range(1, len(parts) + 1) if holds(parts[:k], need)), 0),
        'tests': [(['nut', 'ring', 'nut', 'bolt', 'nut'], {'nut': 2, 'bolt': 1}), ([], {'nut': 2, 'bolt': 1}), (['nut'], {'nut': 1}), (['nut', 'nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), (['nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), (['nut', 'nut'], {'nut': 2, 'bolt': 1}), (['bolt', 'bolt', 'nut', 'nut'], {'nut': 2, 'bolt': 1}), (['ring', 'ring'], {'ring': 2})],
        'random': lambda r: (some(r, ["nut", "bolt", "ring"], 8), a_need(r)),
        'says': [((['nut', 'ring', 'nut', 'bolt', 'nut'], {'nut': 2, 'bolt': 1}), '4')],
        'claims': [
            ((['nut', 'nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), '3'),
            ((['nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), '2'),
            ((['nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), '0'),
        ],
    },
    'shortest-valid-window-do-3-rebuild': {
        'call': 'fewest_days',
        'brute': lambda distances, goal: shortest(distances, lambda x: sum(x) >= goal),
        'tests': [([4, 3, 2, 8, 1], 10), ([], 5), ([5], 5), ([4], 5), ([9, 1, 1, 1], 3), ([1, 1, 1, 1], 4), ([2, 3], 5), ([1, 2, 9, 2, 1], 9), ([3, 3, 3], 10)],
        'random': lambda r: (some(r, range(1, 9)), r.randint(1, 20)),
        'says': [(([4, 3, 2, 8, 1], 10), '2')],
        'claims': [
            (([2, 3], 5), '0', 2),
            (([9, 1, 1, 1], 3), '3', 3),
            (([5], 5), '0'),
        ],
    },
    'shortest-valid-window-do-4-rebuild': {
        'call': 'shortest_box',
        'brute': lambda parts, need: shortest(parts, lambda x: holds(x, need)),
        'tests': [(['nut', 'ring', 'bolt', 'nut'], {'nut': 1, 'bolt': 1}), ([], {'nut': 2, 'bolt': 1}), (['nut'], {'nut': 1}), (['nut', 'nut', 'bolt'], {'nut': 1, 'bolt': 1}), (['nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), (['nut', 'bolt'], {'nut': 2, 'bolt': 1}), (['nut', 'ring', 'bolt', 'ring', 'nut', 'nut', 'bolt'], {'nut': 2, 'bolt': 1}), (['bolt', 'bolt', 'nut'], {'nut': 1, 'bolt': 1})],
        'random': lambda r: (some(r, ["nut", "bolt", "ring"], 8), a_need(r)),
        'says': [((['nut', 'ring', 'bolt', 'nut'], {'nut': 1, 'bolt': 1}), '2')],
        'claims': [
            ((['nut'], {'nut': 1}), '0'),
            ((['nut', 'nut', 'bolt'], {'nut': 1, 'bolt': 1}), '3'),
            ((['nut', 'nut', 'bolt'], {'nut': 1, 'bolt': 1}), 'IndexError'),
        ],
    },
    'window-frequency-map-solve-1-transfer': {
        'call': 'longest_fair',
        'brute': lambda names, most: longest(names, lambda x: all(x.count(n) <= most for n in x)),
        'tests': [(['Ana', 'Ben', 'Ana', 'Ana', 'Cy'], 2), ([], 1), (['Ana'], 1), (['Ana', 'Ben'], 1), (['Ana', 'Ben', 'Cy'], 1), (['Ana', 'Ben', 'Ben', 'Cy'], 1), (['Ana', 'Ana', 'Ana'], 2), (['Ben', 'Ana', 'Ana', 'Ben', 'Ana', 'Cy'], 2)],
        'random': lambda r: (some(r, ["Ana", "Ben", "Cy"], 9), r.randint(1, 3)),
        'says': [((['Ana', 'Ben', 'Ana', 'Ana', 'Cy'], 2), '4')],
        'claims': [
            ((['Ana', 'Ben', 'Cy'], 1), 'KeyError'),
            ((['Ana', 'Ben'], 1), '0'),
            ((['Ana', 'Ben', 'Ben', 'Cy'], 1), '3'),
        ],
    },
    'window-frequency-map-solve-2-rebuild': {
        'call': 'most_kinds',
        'brute': lambda parts, size: max(len(set(x)) for x in frames(parts, size)),
        'tests': [(['nut', 'bolt', 'ring'], 2), (['nut'], 1), (['nut', 'nut'], 2), (['nut', 'bolt'], 2), (['a', 'b', 'c', 'c'], 3), (['a', 'a', 'b', 'b', 'c'], 3), (['a', 'b', 'a', 'b'], 1)],
        'random': lambda r: with_size(r, "abcd"),
        'says': [((['nut', 'bolt', 'ring'], 2), '3')],
        'claims': [
            ((['nut', 'nut'], 2), '2'),
            ((['nut', 'bolt'], 2), '1'),
        ],
    },
    'needs-met-counter-solve-1-rebuild': {
        'call': 'still_met',
        'brute': lambda basket, out, need: sum(rest_of(basket, out).count(part) >= n for part, n in need.items()),
        'tests': [(['nut', 'nut', 'ring'], ['nut', 'nut'], {'nut': 2, 'ring': 1}), ([], [], {'nut': 1}), (['nut'], [], {'nut': 1}), (['nut'], ['nut'], {'nut': 1}), (['nut', 'nut'], ['nut'], {'nut': 1}), (['nut', 'nut'], ['nut'], {'nut': 2}), (['nut'], ['nut'], {'nut': 3})],
        'random': leaving,
        'says': [((['nut', 'nut', 'ring'], ['nut', 'nut'], {'nut': 2, 'ring': 1}), '0')],
        'claims': [
            ((['nut', 'nut'], ['nut'], {'nut': 1}), '0'),
            ((['nut', 'nut'], ['nut'], {'nut': 2}), '1'),
        ],
    },
    'needs-met-counter-solve-2-transfer': {
        'call': 'goals_reached',
        'brute': lambda gifts, goals: [sum(raised_so_far(gifts[:k], project) >= goal for project, goal in goals.items()) for k in range(1, len(gifts) + 1)],
        'tests': [([('park', 3), ('pool', 4), ('park', 9)], {'park': 5, 'pool': 4}), ([], {'park': 5}), ([('park', 5)], {'park': 5}), ([('park', 4)], {'park': 5}), ([('park', 3), ('park', 3)], {'park': 5}), ([('park', 5), ('park', 1)], {'park': 5}), ([('park', 2), ('park', 2), ('park', 2)], {'park': 6}), ([('pool', 9), ('park', 9), ('pool', 9)], {'park': 2, 'pool': 20})],
        'random': lambda r: ([(r.choice(["park", "pool"]), r.randint(1, 6)) for _ in range(r.randint(0, 6))], {"park": r.randint(1, 12), "pool": r.randint(1, 12)}),
        'says': [(([('park', 3), ('pool', 4), ('park', 9)], {'park': 5, 'pool': 4}), '[0, 1, 2]')],
        'claims': [
            (([('park', 3), ('park', 3)], {'park': 5}), '[0, 0]'),
            (([('park', 5), ('park', 1)], {'park': 5}), '[1, 2]'),
        ],
    },
    'shortest-valid-window-solve-1-transfer': {
        'call': 'shortest_walk',
        'brute': lambda shops: shortest(shops, lambda x: set(x) == set(shops)),
        'tests': [(['bank', 'cafe', 'cafe', 'bakery', 'bank'],), ([],), (['bank'],), (['bank', 'bank'],), (['bank', 'cafe'],), (['bank', 'cafe', 'bakery', 'bakery', 'bank'],), (['bank', 'cafe', 'cafe', 'bank', 'bank', 'bank'],), (['a', 'b', 'a', 'a', 'c', 'c', 'b', 'c'],)],
        'random': lambda r: (some(r, "abc", 8),),
        'says': [((['bank', 'cafe', 'cafe', 'bakery', 'bank'],), '3')],
        'claims': [
            ((['bank', 'cafe'],), 'KeyError'),
            ((['bank', 'cafe', 'bakery', 'bakery', 'bank'],), '4'),
            ((['bank', 'cafe'],), 'IndexError'),
        ],
    },
    'shortest-valid-window-solve-2-rebuild': {
        'call': 'fewest_wet_days',
        'brute': lambda rain, goal: shortest(rain, lambda x: sum(x) >= goal),
        'tests': [([4, 0, 6, 5], 10), ([5], 5), ([2, 3], 5), ([1, 4, 5], 9), ([1, 1, 1, 1], 4), ([9, 0, 1], 3), ([0, 7, 0, 7], 14)],
        'random': lambda r: (lambda rain: (rain, r.randint(1, sum(rain))))(some(r, range(1, 9), 7, 1)),
        'says': [(([4, 0, 6, 5], 10), '0')],
        'claims': [
            (([2, 3], 5), '1'),
            (([1, 4, 5], 9), '1'),
        ],
    },
    'prefix-sum-difference-do-3-rebuild': {
        'call': 'range_sums',
        'brute': lambda prices, questions: [sum(prices[i] for i in range(a, b + 1)) for a, b in questions],
        'tests': [([5, 3, 8, 2, 4], [(1, 3), (0, 0)]), ([], []), ([4], [(0, 0)]), ([4, 6], [(0, 1), (1, 1)]), ([2, 2, 2], [(0, 2), (1, 2), (2, 2)]), ([3, -3, 5], [(0, 1), (0, 2)]), ([1, 2], [])],
        'random': lambda r: (lambda prices: (prices, [r.choice(places(prices)) for _ in range(r.randint(0, 4))]))(some(r, range(-5, 10), 7, 1)),
        'says': [(([5, 3, 8, 2, 4], [(1, 3), (0, 0)]), '[13, 5]')],
        'claims': [
            (([4, 6], [(0, 1), (1, 1)]), '[4, 0]', 3),
            (([4], [(0, 0)]), 'IndexError', 0),
        ],
    },
    'prefix-sum-counting-do-3-rebuild': {
        'call': 'count_stretches',
        'brute': lambda prices, goal: sum(sum(x) == goal for x in stretches(prices)),
        'tests': [([3, 4, 3, 4], 7), ([], 0), ([5], 5), ([5], 0), ([0, 0], 0), ([2, -2, 2], 2), ([3, 5, -4], 4), ([1, 1, 1, 1], 2), ([-3, 1], -2)],
        'random': lambda r: (some(r, range(-4, 6), 8), r.randint(-5, 9)),
        'says': [(([3, 4, 3, 4], 7), '3')],
        'claims': [
            (([5], 5), '0', 0),
            (([1, 1, 1, 1], 2), '1', 2),
            (([5], 0), '1'),
        ],
    },
    'when-windows-fail-do-3-rebuild': {
        'call': 'has_exact',
        'brute': lambda weights, goal: any(sum(x) == goal for x in stretches(weights)),
        'tests': [([4, 1, 3, 2], 6), ([], 3), ([4], 4), ([4], 3), ([1, 3], 2), ([1, 1], 3), ([1, 2, 2], 4), ([5, 1, 1, 1], 3), ([2, 4, 2], 5), ([9, 1, 2], 3)],
        'random': lambda r: (some(r, range(1, 9)), r.randint(1, 16)),
        'says': [(([4, 1, 3, 2], 6), 'True')],
        'claims': [
            (([4], 4), 'False'),
            (([1, 2, 2], 4), 'False'),
        ],
    },
    'prefix-sum-difference-solve-1-transfer': {
        'call': 'rainy_between',
        'brute': lambda days, first, last: sum(days[i] == "r" for i in range(first, last + 1)),
        'tests': [('rrsrs', 1, 3), ('r', 0, 0), ('s', 0, 0), ('sr', 0, 1), ('rs', 0, 1), ('rrrr', 1, 2), ('srsrr', 2, 4), ('rsss', 1, 3)],
        'random': lambda r: (lambda days: ("".join(days), *r.choice(places(days))))(some(r, "rs", 8, 1)),
        'says': [(('rrsrs', 1, 3), '2')],
        'claims': [
            (('sr', 0, 1), '0'),
            (('rs', 0, 1), '0'),
        ],
    },
    'prefix-sum-difference-solve-2-rebuild': {
        'call': 'slice_sum',
        'brute': lambda numbers, start, stop: sum(numbers[i] for i in range(start, stop)),
        'tests': [([5, 3, 8, 2, 4], 1, 3), ([4], 0, 1), ([4], 0, 0), ([5, 6], 1, 2), ([5, 6], 0, 2), ([1, 2, 3, 4], 2, 2), ([1, -2, 3, 4], 0, 3)],
        'random': lambda r: (lambda numbers: (numbers, *sorted(r.choices(range(len(numbers) + 1), k=2))))(some(r, range(-5, 10), 7, 1)),
        'says': [(([5, 3, 8, 2, 4], 1, 3), '13')],
        'claims': [
            (([5, 6], 1, 2), '11'),
            (([5, 6], 1, 2), '0'),
        ],
    },
    'prefix-sum-counting-solve-1-rebuild': {
        'call': 'cancels_out',
        'brute': lambda changes: any(sum(x) == 0 for x in stretches(changes)),
        'tests': [([5, -5],), ([],), ([3],), ([0],), ([3, -3],), ([4, 2, -2],), ([1, 2, -3, 5],), ([1, 2, 3],), ([-1, 3, -1, -1, 4],)],
        'random': lambda r: (some(r, range(-6, 7), 6),),
        'says': [(([5, -5],), 'False')],
        'claims': [
            (([3],), 'True'),
            (([3, -3],), 'False'),
        ],
    },
    'prefix-sum-counting-solve-2-transfer': {
        'call': 'longest_even',
        'brute': lambda throws: longest(throws, lambda x: x.count("h") == x.count("t")),
        'tests': [('hhtht',), ('',), ('h',), ('ht',), ('hht',), ('tht',), ('hthhht',), ('tth',), ('tthh',), ('hhhh',), ('hthht',), ('hhhtth',)],
        'random': lambda r: ("".join(some(r, "ht", 9)),),
        'says': [(('hhtht',), '4')],
        'claims': [
            (('hht',), '3'),
            (('tht',), '4'),
            (('hht',), '0'),
        ],
    },
    'when-windows-fail-solve-2-transfer': {
        'call': 'full_boxes',
        'brute': lambda trays, size: sum(sum(x) % size == 0 for x in stretches(trays)),
        'tests': [([2, 4, 3, 3], 6), ([], 4), ([4], 4), ([3], 4), ([1, 2], 3), ([3, 3, 3], 3), ([5, 1, 7], 1), ([7, 7, 7], 7), ([1, 1, 1, 1, 1], 2)],
        'random': lambda r: (some(r, range(1, 9), 8), r.randint(1, 7)),
        'says': [(([2, 4, 3, 3], 6), '3')],
        'claims': [
            (([1], 3), '1'),
            (([1, 2], 3), '0'),
            (([3, 3, 3], 3), '3'),
        ],
    },
}
