import itertools


def kth_place(values, k):
    return sorted(values)[k - 1] if k <= len(values) else None


def some_values(rng):
    return [rng.randrange(7) for _ in range(rng.randint(0, 8))]


def some_place(rng):
    values = some_values(rng)
    return values, rng.randint(1, len(values) + 1)


LISTS = [[], [3], [4, 4, 4], [1, 2, 3, 4], [4, 3, 2, 1], [5, 2, 8, 1, 9], [2, 1], [4, 1, 4], [4, 1]]
PLACES = [(values, k) for values in LISTS for k in range(1, len(values) + 2)]


def groups_of(w, size):
    return sorted(list(group) for group in set(itertools.combinations(w, size)))


def some_weights(rng):
    w = sorted(rng.randint(1, 4) for _ in range(rng.randint(0, 7)))
    return w, rng.randint(0, 4)


def clash(lessons, times):
    return any(times[i] == times[j] and set(lessons[i]) & set(lessons[j]) for i in range(len(times)) for j in range(i))


def first_plan(lessons, hours, busy):
    tries = itertools.product(range(hours), repeat=len(lessons))
    free = lambda times: not any((who, hour) in busy for lesson, hour in zip(lessons, times) for who in lesson)
    return next((list(times) for times in tries if free(times) and not clash(lessons, times)), None)


def some_lessons(rng):
    lessons = [rng.sample(["Ito", "Paz", "room 4", "room 5"], rng.randint(1, 2)) for _ in range(rng.randint(0, 4))]
    return lessons, rng.randint(0, 3), {("Ito", 0)} if rng.random() < 0.3 else set()


def ways_to_sit(likes, taken):
    return sum(len(set(seats)) == len(seats) and not set(seats) & taken for seats in itertools.product(*map(set, likes)))


def some_likes(rng):
    likes = [rng.sample(range(1, 5), rng.randint(1, 4)) for _ in range(rng.randint(0, 4))]
    return likes, {rng.randint(1, 4)} if rng.random() < 0.3 else set()


PROOF = {
    "quicksort-partition-do-2": {
        "call": "quicksort",
        "brute": sorted,
        "tests": [(values,) for values in LISTS],
        "random": lambda rng: (some_values(rng),),
        "says": [(([5, 2, 8, 1, 9],), "[1, 2, 5, 8, 9]")],
        "claims": [(([2, 1],), "[1, 2, 2]", 3), (([2, 1],), "[1]", 6)],
    },
    "quicksort-partition-solve-4": {
        "call": "arrange",
        "brute": sorted,
        "tests": [(values,) for values in LISTS],
        "random": lambda rng: (some_values(rng),),
        "says": [(([4, 1, 4],), "[1, 4]")],
        "claims": [(([4, 1],), "[1, 4, 4]"), (([1, 4],), "[4]")],
    },
    "quickselect-do-2": {
        "call": "kth",
        "brute": kth_place,
        "tests": PLACES,
        "random": some_place,
        "says": [(([5, 2, 8, 1, 9], 4), "None")],
        "claims": [(([5, 2, 8, 1, 9], 4), "1"), (([10, 30, 20], 2), "30")],
    },
    "quickselect-solve-4": {
        "call": "kth_dearest",
        "brute": lambda prices, k: kth_place([-price for price in prices], k) and -kth_place([-price for price in prices], k),
        "tests": [*PLACES, ([30, 80, 50, 80], 3), ([50, 80, 30], 3), ([80, 30], 1), ([30], 1)],
        "random": some_place,
        "says": [(([30, 80, 50, 80], 3), "50")],
        "claims": [(([30], 1), "RecursionError"), (([20, 10], 2), "20"), (([80, 30], 1), "None")],
    },
    "equal-options-once-do-2": {
        "call": "picks",
        "brute": groups_of,
        "tests": [([], 0), ([], 1), ([2, 2, 3], 2), ([2, 3, 3], 1), ([2, 2, 5, 5], 2), ([2, 2, 5, 5], 3), ([2, 2, 2, 5, 5, 5], 4), ([3, 3, 3], 2), ([1, 2, 3], 2)],
        "random": some_weights,
        "says": [(([2, 2, 3], 2), "[[2, 3]]")],
        "claims": [(([2, 3, 3], 1), "[[2], [3], [3]]"), (([2, 2, 3], 2), "[[2, 2], [2, 3], [2, 3]]")],
    },
    "equal-options-once-solve-4": {
        "call": "rows_of",
        "brute": lambda tiles: list(dict.fromkeys(map("".join, itertools.permutations(tiles)))),
        "tests": [("",), ("a",), ("aa",), ("ab",), ("aab",), ("abab",), ("aabb",), ("abc",), ("baa",)],
        "random": lambda rng: ("".join(rng.choice("abc") for _ in range(rng.randint(0, 5))),),
        "says": [(("aab",), "['aab', 'aba', 'baa']")],
        "claims": [(("aa",), "['aa', 'aa']"), (("a",), "['a', 'a']"), (("ab",), "['ab', 'b']")],
    },
    "instant-rule-check-do-2": {
        "call": "plan",
        "brute": first_plan,
        "tests": [([], 0, set()), ([["Ito"]], 1, set()), ([["Ito"], ["Ito"]], 2, set()), ([["Ito"], ["Ito"]], 1, set()), ([["Ito", "room 4"], ["Paz", "room 4"]], 2, set()), ([["Ito"], ["Paz"]], 1, set()), ([["Ito"], ["Paz", "Ito"], ["Paz"]], 2, set()), ([["Ito"]], 2, {("Ito", 0)}), ([["Paz"], ["Ito", "Paz"]], 2, {("Ito", 1)})],
        "random": some_lessons,
        "says": [(([["Ito", "room 4"], ["Paz", "room 4"]], 2, set()), "[0, 1]")],
        "claims": [(([["Ito"]], 1, set()), "None", 6), (([["Ito"], ["Ito"]], 2, set()), "None", 3)],
    },
    "instant-rule-check-solve-4": {
        "call": "seatings",
        "brute": ways_to_sit,
        "tests": [([], set()), ([[1]], set()), ([[1, 2]], set()), ([[1, 2], [1]], set()), ([[1, 2], [2, 3], [3, 1]], set()), ([[1], [1]], set()), ([[2, 1], [1, 2], [3]], set()), ([[1, 2, 3], [1, 2, 3], [1, 2, 3]], set())],
        "random": some_likes,
        "says": [(([[1, 2], [2, 3], [3, 1]], set()), "3")],
        "claims": [(([[1, 2], [1]], set()), "0"), (([[1, 2]], set()), "KeyError")],
    },
}
