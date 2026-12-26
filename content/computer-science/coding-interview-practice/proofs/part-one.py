from itertools import combinations, groupby, product


def scores(rng, least_different):
    while True:
        drawn = [rng.randint(0, 20) for _ in range(rng.randint(2, 7))]
        if len(set(drawn)) >= least_different(drawn):
            return (drawn,)


def second_when_equal_count_once(scores):
    best = max(scores)
    return max(score for score in scores if score < best)


def smallest_distance(houses):
    return min(abs(one - other) for one, other in combinations(houses, 2))


def longest_run(word):
    return max(len(list(run)) for _, run in groupby(word))


def word(rng, shortest):
    return ("".join(rng.choice("ab") for _ in range(rng.randint(shortest, 8))),)


def whole_pairs(boards):
    return sum((one + other) % 7 == 0 for one, other in combinations(boards, 2))


def some_boards(rng):
    return ([rng.randint(1, 25) for _ in range(rng.randint(0, 7))],)


BOARD_TESTS = [([3, 4, 10, 11, 7],), ([],), ([7],), ([3, 4],), ([3, 4, 7],), ([3, 10, 4],), ([7, 14, 21],), ([5, 9, 14, 7],), ([1, 2, 3],)]


def run_free_in_both(front, back):
    return max((end - start for start in range(len(front)) for end in range(start + 1, len(front) + 1) if all(front[start:end]) and all(back[start:end])), default=0)


def two_equal_rows(rng):
    seats = rng.randint(1, 8)
    return tuple([rng.randint(0, 1) for _ in range(seats)] for _ in range(2))


def shelves_of_2_and_5(length):
    return sum(sum(boards) == length for many in range(length // 2 + 1) for boards in product((2, 5), repeat=many))


PROOF = {
    "input-output-contract-solve-3": {
        "call": "second_best",
        "brute": second_when_equal_count_once,
        "tests": [([70, 90, 80],), ([60, 70, 80, 90],), ([1, 2],), ([2, 1],), ([5, 4, 3, 2, 1],), ([0, 9, 3, 7, 5, 1],)],
        "random": lambda rng: scores(rng, len),
        "says": [(([70, 90, 80],), "1")],
        "claims": [(([60, 70, 80, 90],), "70"), (([70, 90, 80],), "90")],
    },
    "questions-that-change-code-do-3": {
        "call": "second_best",
        "brute": second_when_equal_count_once,
        "tests": [([90, 90, 70],), ([70, 90, 80],), ([1, 2],), ([2, 1],), ([95, 85, 95, 60],), ([3, 3, 1, 1, 2],), ([8, 1, 0, 16],)],
        "random": lambda rng: scores(rng, lambda drawn: 2),
        "says": [(([90, 90, 70],), "70")],
        "claims": [(([90, 90, 70],), "90"), (([90, 90, 70],), "IndexError")],
    },
    "promises-in-the-input-do-2": {
        "call": "closest",
        "brute": smallest_distance,
        "tests": [([3, 8, 10, 17],), ([1, 2],), ([1, 9],), ([4, 4],), ([0, 1, 5],), ([0, 5, 6],), ([0, 7, 9, 20, 21],)],
        "random": lambda rng: (sorted(rng.randint(0, 50) for _ in range(rng.randint(2, 7))),),
        "says": [(([3, 8, 10, 17],), "2")],
        "claims": [(([3, 8, 10, 17],), "7", 4), (([3, 8, 10, 17],), "-7", 3)],
    },
    "promises-in-the-input-solve-4": {
        "call": "count_digits",
        "brute": lambda digits: [digits.count(digit) for digit in range(10)],
        "tests": [([9, 0, 9],), ([],), ([0],), ([9],), ([1, 2, 3],), (list(range(10)),)],
        "random": lambda rng: ([rng.randint(0, 9) for _ in range(rng.randint(0, 15))],),
        "says": [(([9, 0, 9],), "IndexError")],
        "claims": [(([9, 0, 9],), "IndexError"), (([9, 0, 9],), "IndexError")],
    },
    "edge-case-list-solve-4": {
        "call": "longest_run",
        "brute": longest_run,
        "tests": [("abbb",), ("aba",), ("aab",), ("b",), ("aaaa",), ("abcd",), ("aabba",)],
        "random": lambda rng: word(rng, 1),
        "says": [(("abbb",), "2")],
        "claims": [(("aba",), "2"), (("aab",), "1")],
    },
    "slow-but-right-do-2": {
        "call": "whole_pairs",
        "brute": whole_pairs,
        "tests": BOARD_TESTS,
        "random": some_boards,
        "says": [(([3, 4],), "2")],
        "claims": [(([7],), "1"), (([3, 4],), "0")],
    },
    "repeated-question-do-2": {
        "call": "whole_pairs",
        "brute": whole_pairs,
        "tests": BOARD_TESTS,
        "random": some_boards,
        "says": [(([3, 4, 10, 11, 7],), "4")],
        "claims": [(([3, 4, 10, 11, 7],), "2", 5), (([3, 4, 10, 11, 7],), "5")],
    },
    "repeated-question-solve-4": {
        "call": "whole_pairs",
        "brute": whole_pairs,
        "tests": BOARD_TESTS,
        "random": some_boards,
        "says": [(([3, 4],), "0")],
        "claims": [(([3, 4, 7],), "0"), (([3, 10, 4],), "1")],
    },
    "easier-version-first-do-3": {
        "call": "two_rows",
        "brute": run_free_in_both,
        "tests": [([1, 1, 0, 1, 1], [1, 1, 1, 1, 0]), ([1], [0]), ([1], [1]), ([0, 1, 1, 1], [1, 1, 1, 1]), ([1, 0, 1], [1, 1, 1]), ([1, 1, 1, 0], [1, 1, 1, 1]), ([0, 0], [1, 1])],
        "random": two_equal_rows,
        "says": [(([1, 1, 0, 1, 1], [1, 1, 1, 1, 0]), "2")],
        "claims": [(([1, 1, 0, 1, 1], [1, 1, 1, 1, 0]), "5", 3), (([1, 1, 0, 1, 1], [1, 1, 1, 1, 0]), "0", 4)],
    },
    "start-from-the-last-step-do-3": {
        "call": "ways",
        "brute": shelves_of_2_and_5,
        "tests": [(0,), (1,), (2,), (3,), (5,), (7,), (9,), (10,), (14,)],
        "random": lambda rng: (rng.randint(0, 14),),
        "says": [((7,), "2")],
        "claims": [((7,), "0"), ((7,), "3"), ((7,), "4")],
    },
}
