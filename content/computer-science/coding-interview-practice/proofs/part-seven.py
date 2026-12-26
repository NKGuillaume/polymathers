import itertools


def seats_sold(sales, name):
    return [seat for room, seat in sales if room == name]


def some_sales(rng):
    sales = [[rng.choice("ABC"), rng.randint(1, 9)] for _ in range(rng.randint(1, 7))]
    return sales, rng.choice(sales)[0]


def answers_of_the_till(euros, prices):
    answers, spent = [], 0
    for price in prices:
        answers.append(spent + price <= euros)
        spent += price * answers[-1]
    return answers


def bikes_after(at_park, at_port, rides):
    kept = len(at_park) - rides
    return at_park[:kept], at_port + at_park[kept:][::-1]


def some_day(rng):
    bikes = rng.sample(range(1, 20), rng.randint(0, 8))
    cut = rng.randint(0, len(bikes))
    return bikes[:cut], bikes[cut:], rng.randint(0, cut)


def coats_back(coats, numbers):
    return [coats[n - 1] if 0 < n <= len(coats) and n not in numbers[:i] else None for i, n in enumerate(numbers)]


def some_evening(rng):
    coats = [rng.choice(["red", "blue", "grey"]) for _ in range(rng.randint(0, 5))]
    return coats, [rng.randint(0, 6) for _ in range(rng.randint(0, 6))]


def who_is_in(names):
    odd = [name for name in dict.fromkeys(names) if names.count(name) % 2]
    return sorted(odd, key=lambda name: len(names) - names[::-1].index(name))


def points_of(games, name):
    return sum((0.5 if winner is None else int(winner == name)) if name in pair else 0 for *pair, winner in games)


def some_games(rng):
    pairs = [rng.sample(["Ana", "Ben", "Cem"], 2) for _ in range(rng.randint(0, 6))]
    return [[*pair, rng.choice([*pair, None])] for pair in pairs], rng.choice(["Ana", "Ben", "Cem"])


def lowest_price(days):
    prices = []
    for passes in itertools.product([False, True], repeat=len(days)):
        starts = [day for day, bought in zip(days, passes) if bought]
        single = [day for day in days if not any(start <= day < start + 3 for start in starts)]
        prices.append(7 * len(starts) + 4 * len(single))
    return min(prices)


def some_pile(weights, goal):
    return any(sum(pile) == goal for size in range(len(weights) + 1) for pile in itertools.combinations(weights, size))


