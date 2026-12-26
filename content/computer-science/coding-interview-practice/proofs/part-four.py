from itertools import product


def spiral(grid):
    rows = [tuple(row) for row in grid]
    return list(rows[0]) + spiral(list(zip(*rows[1:]))[::-1]) if rows else []


def ring(grid):
    last_row, last_col = len(grid) - 1, len(grid[0]) - 1
    inner = {grid[r][c] for r, c in product(range(1, last_row), range(1, last_col))}
    return [value for value in spiral(grid) if value not in inner]


def numbered(rows, cols):
    return [[r * cols + c + 1 for c in range(cols)] for r in range(rows)]


def longest_line(red):
    return max((sum(any((r + k, c + k) == (row, col) for k in range(-9, 10)) for row, col in red) for r, c in red), default=0)


def totals(grid):
    return [[sum(sum(row[:c]) for row in grid[:r]) for c in range(len(grid[0]) + 1)] for r in range(len(grid) + 1)]


def squares(t):
    up_to = [[b - a for a, b in zip(row, row[1:])] for row in t]
    return [[b - a for a, b in zip(above, row)] for above, row in zip(up_to, up_to[1:])]


def some_block(rng):
    rows, cols = rng.randint(1, 5), rng.randint(1, 5)
    r1, c1 = rng.randrange(rows), rng.randrange(cols)
    return totals(some_grid(rng, rows, cols)), r1, rng.randint(r1 + 1, rows), c1, rng.randint(c1 + 1, cols)


def some_grid(rng, rows, cols):
    return [[rng.randint(-5, 9) for _ in range(cols)] for _ in range(rows)]


def some_jobs(rng):
    n = rng.randint(1, 8)
    ends = [sorted((rng.randrange(n), rng.randrange(n))) for _ in range(rng.randint(0, 5))]
    return n, [(first, last, rng.randint(-4, 9)) for first, last in ends]


def numbers(rng):
    return ([rng.randint(0, 40) for _ in range(rng.randint(0, 6))],)


def up_to_length(rng):
    n = rng.randint(1, 8)
    return ([rng.randint(1, n) for _ in range(n)],)


def not_there(numbers):
    return sorted(set(range(1, len(numbers) + 1)) - set(numbers))


def good_stretches(levels, goal):
    n = len(levels)
    return sum(sum(levels[i:j]) == goal * (j - i) for i in range(n) for j in range(i + 1, n + 1))


def some_levels(rng):
    return [rng.randint(57, 63) for _ in range(rng.randint(0, 9))], 60


HALL = [[2, 1, 3], [4, 5, 1], [1, 2, 5]]

