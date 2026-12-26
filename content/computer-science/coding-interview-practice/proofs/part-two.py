from itertools import combinations, product

NAMES = ["Ana", "Bo", "Cy", "Di", "Eli"]


def some_names(rng):
    return tuple([rng.choice(NAMES) for _ in range(rng.randint(0, 6))] for _ in range(2))


def earliest_repeat(names):
    return next((name for place, name in enumerate(names) if name in names[:place]), None)


PROOF = {
    "two-input-sizes-do-3": {
        "call": "without_meal",
        "brute": lambda guests, meals: [guest for guest in guests if meals.count(guest) == 0],
        "tests": [(["Ana", "Bo", "Cy"], ["Bo"]), ([], ["Bo"]), (["Ana"], []), (["Ana"], ["Ana"]), (["Cy", "Ana"], ["Bo", "Di"]), (["Bo", "Bo", "Di"], ["Di"])],
        "random": some_names,
        "says": [((["Ana", "Bo", "Cy"], ["Bo"]), "['Ana', 'Cy']")],
        "claims": [((["Ana", "Bo", "Cy"], ["Bo"]), "[]"), ((["Ana", "Bo", "Cy"], ["Bo"]), "['Bo']")],
    },
    "dependent-loops-do-3": {
        "call": "handshakes",
        "brute": lambda people: [one + other for one, other in combinations(people, 2)],
        "tests": [("abc",), ("",), ("a",), ("ab",), ("abcd",), ("aab",)],
        "random": lambda rng: ("".join(rng.choice("abcdef") for _ in range(rng.randint(0, 7))),),
        "says": [(("abc",), "['ab', 'ac', 'bc']")],
        "claims": [(("abc",), "['aa', 'ab', 'ac', 'bb', 'bc', 'cc']", 3), (("abc",), "['ab', 'ac', 'bb', 'bc', 'cb', 'cc']", 3)],
    },
    "call-tree-cost-do-3": {
        "call": "count_calls",
        "brute": lambda branches, depth: sum(branches ** level for level in range(depth + 1)),
        "tests": [(3, 2), (2, 4), (1, 5), (3, 0), (2, 1), (4, 3), (3, 10)],
        "random": lambda rng: (rng.randint(1, 5), rng.randint(0, 8)),
        "says": [((3, 2), "13")],
        "claims": [((3, 2), "12", 3), ((3, 2), "5")],
    },
    "call-tree-cost-solve-4": {
        "call": "diaries",
        "brute": lambda days: ["".join(diary) for diary in product("SCR", repeat=days)],
        "tests": [(0,), (1,), (2,), (3,), (4,), (5,)],
        "random": lambda rng: (rng.randint(0, 4),),
        "says": [((1,), "[]")],
        "claims": [((1,), "['SS', 'SC', 'SR', 'CS', 'CC', 'CR', 'RS', 'RC', 'RR']"), ((1,), "TypeError")],
    },
    "extra-memory-do-3": {
        "call": "total",
        "brute": lambda prices, start: sum(prices[start:]),
        "tests": [([4, 6, 5], 0), ([], 0), ([7], 0), ([7], 1), ([4, 6, 5], 1), ([1, 2, 3, 4], 2)],
        "random": lambda rng: ([rng.randint(1, 30) for _ in range(rng.randint(0, 8))], 0),
        "says": [(([4, 6, 5], 0), "15")],
        "claims": [(([4, 6, 5], 0), "RecursionError", 3), (([4, 6, 5], 0), "12", 4)],
    },
    "choosing-between-right-answers-solve-4": {
        "call": "first_repeat",
        "brute": earliest_repeat,
        "tests": [(["Di", "Bo", "Di", "Bo"],), ([],), (["Ana"],), (["Ana", "Ana"],), (["Cy", "Bo", "Ana"],), (["Bo", "Cy", "Cy", "Bo"],), (["Ana", "Di", "Cy", "Di", "Ana"],)],
        "random": lambda rng: some_names(rng)[:1],
        "says": [((["Di", "Bo", "Di", "Bo"],), "'Bo'")],
        "claims": [((["Di", "Bo", "Di", "Bo"],), "None"), ((["Di", "Bo", "Di", "Bo"],), "'Bo'")],
    },
}
