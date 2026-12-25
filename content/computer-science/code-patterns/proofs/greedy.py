from itertools import combinations


def furthest_post(lamps):
    reached = {0}
    for post in range(len(lamps)):
        if post in reached:
            reached |= set(range(post + 1, min(post + lamps[post], len(lamps) - 1) + 1))
    return max(reached)

def fewest_lamps(lamps):
    last = len(lamps) - 1
    layer, switched = {0}, 0
    while last not in layer:
        layer |= {other for post in layer for other in range(post + 1, min(post + lamps[post], last) + 1)}
        switched += 1
    return switched

def fewest_kayaks(weights, limit):
    if not weights:
        return 0
    first, rest = weights[0], weights[1:]
    plans = [1 + fewest_kayaks(rest, limit)]
    for place, other in enumerate(rest):
        if first + other <= limit:
            plans.append(1 + fewest_kayaks(rest[:place] + rest[place + 1:], limit))
    return min(plans)

def best_load(weights, limit):
    return max(sum(chosen) for size in range(len(weights) + 1) for chosen in combinations(weights, size) if sum(chosen) <= limit)

def heaviest_first(weights, limit):
    left, load = list(weights), 0
    while True:
        fitting = [weight for weight in left if load + weight <= limit]
        if not fitting:
            return load
        load += max(fitting)
        left.remove(max(fitting))

def first_break(lists, limit):
    return next((weights for weights in lists if heaviest_first(weights, limit) < best_load(weights, limit)), None)

def fed_children(hungers, cakes):
    if not hungers:
        return 0
    hunger, rest = hungers[0], hungers[1:]
    plans = [fed_children(rest, cakes)]
    for place, cake in enumerate(cakes):
        if cake >= hunger:
            plans.append(1 + fed_children(rest, cakes[:place] + cakes[place + 1:]))
    return max(plans)

def most_pairs(heights, gap):
    if len(heights) < 2:
        return 0
    first, rest = heights[0], heights[1:]
    plans = [most_pairs(rest, gap)]
    for place, other in enumerate(rest):
        if abs(first - other) <= gap:
            plans.append(1 + most_pairs(rest[:place] + rest[place + 1:], gap))
    return max(plans)

def largest_first(prizes):
    allowed, total = set(range(len(prizes))), 0
    while allowed:
        best = max(allowed, key=lambda place: (prizes[place], place))
        total += prizes[best]
        allowed -= {best - 1, best, best + 1}
    return total

def some_numbers(rng, fewest=0, most=6, low=1, high=9):
    return [rng.randint(low, high) for _ in range(rng.randint(fewest, most))]

def lamp_row(rng):
    return (some_numbers(rng, 1, 7, 0, 3),)

def crossable_row(rng):
    while True:
        lamps = some_numbers(rng, 1, 7, 0, 3)
        if furthest_post(lamps) == len(lamps) - 1:
            return (lamps,)

def kayak_queue(rng):
    limit = rng.randint(5, 12)
    return some_numbers(rng, 0, 6, 1, limit), limit