PROOF = {
    "who-knows-what-do-3": {
        "call": "sold_in",
        "brute": seats_sold,
        "tests": [([["A", 5]], "A"), ([["A", 5], ["B", 7]], "A"), ([["A", 5], ["B", 7]], "B"), ([["A", 5], ["A", 6]], "A"), ([["B", 1], ["A", 2], ["B", 3]], "B"), ([["C", 4], ["A", 4]], "C")],
        "random": some_sales,
        "says": [(([["A", 5], ["B", 7]], "A"), "[5, 7]")],
        "claims": [(([["A", 5]], "A"), "AttributeError"), (([["A", 5]], "A"), "TypeError")],
    },
    "who-knows-what-solve-4": {
        "call": "shop",
        "brute": answers_of_the_till,
        "tests": [(10, []), (10, [10]), (10, [11]), (10, [4, 7, 6]), (0, [1]), (5, [5, 1]), (9, [3, 3, 3, 1]), (0, [0])],
        "random": lambda rng: (rng.randint(0, 20), [rng.randint(0, 9) for _ in range(rng.randint(0, 7))]),
        "says": [((10, [4, 7, 6]), "[True, False, True]")],
        "claims": [((10, [4, 7, 6]), "NameError"), ((10, [4, 7, 6]), "UnboundLocalError"), ((10, [4, 7, 6]), "[4, False, 6]")],
    },
    "walk-one-use-do-3": {
        "call": "day",
        "brute": bikes_after,
        "tests": [([], [], 0), ([1], [], 1), ([1, 2], [3], 0), ([1, 2], [3], 1), ([1, 2], [3], 2), ([4, 5, 6], [7, 8], 3)],
        "random": some_day,
        "says": [(([1, 2], [3], 1), "([1, 2], [3])")],
        "claims": [(([1, 2], [3], 1), "([1, 2, 3], [])"), (([1, 2], [3], 1), "([1, 2], [3])")],
    },
    "walk-one-use-solve-4": {
        "call": "evening",
        "brute": coats_back,
        "tests": [([], []), ([], [1]), (["red"], [1]), (["red"], [1, 1]), (["red", "blue"], [2, 1, 2]), (["red", "red"], [1, 2]), (["red", "blue", "grey"], [3, 0, 4, 1])],
        "random": some_evening,
        "says": [((["red", "blue"], [2, 1, 2]), "['blue', 'red', None]")],
        "claims": [((["red", "blue"], [2, 1, 2]), "[None, 'blue', None]"), ((["red", "blue"], [2, 1, 2]), "[None, None, None]"), ((["red", "blue"], [2, 1, 2]), "['blue', 'red', 'blue']")],
    },
    "first-two-minutes-do-3": {
        "call": "inside",
        "brute": who_is_in,
        "tests": [([],), (["Ana"],), (["Ana", "Ana"],), (["Ana", "Ben"],), (["Ana", "Ben", "Ana"],), (["Ana", "Ben", "Ana", "Cem"],), (["Ana", "Ben", "Ana", "Ana"],)],
        "random": lambda rng: ([rng.choice(["Ana", "Ben", "Cem", "Dina"]) for _ in range(rng.randint(0, 8))],),
        "says": [((["Ana", "Ben", "Ana", "Cem"],), "['Ben', 'Cem']")],
        "claims": [((["Ana", "Ben"],), "KeyError", 3), ((["Ana", "Ana"],), "['Ana', 'Ana']", 5)],
    },
    "first-two-minutes-do-5": {
        "call": "points",
        "brute": points_of,
        "tests": [([], "Ana"), ([["Ana", "Ben", "Ana"]], "Ana"), ([["Ana", "Ben", "Ana"]], "Ben"), ([["Ana", "Ben", "Ana"]], "Cem"), ([["Ana", "Cem", None]], "Ana"), ([["Ana", "Ben", "Ana"], ["Ana", "Cem", None]], "Ana"), ([["Ben", "Ana", "Ana"], ["Cem", "Ana", "Cem"]], "Ana")],
        "random": some_games,
        "says": [(([["Ana", "Ben", "Ana"], ["Ana", "Cem", None]], "Ana"), "1.5")],
        "claims": [(([["Ana", "Ben", "Ana"]], "Cem"), "1"), (([["Ana", "Cem", None]], "Ana"), "1"), (([["Ana", "Ben", "Ana"]], "Ana"), "NameError")],
    },
    "dropping-an-idea-do-3": {
        "call": "least",
        "brute": lowest_price,
        "tests": [([],), ([1],), ([1, 2],), ([1, 4],), ([1, 2, 3],), ([1, 4, 9],), ([1, 3, 4, 5],), ([1, 2, 3, 4, 5, 6],), ([2, 4, 6, 8],)],
        "random": lambda rng: (sorted(rng.sample(range(1, 15), rng.randint(0, 8))),),
        "says": [(([1, 4, 9],), "7")],
        "claims": [(([1, 4],), "7"), (([1, 2, 3],), "12")],
    },
    "dropping-an-idea-solve-4": {
        "call": "can_make",
        "brute": some_pile,
        "tests": [([], 0), ([], 3), ([5], 5), ([5], 8), ([5, 4, 4], 8), ([5, 4, 4], 9), ([2, 2], 3), ([3, 3, 3], 6)],
        "random": lambda rng: ([rng.randint(1, 7) for _ in range(rng.randint(0, 6))], rng.randint(0, 16)),
        "says": [(([5, 4, 4], 8), "True")],
        "claims": [(([5, 4, 4], 8), "False"), (([5], 8), "True"), (([5, 4, 4], 8), "False")],
    },
}
