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


def most_money(left, parts, prices, notes):
    bags = (bag for size in range(parts + 1) for bag in itertools.combinations_with_replacement(prices, size))
    return max(sum(prices[s] for s in bag) for bag in bags if sum(bag) <= left)


def some_plank(rng):
    sizes = sorted(rng.sample(range(1, 5), rng.randint(1, 3)))
    return rng.randint(0, 8), rng.randint(0, 4), {size: rng.randint(1, 9) for size in sizes}, {}


def fewest_minutes(minutes, i, skipped, notes):
    plans = itertools.product([False, True], repeat=len(minutes) - i)
    allowed = (plan for plan in plans if not any(a and b for a, b in itertools.pairwise((skipped, *plan))))
    return min(sum(m for m, out in zip(minutes[i:], plan) if not out) for plan in allowed)


def cut_list(first, length):
    return [first[length], *cut_list(first, length - first[length])] if length else []


def some_firsts(rng):
    first = [0] + [rng.randint(1, n) for n in range(1, rng.randint(2, 9))]
    return first, rng.randrange(len(first))


def best_firsts(length, prices):
    def plans(n):
        return [(s, *rest) for s in prices if s <= n for rest in plans(n - s)] if n else [()]
    money = lambda plan: sum(prices[s] for s in plan)
    return [max((money(plan), plan[0]) for plan in plans(n))[1] if n else 0 for n in range(length + 1)]


def best_evenings(pay):
    days = range(1, len(pay) + 1)
    plans = [plan for size in range(len(pay) + 1) for plan in itertools.combinations(days, size)]
    allowed = [plan for plan in plans if all(b - a > 1 for a, b in itertools.pairwise(plan))]
    return list(min(allowed, key=lambda plan: (-sum(pay[day - 1] for day in plan), plan[::-1])))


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
    "state-in-arguments-do-2": {
        "call": "best",
        "brute": most_money,
        "tests": [(0, 2, {1: 2}, {}), (3, 0, {1: 2}, {}), (1, 1, {2: 5}, {}), (3, 2, {1: 2, 2: 5}, {}), (4, 3, {1: 2, 2: 5, 3: 7}, {}), (6, 3, {1: 2, 2: 5}, {}), (5, 2, {1: 3, 2: 3}, {})],
        "random": some_plank,
        "says": [((6, 3, {1: 2, 2: 5}, {}), "12")],
        "claims": [((3, 2, {1: 2, 2: 5}, {}), "10"), ((4, 3, {1: 2, 2: 5, 3: 7}, {}), "12")],
    },
    "state-in-arguments-solve-4": {
        "call": "least",
        "brute": fewest_minutes,
        "tests": [([], 0, False, {}), ([10], 0, False, {}), ([10], 0, True, {}), ([10, 20], 0, False, {}), ([20, 10], 0, False, {}), ([10, 20, 30], 0, False, {}), ([5, 5, 5, 5], 0, False, {}), ([10, 40, 50, 20], 0, False, {}), ([40, 30, 20, 10], 0, False, {})],
        "random": lambda rng: ([rng.randint(1, 9) * 5 for _ in range(rng.randint(0, 8))], 0, rng.random() < 0.3, {}),
        "says": [(([10, 40, 50, 20], 0, False, {}), "60")],
        "claims": [(([10, 40, 50, 20], 0, False, {}), "0"), (([10, 40, 50, 20], 0, False, {}), "20"), (([10, 40, 50, 20], 0, False, {}), "70"), (([10, 40, 50, 20], 0, False, {}), "0")],
    },
    "choices-behind-the-answer-do-2": {
        "call": "read_back",
        "brute": cut_list,
        "tests": [([0], 0), ([0, 1], 1), ([0, 1, 1], 2), ([0, 1, 2], 2), ([0, 1, 2, 3, 2], 4), ([0, 1, 2, 3, 2], 3), ([0, 1, 2, 1, 3], 4), ([0, 1, 2, 3, 2, 2, 3, 2], 7)],
        "random": some_firsts,
        "says": [(([0, 1, 2, 3, 2], 4), "[2, 2]")],
        "claims": [(([0, 1, 2, 3, 2], 4), "[2, 3, 2, 1]", 4), (([0, 1, 1], 2), "[1]", 2)],
    },
    "choices-behind-the-answer-do-3": {
        "call": "first_cuts",
        "brute": best_firsts,
        "tests": [(0, {1: 2}), (1, {1: 2}), (2, {1: 2, 2: 5}), (4, {1: 2, 2: 5, 3: 7, 4: 8}), (4, {1: 3, 2: 7, 3: 8}), (3, {1: 2, 2: 4, 3: 6}), (5, {1: 1, 3: 9})],
        "random": lambda rng: (rng.randint(0, 6), {size: rng.randint(1, 9) for size in range(1, rng.randint(2, 5))}),
        "says": [((4, {1: 2, 2: 5, 3: 7, 4: 8}), "[0, 0, 0, 0, 2]")],
        "claims": [((4, {1: 2, 2: 5, 3: 7, 4: 8}), "[0, 1, 2, 3, 4]"), ((2, {1: 2, 2: 5}), "[0, 1, 1]")],
    },
    "choices-behind-the-answer-solve-4": {
        "call": "evenings",
        "brute": best_evenings,
        "tests": [([],), ([6],), ([1, 5],), ([5, 1],), ([5, 5],), ([6, 9, 5],), ([5, 2, 5],), ([3, 4, 5],), ([2, 9, 7],), ([4, 1, 1, 4],)],
        "random": lambda rng: ([rng.randint(1, 9) for _ in range(rng.randint(0, 8))],),
        "says": [(([6, 9, 5],), "[1, 3]")],
        "claims": [(([6, 9, 5],), "[3]"), (([6, 9, 5],), "[1, 2, 3]"), (([6, 9, 5],), "[3, 1]")],
    },
}
