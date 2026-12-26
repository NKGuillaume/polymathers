from itertools import combinations

NAMES = ["Ana", "Bo", "Cy", "Di", "Eli"]


def some_names(rng):
    return tuple([rng.choice(NAMES) for _ in range(rng.randint(0, 6))] for _ in range(2))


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
}
