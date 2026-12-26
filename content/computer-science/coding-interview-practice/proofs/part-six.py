def kth_place(values, k):
    return sorted(values)[k - 1] if k <= len(values) else None


def some_values(rng):
    return [rng.randrange(7) for _ in range(rng.randint(0, 8))]


def some_place(rng):
    values = some_values(rng)
    return values, rng.randint(1, len(values) + 1)


LISTS = [[], [3], [4, 4, 4], [1, 2, 3, 4], [4, 3, 2, 1], [5, 2, 8, 1, 9], [2, 1], [4, 1, 4], [4, 1]]
PLACES = [(values, k) for values in LISTS for k in range(1, len(values) + 2)]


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
}