PROOF = {
    "grid-line-keys-do-3": {
        "call": "box_of",
        "brute": lambda row, col: next(i for i, (r, c) in enumerate(product((0, 3, 6), repeat=2)) if r <= row < r + 3 and c <= col < c + 3),
        "tests": [(4, 7), (0, 0), (8, 8), (0, 8), (8, 0), (3, 3), (2, 5)],
        "random": lambda rng: (rng.randint(0, 8), rng.randint(0, 8)),
        "says": [((4, 7), "11")],
        "claims": [((4, 7), "3"), ((4, 7), "7")],
    },
    "grid-line-keys-solve-4": {
        "call": "busiest_line",
        "brute": longest_line,
        "tests": [([(0, 1), (1, 2), (3, 2)],), ([],), ([(4, 4)],), ([(0, 1), (1, 0)],), ([(0, 0), (1, 1), (5, 5), (2, 3)],), ([(2, 0), (0, 2), (3, 1)],)],
        "random": lambda rng: (rng.sample(list(product(range(6), repeat=2)), rng.randint(0, 8)),),
        "says": [(([(0, 1), (1, 2), (3, 2)],), "2")],
        "claims": [(([(0, 1), (1, 2), (3, 2)],), "1", 3), (([(0, 1), (1, 2), (3, 2)],), "3", 3)],
    },
    "shrinking-borders-do-3": {
        "call": "edge",
        "brute": ring,
        "tests": [([[5, 6, 7]],), ([[1, 2], [3, 4]],), ([[1, 2]],), (numbered(3, 3),), (numbered(4, 2),), (numbered(3, 4),), (numbered(2, 5),)],
        "random": lambda rng: (numbered(rng.randint(1, 6), rng.randint(2, 6)),),
        "says": [(([[5, 6, 7]],), "[5, 6, 7, 6, 5]")],
        "claims": [(([[1, 2], [3, 4]],), "[1, 2, 4]"), (([[5, 6, 7]],), "[5, 6, 7, 6, 5]")],
    },
    "shrinking-borders-solve-4": {
        "call": "walk_round",
        "brute": spiral,
        "tests": [([[1, 2, 3], [4, 5, 6]],), ([[1]],), ([[1, 2, 3]],), ([[1], [2], [3]],), (numbered(3, 3),), (numbered(3, 4),), (numbered(5, 4),)],
        "random": lambda rng: (numbered(rng.randint(1, 6), rng.randint(1, 6)),),
        "says": [(([[1, 2, 3], [4, 5, 6]],), "[1, 2, 3, 6, 5, 4]")],
        "claims": [(([[1, 2, 3]],), "[1, 2, 3, 2, 1]"), (([[1, 2, 3], [4, 5, 6]],), "[1, 2, 3, 6, 6, 5, 4]")],
    },
    "rectangle-sums-do-3": {
        "call": "block",
        "brute": lambda t, r1, r2, c1, c2: sum(sum(row[c1:c2]) for row in squares(t)[r1:r2]),
        "tests": [([[0, 0, 0], [0, 2, 3], [0, 6, 12]], 1, 2, 1, 2), (totals(HALL), 1, 3, 1, 3), (totals(HALL), 0, 3, 0, 3), (totals(HALL), 0, 1, 1, 3), (totals(HALL), 2, 3, 0, 1), (totals(HALL), 1, 2, 2, 3)],
        "random": some_block,
        "says": [(([[0, 0, 0], [0, 2, 3], [0, 6, 12]], 1, 2, 1, 2), "3")],
        "claims": [(([[0, 0, 0], [0, 2, 3], [0, 6, 12]], 1, 2, 1, 2), "15"), (([[0, 0, 0], [0, 2, 3], [0, 6, 12]], 1, 2, 1, 2), "1")],
    },
    "rectangle-sums-solve-4": {
        "call": "totals",
        "brute": totals,
        "tests": [([[2, 1], [4, 5]],), (HALL,), ([[7]],), ([[1, 2, 3]],), ([[1], [2], [3]],), ([[0, 1], [1, 0], [-2, 5]],)],
        "random": lambda rng: (some_grid(rng, rng.randint(1, 5), rng.randint(1, 5)),),
        "says": [(([[2, 1], [4, 5]],), "[[0, 0, 0], [0, 2, 3], [0, 6, 12]]")],
        "claims": [(([[2, 1], [4, 5]],), "[[0, 0, 0], [0, 2, 3], [0, 6, 16]]"), (([[2, 1], [4, 5]],), "IndexError")],
    },
    "range-updates-do-2": {
        "call": "after",
        "brute": lambda n, jobs: [sum(extra for first, last, extra in jobs if first <= place <= last) for place in range(n)],
        "tests": [(4, [(1, 2, 5)]), (6, [(1, 3, 5), (2, 5, 2)]), (3, []), (1, [(0, 0, 4)]), (5, [(0, 4, 1), (4, 4, 2)]), (5, [(1, 1, 3), (2, 3, 3)])],
        "random": some_jobs,
        "says": [((4, [(1, 2, 5)]), "[0, 5, 0, 0]")],
        "claims": [((4, [(1, 2, 5)]), "[0, 5, 5, 10]"), ((4, [(1, 2, 5)]), "[0, 5, 5, 5]")],
    },
    "range-updates-solve-4": {
        "call": "first_wet",
        "brute": lambda marks, limit: next((bed for bed in range(len(marks)) if sum(marks[:bed + 1]) >= limit), None),
        "tests": [([0, 5, 2, 0, -5, 0, -2], 6), ([], 1), ([3, 0, -3], 3), ([3, 0, -3], 4), ([1, 1, 1, -3], 3), ([0, 9, -9], 5)],
        "random": lambda rng: ([rng.randint(-4, 6) for _ in range(rng.randint(0, 8))], rng.randint(1, 9)),
        "says": [(([0, 5, 2, 0, -5, 0, -2], 6), "2")],
        "claims": [(([0, 5, 2, 0, -5, 0, -2], 6), "None", 3), (([0, 5, 2, 0, -5, 0, -2], 6), "None", 4)],
    },
    "reading-by-state-do-2": {
        "call": "count_words",
        "brute": lambda line: len(line.replace("-", " ").split()),
        "tests": [("to--be-or",), ("",), ("---",), ("one",), ("-one-",), ("a-b-c-d",), ("ab---cd--",)],
        "random": lambda rng: ("".join(rng.choice("ab-") for _ in range(rng.randint(0, 12))),),
        "says": [(("to--be-or",), "1")],
        "claims": [(("to--be-or",), "4"), (("to--be-or",), "0")],
    },
    "reading-by-state-solve-4": {
        "call": "add_up",
        "brute": lambda text: sum(map(int, text.split(","))),
        "tests": [("12,5,30",), ("7",), ("40",), ("0,0",), ("1,2,3",), ("100,20,3",)],
        "random": lambda rng: (",".join(str(rng.randint(0, 300)) for _ in range(rng.randint(1, 6))),),
        "says": [(("12,5,30",), "47")],
        "claims": [(("12,5,30",), "17", 5), (("12,5,30",), "11", 4)],
    },
    "collect-then-join-do-2": {
        "call": "first_letters",
        "brute": lambda line: "".join(word.title()[0] for word in line.split(" ")),
        "tests": [("very long word",), ("one",), ("a b",), ("big red bus stop",), ("x y z",), ("as soon as possible",)],
        "random": lambda rng: (" ".join(rng.choice(["ab", "c", "def", "go"]) for _ in range(rng.randint(1, 6))),),
        "says": [(("very long word",), "'VLW'")],
        "claims": [(("very long word",), "['V', 'L', 'W']", 4), (("very long word",), "'W'", 3)],
    },
    "collect-then-join-do-3": {
        "call": "price_line",
        "brute": lambda prices: repr(prices)[1:-1],
        "tests": [([3, 12, 5],), ([],), ([7],), ([0, 0],), ([10, 20, 30, 40],), ([1, 100],)],
        "random": numbers,
        "says": [(([3, 12, 5],), "TypeError")],
        "claims": [(([3, 12, 5],), "'3, , 12, , 5, '"), (([3, 12, 5],), "'[3, 12, 5], [3, 12, 5], [3, 12, 5]'")],
    },
    "collect-then-join-solve-4": {
        "call": "tidy",
        "brute": lambda line: "-".join(line.replace("-", " ").split()),
        "tests": [("--to---be",), ("",), ("one",), ("-a",), ("a-b",), ("a----b--c",), ("---x-y",)],
        "random": lambda rng: ("".join(rng.choice("ab--") for _ in range(rng.randint(0, 12))).rstrip("-"),),
        "says": [(("--to---be",), "'to-be'")],
        "claims": [(("--to---be",), "'-to-be'"), (("--to---be",), "'-to---be'")],
    },
    "swap-it-home-do-2": {
        "call": "hang",
        "brute": sorted,
        "tests": [([2, 3, 4, 1],), ([3, 1, 4, 2],), ([1],), ([2, 1],), ([1, 2, 3],), ([5, 4, 3, 2, 1],), ([4, 3, 1, 2],)],
        "random": lambda rng: ((lambda n: rng.sample(range(1, n + 1), n))(rng.randint(0, 9)),),
        "says": [(([2, 3, 4, 1],), "[1, 2, 3, 4]")],
        "claims": [(([2, 3, 4, 1],), "[3, 2, 1, 4]", 2), (([2, 3, 4, 1],), "IndexError", 3)],
    },
    "swap-it-home-do-3": {
        "call": "missing",
        "brute": not_there,
        "tests": [([2, 3, 1, 3],), ([2, 1],), ([1, 1],), ([4, 1, 1, 2],), ([1, 2, 3],), ([3, 3, 3],), ([5, 4, 2, 2, 1],)],
        "random": up_to_length,
        "says": [(([2, 1],), "[]")],
        "claims": [(([2, 3, 1, 3],), "[1, 2, 3, 4]"), (([2, 3, 1, 3],), "[1, 2, 4]")],
    },
    "sign-as-a-mark-do-2": {
        "call": "twice",
        "brute": lambda numbers: next((x for i, x in enumerate(numbers) if x in numbers[:i]), None),
        "tests": [([2, 3, 1, 3],), ([2, 4, 1, 4],), ([1, 2, 3],), ([1, 1],), ([3, 1, 2, 1],), ([2, 2, 1],), ([1],), ([4, 3, 2, 1],)],
        "random": up_to_length,
        "says": [(([2, 3, 1, 3],), "1")],
        "claims": [(([2, 4, 1, 4],), "IndexError"), (([1, 2, 3],), "2")],
    },
    "sign-as-a-mark-solve-4": {
        "call": "not_there",
        "brute": not_there,
        "tests": [([2, 3, 1, 3],), ([1],), ([2, 1],), ([1, 1],), ([3, 3, 3],), ([4, 1, 1, 2],), ([2, 2, 2, 2, 5],)],
        "random": up_to_length,
        "says": [(([2, 3, 1, 3],), "[4]")],
        "claims": [(([2, 3, 1, 3],), "[3, 4]", 3), (([2, 3, 1, 3],), "[3]", 4)],
    },
    "saying-the-invariant-do-2": {
        "call": "calm",
        "brute": good_stretches,
        "tests": [([62, 58, 60], 60), ([], 60), ([60], 60), ([59], 60), ([62, 58, 60, 57, 63], 60), ([59, 61, 60, 60], 60), ([62, 60], 60), ([5, 3, 6, 2], 4)],
        "random": some_levels,
        "says": [(([62, 58, 60], 60), "3")],
        "claims": [(([62, 58, 60], 60), "1", 1), (([62, 58, 60], 60), "0", 3)],
    },
    "saying-the-invariant-do-3": {
        "call": "calm",
        "brute": good_stretches,
        "tests": [([62, 58, 60], 60), ([], 60), ([60], 60), ([59], 60), ([62, 58, 60, 57, 63], 60), ([59, 61, 60, 60], 60), ([62, 60], 60), ([5, 3, 6, 2], 4)],
        "random": some_levels,
        "says": [(([62, 58, 60], 60), "2")],
        "claims": [(([62, 58, 60], 60), "2"), (([62, 60], 60), "2")],
    },
}
