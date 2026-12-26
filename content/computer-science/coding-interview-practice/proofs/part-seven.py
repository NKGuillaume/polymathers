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
}
