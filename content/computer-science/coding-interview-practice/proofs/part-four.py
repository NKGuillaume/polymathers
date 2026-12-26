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
}
