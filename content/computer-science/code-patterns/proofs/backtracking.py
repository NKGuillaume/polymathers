from itertools import combinations, combinations_with_replacement, permutations, product


def meals(courses):
    return [list(meal) for meal in product(*courses)]

def codes(keys, length):
    return ["".join(code) for code in product(keys, repeat=length) if all(one != other for one, other in zip(code, code[1:]))]

def routes(right, down):
    steps = "R" * right + "D" * down
    return sorted({"".join(order) for order in permutations(steps)}, key=lambda route: [step == "D" for step in route])

def teams(people, size):
    return [list(team) for team in combinations(people, size)]

def cups(flavours, scoops):
    return [list(cup) for cup in combinations_with_replacement(flavours, scoops)]

def draws(top, size):
    return [list(draw) for draw in combinations(range(1, top + 1), size)]

def subsets(items):
    return (chosen for size in range(len(items) + 1) for chosen in combinations(items, size))

def exact_baskets(prices, voucher):
    return sorted(list(chosen) for chosen in subsets(sorted(prices)) if sum(chosen) == voucher)

def count_loads(weights, limit):
    return sum(sum(chosen) <= limit for chosen in subsets(weights))

def lift_groups(weights, limit, seats):
    return sum(len(chosen) <= seats and sum(chosen) <= limit for chosen in subsets(weights))

def some_courses(rng):
    return ([[f"{course}{dish}" for dish in range(rng.randint(1, 3))] for course in "abc"[: rng.randint(0, 3)]],)

def names(rng):
    return list("ABCDE"[: rng.randint(0, 5)])

def price_list(rng):
    return rng.sample(range(1, 12), rng.randint(0, 6)), rng.randint(0, 15)

def loads(rng):
    return [rng.randint(1, 8) for _ in range(rng.randint(0, 6))], rng.randint(0, 20)