PROOF = {
    "furthest-reach-do-3-rebuild": {
        "call": "furthest_post",
        "brute": furthest_post,
        "tests": [([2, 1, 1, 0, 3],), ([1, 0],), ([3, 0, 0, 0],), ([5],), ([0, 4],), ([2, 3, 0, 2, 0, 0, 1],), ([1, 1, 1, 1],)],
        "random": lamp_row,
        "says": [(([2, 1, 1, 0, 3],), '3')],
        "claims": [(([1, 0],), '0'), (([3, 0, 0, 0],), '1'), (([5],), '5')],
    },
    "furthest-reach-solve-1-rebuild": {
        "call": "can_cross",
        "brute": lambda lamps: furthest_post(lamps) == len(lamps) - 1,
        "tests": [([1, 1, 1],), ([0],), ([2, 1, 0, 0],), ([3, 1, 0, 0, 0],), ([1, 0, 1],), ([2, 0, 1, 0],), ([0, 1],)],
        "random": lamp_row,
        "says": [(([1, 1, 1],), 'False')],
        "claims": [(([2, 1, 0, 0],), 'True'), (([3, 1, 0, 0, 0],), 'True')],
    },
    "furthest-reach-solve-2-transfer": {
        "call": "fewest_lamps",
        "brute": fewest_lamps,
        "tests": [([2, 3, 1, 1, 1],), ([2, 1, 1, 1, 1],), ([1],), ([1, 1, 1, 1],), ([2, 0, 0],), ([3, 1, 1, 1],), ([1, 3, 0, 0, 0],), ([4, 0, 0, 0, 0],)],
        "random": crossable_row,
        "says": [(([2, 3, 1, 1, 1],), '2')],
        "claims": [(([1, 1, 1, 1],), '2'), (([2, 0, 0],), '0'), (([3, 1, 1, 1],), '3')],
    },
    "swap-argument-do-3-rebuild": {
        "call": "fewest_kayaks",
        "brute": fewest_kayaks,
        "tests": [([90, 60, 80, 70], 150), ([], 100), ([60], 100), ([60, 40], 100), ([40, 50, 60, 90], 100), ([50, 50, 50], 100), ([80, 80], 100)],
        "random": kayak_queue,
        "says": [(([90, 60, 80, 70], 150), '2')],
        "claims": [(([60], 100), '0', 1), (([60, 40], 100), '2', 2)],
    },
    "greedy-counterexample-do-3-rebuild": {
        "call": "first_break",
        "brute": first_break,
        "tests": [([[3, 3], [7, 6, 4]], 10), ([], 10), ([[7, 8]], 10), ([[9, 1], [6, 5, 5]], 10), ([[5, 4, 1]], 10), ([[1], [2], [8, 6, 6]], 12), ([[11]], 10)],
        "random": lambda rng: ([some_numbers(rng, 1, 4) for _ in range(rng.randint(0, 3))], 10),
        "says": [(([[3, 3], [7, 6, 4]], 10), '[7, 6, 4]')],
        "claims": [(([[3, 3], [7, 6, 4]], 10), '[3, 3]'), (([[7, 8]], 10), '[7, 8]')],
    },
    "swap-argument-solve-1-rebuild": {
        "call": "fed_children",
        "brute": fed_children,
        "tests": [([1, 5], [1, 5]), ([], [3]), ([3], []), ([1, 5], [5, 1]), ([2, 2], [3, 3]), ([4, 2, 3], [3, 3, 3]), ([1, 2, 3], [3, 2, 1])],
        "random": lambda rng: (some_numbers(rng, 0, 5), some_numbers(rng, 0, 5)),
        "says": [(([1, 5], [1, 5]), '1')],
        "claims": [(([1, 5], [5, 1]), '1'), (([2, 2], [3, 3]), '1')],
    },
    "swap-argument-solve-2-transfer": {
        "call": "most_pairs",
        "brute": most_pairs,
        "tests": [([1, 9, 2], 1), ([], 1), ([5, 7], 2), ([1, 2, 9], 1), ([1, 1, 1], 0), ([1, 5, 6], 1), ([1, 2, 3, 4], 1), ([1, 1, 1, 1, 1], 0), ([1, 9], 1)],
        "random": lambda rng: (some_numbers(rng, 0, 7), rng.randint(0, 3)),
        "says": [(([1, 9, 2], 1), '1')],
        "claims": [(([5, 7], 2), '0'), (([1, 2, 9], 1), '0'), (([1, 1, 1], 0), '2'), (([1, 5, 6], 1), '0')],
    },
    "greedy-counterexample-solve-1-rebuild": {
        "call": "best_load",
        "brute": best_load,
        "tests": [([6, 5, 5], 10), ([], 10), ([3, 4], 10), ([11], 10), ([7, 6, 4], 10), ([1, 1, 1], 10), ([8, 6, 6], 12)],
        "random": lambda rng: (some_numbers(rng), rng.randint(1, 14)),
        "says": [(([6, 5, 5], 10), 'ValueError')],
        "claims": [(([6, 5, 5], 10), '16'), (([3, 4], 10), '4')],
    },
    "greedy-counterexample-solve-2-transfer": {
        "call": "largest_first",
        "brute": largest_first,
        "tests": [([4, 5, 4],), ([],), ([5, 4],), ([4, 5],), ([3, 3, 3],), ([1, 2, 3, 4, 5],), ([9, 1, 1, 9],), ([2, 7, 9, 3, 1],)],
        "random": lambda rng: (some_numbers(rng, 0, 7),),
        "says": [(([4, 5, 4],), '5')],
        "claims": [(([5, 4],), '9'), (([4, 5],), '9'), (([5, 4],), '0')],
    },
}
