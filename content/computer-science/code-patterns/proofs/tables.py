from itertools import combinations, product


def most_money(pay):
    days = range(len(pay))
    return max(sum(pay[day] for day in chosen) for size in range(len(pay) + 1) for chosen in combinations(days, size) if all(later - earlier > 1 for earlier, later in zip(chosen, chosen[1:])))

def path_ways(length):
    return sum(sum(path) == length for slabs in range(length + 1) for path in product((1, 3), repeat=slabs))

def stair_ways(steps):
    return sum(sum(climb) == steps for moves in range(steps + 1) for climb in product((1, 2, 3), repeat=moves))

def longest_rise(visitors):
    runs = (visitors[start:end] for start in range(len(visitors)) for end in range(start + 1, len(visitors) + 1))
    return max(len(run) for run in runs if all(one < other for one, other in zip(run, run[1:])))

def cheapest_crossing(tolls):
    if len(tolls) == 1:
        return tolls[0]
    return tolls[0] + min(cheapest_crossing(tolls[move:]) for move in (1, 2) if move < len(tolls))

def most_pay(pay, rest):
    if not pay:
        return 0
    after = rest[0] + 1
    return max(most_pay(pay[1:], rest[1:]), pay[0] + most_pay(pay[after:], rest[after:]))

def best_run(changes):
    return max(sum(changes[start:end]) for start in range(len(changes)) for end in range(start + 1, len(changes) + 1))

def some_numbers(rng, fewest=0, most=7, low=1, high=9):
    return [rng.randint(low, high) for _ in range(rng.randint(fewest, most))]

def jobs(rng):
    pay = some_numbers(rng, 0, 6)
    return pay, [rng.randint(0, 3) for _ in pay]

PROOF = {
    "entry-meaning-do-3-rebuild": {
        "call": "most_money",
        "brute": most_money,
        "tests": [([6, 7, 5, 9],), ([],), ([5],), ([5, 8],), ([9, 1],), ([4, 5, 4],), ([9, 1, 1, 9],), ([2, 7, 9, 3, 1],)],
        "random": lambda rng: (some_numbers(rng),),
        "says": [(([6, 7, 5, 9],), '16')],
        "claims": [(([5, 8],), '13'), (([9, 1],), '1'), (([5, 8],), '13')],
    },
    "start-cases-and-order-do-3-rebuild": {
        "call": "path_ways",
        "brute": path_ways,
        "tests": [(5,), (0,), (1,), (2,), (3,), (6,), (9,)],
        "random": lambda rng: (rng.randint(0, 9),),
        "says": [((5,), '4')],
        "claims": [((5,), '0', 1), ((5,), '2', 2)],
    },
    "keep-the-last-values-do-3-rebuild": {
        "call": "most_money",
        "brute": most_money,
        "tests": [([3, 8, 6, 7],), ([],), ([5],), ([5, 8],), ([5, 1, 5],), ([4, 5, 4],), ([9, 1, 1, 9],)],
        "random": lambda rng: (some_numbers(rng),),
        "says": [(([3, 8, 6, 7],), '15')],
        "claims": [(([5, 1, 5],), '5'), (([5, 8],), '13'), (([5],), '6')],
    },
    "entry-meaning-solve-1-rebuild": {
        "call": "longest_rise",
        "brute": longest_rise,
        "tests": [([1, 2, 3, 1],), ([5],), ([1, 2],), ([2, 1],), ([3, 3, 3],), ([5, 1, 2, 3, 4],), ([1, 3, 2, 4, 5],)],
        "random": lambda rng: (some_numbers(rng, 1),),
        "says": [(([1, 2, 3, 1],), '1')],
        "claims": [(([1, 2],), '3'), (([2, 1],), '2')],
    },
    "entry-meaning-solve-2-transfer": {
        "call": "cheapest_crossing",
        "brute": cheapest_crossing,
        "tests": [([1, 9, 1],), ([7],), ([3, 4],), ([1, 1, 1, 1],), ([1, 9, 9, 1],), ([5, 1, 5, 1, 5],), ([2, 8, 3, 8, 8, 1],)],
        "random": lambda rng: (some_numbers(rng, 1, 7, 0, 9),),
        "says": [(([1, 9, 1],), '2')],
        "claims": [(([1, 9, 1],), '11'), (([3, 4],), '3'), (([3, 4],), '3')],
    },
    "start-cases-and-order-solve-1-rebuild": {
        "call": "stair_ways",
        "brute": stair_ways,
        "tests": [(3,), (0,), (1,), (2,), (4,), (5,), (7,)],
        "random": lambda rng: (rng.randint(0, 7),),
        "says": [((3,), '3')],
        "claims": [((3,), '3'), ((1,), '2')],
    },
    "start-cases-and-order-solve-2-transfer": {
        "call": "most_pay",
        "brute": most_pay,
        "tests": [([5, 4, 3], [2, 0, 0]), ([], []), ([4], [0]), ([9, 1], [1, 0]), ([1, 9], [0, 0]), ([1, 9], [1, 0]), ([3, 9, 3], [0, 2, 0]), ([2, 2, 2, 9], [3, 0, 0, 0])],
        "random": jobs,
        "says": [(([5, 4, 3], [2, 0, 0]), '7')],
        "claims": [(([4], [0]), 'IndexError'), (([1, 9], [0, 0]), '9'), (([1, 9], [1, 0]), '1')],
    },
    "keep-the-last-values-solve-1-rebuild": {
        "call": "path_ways",
        "brute": path_ways,
        "tests": [(5,), (0,), (1,), (2,), (3,), (6,), (9,)],
        "random": lambda rng: (rng.randint(0, 9),),
        "says": [((5,), '4')],
        "claims": [((5,), '8', 3), ((5,), '9', 1)],
    },
    "keep-the-last-values-solve-2-transfer": {
        "call": "best_run",
        "brute": best_run,
        "tests": [([4, -6, 3, 2],), ([7],), ([-3, -2],), ([5, -1, 5],), ([2, 3],), ([-2, 1, -3, 4, -1, 2, 1, -5, 4],), ([1, -5, 1],), ([-4, -1, -7],)],
        "random": lambda rng: (some_numbers(rng, 1, 7, -6, 6),),
        "says": [(([4, -6, 3, 2],), '5')],
        "claims": [(([-3, -2],), '0'), (([5, -1, 5],), '10'), (([2, 3],), '3')],
    },
}