PROOF = {
    "choose-and-undo-do-3-rebuild": {
        "call": "meals",
        "brute": meals,
        "tests": [([["soup", "salad"], ["rice"]],), ([],), ([["soup"], ["rice"]],), ([["soup"], ["rice", "pasta"]],), ([["a", "b"]],), ([["a", "b"], ["c", "d"], ["e"]],)],
        "random": some_courses,
        "says": [(([["soup", "salad"], ["rice"]],), "[['soup', 'rice'], ['salad', 'rice']]")],
        "claims": [(([["soup"], ["rice"]],), '[[]]'), (([["soup"], ["rice"]],), 'RecursionError'), (([["soup"], ["rice"]],), "[['soup']]"), (([["soup"], ["rice", "pasta"]],), "[['soup', 'rice'], ['rice', 'pasta']]")],
    },
    "choose-and-undo-solve-1-rebuild": {
        "call": "codes",
        "brute": codes,
        "tests": [("ab", 2), ("a", 1), ("a", 2), ("abc", 2), ("ab", 3), ("abc", 0), ("abc", 3)],
        "random": lambda rng: ("abc"[: rng.randint(1, 3)], rng.randint(0, 4)),
        "says": [(("ab", 2), 'IndexError')],
        "claims": [(("ab", 2), 'RecursionError'), (("ab", 2), 'IndexError')],
    },
    "choose-and-undo-solve-2-transfer": {
        "call": "routes",
        "brute": routes,
        "tests": [(1, 1), (0, 0), (1, 0), (0, 2), (2, 1), (2, 2), (3, 2)],
        "random": lambda rng: (rng.randint(0, 3), rng.randint(0, 3)),
        "says": [((1, 1), "['RD', 'DR']")],
        "claims": [((1, 1), "['R', 'D']"), ((1, 0), 'RecursionError'), ((1, 1), 'IndexError')],
    },
    "forward-only-picks-do-3-rebuild": {
        "call": "teams",
        "brute": teams,
        "tests": [(["A", "B", "C"], 2), ([], 1), (["A"], 1), (["A", "B"], 2), (["A", "B", "C", "D"], 2), (["A", "B", "C", "D"], 3), (["A", "B"], 3)],
        "random": lambda rng: (names(rng), rng.randint(1, 4)),
        "says": [((["A", "B", "C"], 2), "[['A', 'B'], ['A', 'C'], ['B', 'C']]")],
        "claims": [
            ((["A", "B", "C"], 2), "[['A', 'B'], ['A', 'C'], ['B', 'B'], ['B', 'C'], ['C', 'B'], ['C', 'C']]", 3),
            ((["A", "B"], 2), "[['A', 'A'], ['A', 'B'], ['B', 'A'], ['B', 'B']]", 1),
        ],
    },
    "forward-only-picks-solve-1-rebuild": {
        "call": "cups",
        "brute": cups,
        "tests": [(["lime", "mint"], 2), ([], 1), (["lime"], 3), (["a", "b", "c"], 2), (["a", "b"], 3), (["a", "b"], 0), (["a", "b", "c"], 1)],
        "random": lambda rng: (names(rng), rng.randint(0, 3)),
        "says": [((["lime", "mint"], 2), "[['lime', 'mint']]")],
        "claims": [
            ((["lime", "mint"], 2), "[['lime', 'lime'], ['lime', 'mint'], ['mint', 'lime'], ['mint', 'mint']]"),
            ((["lime", "mint"], 2), "[['lime', 'lime'], ['lime', 'mint'], ['mint', 'lime'], ['mint', 'mint']]"),
        ],
    },
    "forward-only-picks-solve-2-transfer": {
        "call": "draws",
        "brute": draws,
        "tests": [(3, 2), (1, 1), (2, 2), (4, 2), (5, 3), (3, 0), (2, 3)],
        "random": lambda rng: (rng.randint(1, 6), rng.randint(0, 3)),
        "says": [((3, 2), '[[1, 2], [1, 3], [2, 3]]')],
        "claims": [
            ((2, 2), '[[1, 1], [1, 2], [2, 1], [2, 2]]'),
            ((3, 2), '[[1, 2], [1, 3], [2, 2], [2, 3], [3, 2], [3, 3]]'),
            ((3, 2), '[[1, 2]]'),
        ],
    },
    "early-pruning-do-3-rebuild": {
        "call": "exact_baskets",
        "brute": exact_baskets,
        "tests": [([7, 2, 5, 3], 10), ([], 0), ([2, 3], 5), ([5], 3), ([2, 3, 7, 8], 12), ([4, 1, 2, 3], 6), ([9, 1], 1), ([1, 2, 3, 4, 5], 5)],
        "random": price_list,
        "says": [(([7, 2, 5, 3], 10), '[[2, 3, 5], [3, 7]]')],
        "claims": [(([2, 3], 5), '[]'), (([2, 3], 5), '[]'), (([1, 2, 3], 5), '[[2, 3], [3, 2]]')],
    },
    "early-pruning-solve-1-rebuild": {
        "call": "count_loads",
        "brute": count_loads,
        "tests": [([7, 2, 3], 5), ([], 4), ([5], 5), ([5], 4), ([3, 1, 2], 3), ([2, 2, 2], 4), ([9, 8, 1], 9)],
        "random": loads,
        "says": [(([7, 2, 3], 5), '1')],
        "claims": [(([7, 2, 3], 5), '1'), (([7, 2, 3], 5), 'TypeError')],
    },
    "early-pruning-solve-2-transfer": {
        "call": "lift_groups",
        "brute": lift_groups,
        "tests": [([80, 60, 70], 150, 2), ([], 10, 2), ([50], 50, 1), ([50, 60], 200, 2), ([80, 90], 100, 2), ([3, 1, 2], 6, 3), ([3, 1, 2], 6, 0), ([4, 4, 4], 8, 3)],
        "random": lambda rng: (*loads(rng), rng.randint(0, 4)),
        "says": [(([80, 60, 70], 150, 2), '7')],
        "claims": [(([50], 50, 1), '1'), (([50, 60], 200, 2), '5'), (([80, 90], 100, 2), '4')],
    },
}
