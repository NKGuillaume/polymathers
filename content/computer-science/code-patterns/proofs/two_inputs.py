from itertools import combinations


def walks(rows, cols, r=0, c=0):
    if (r, c) == (rows - 1, cols - 1):
        yield [(r, c)]
        return
    for down, right in ((1, 0), (0, 1)):
        if r + down < rows and c + right < cols:
            for rest in walks(rows, cols, r + down, c + right):
                yield [(r, c), *rest]

def all_walks(grid):
    return walks(len(grid), len(grid[0]))

def count_routes(grid):
    return sum(all(grid[r][c] != "#" for r, c in walk) for walk in all_walks(grid))

def cheapest_path(fees):
    return min(sum(fees[r][c] for r, c in walk) for walk in all_walks(fees))

def most_coins(grid):
    return max(sum(grid[r][c] for r, c in walk) for walk in all_walks(grid))

def subsequences(word):
    return {"".join(chosen) for size in range(len(word) + 1) for chosen in combinations(word, size)}

def common_length(one, other):
    return max(map(len, subsequences(one) & subsequences(other)))

def changes_needed(old, new):
    return len(old) + len(new) - 2 * common_length(old, new)

def stretches(word):
    return {word[start:end] for start in range(len(word) + 1) for end in range(start, len(word) + 1)}

def longest_run(one, other):
    return max(map(len, stretches(one) & stretches(other)))

def subsets(items):
    return (chosen for size in range(len(items) + 1) for chosen in combinations(items, size))

def best_value(items, limit):
    return max(sum(value for _, value in chosen) for chosen in subsets(items) if sum(weight for weight, _ in chosen) <= limit)

def can_pay(coins, target):
    return any(sum(chosen) == target for chosen in subsets(coins))

def open_grid(rng):
    rows, cols = rng.randint(1, 4), rng.randint(1, 4)
    return ["".join(rng.choice("...#") for _ in range(cols)) for _ in range(rows)]

def number_grid(rng):
    rows, cols = rng.randint(1, 4), rng.randint(1, 4)
    return ([[rng.randint(0, 9) for _ in range(cols)] for _ in range(rows)],)

def word(rng):
    return "".join(rng.choice("ABC") for _ in range(rng.randint(0, 6)))

def two_words(rng):
    return word(rng), word(rng)

def bag(rng):
    return [[rng.randint(1, 6), rng.randint(1, 9)] for _ in range(rng.randint(0, 6))], rng.randint(0, 12)

PROOF = {
    "grid-path-table-do-3-rebuild": {
        "call": "count_routes",
        "brute": count_routes,
        "tests": [(["...", ".#.", "..."],), (["."],), ([".."],), (["..", ".."],), (["...", "...", "..."],), (["#.", ".."],), ([".#", ".."],), ([".", ".", "."],), (["....", ".#..", "...."],)],
        "random": lambda rng: (open_grid(rng),),
        "says": [((["...", ".#.", "..."],), '2')],
        "claims": [(([".."],), '0'), ((["..", ".."],), '0'), ((["..", ".."],), '1')],
    },
    "common-subsequence-do-3-rebuild": {
        "call": "common_length",
        "brute": common_length,
        "tests": [("TEAM", "MEAT"), ("", "A"), ("A", "A"), ("AA", "A"), ("A", "AB"), ("AB", "BAB"), ("ABC", "ABC"), ("BA", "AB")],
        "random": two_words,
        "says": [(("TEAM", "MEAT"), '2')],
        "claims": [(("A", "A"), 'IndexError'), (("AA", "A"), '2'), (("A", "AB"), '0')],
    },
    "zero-one-knapsack-do-3-rebuild": {
        "call": "best_value",
        "brute": best_value,
        "tests": [([[3, 4], [4, 5], [5, 6]], 7), ([], 5), ([[3, 4]], 3), ([[3, 4]], 2), ([[3, 4], [3, 5]], 3), ([[2, 3]], 6), ([[1, 1], [2, 5], [2, 5]], 4), ([[6, 9], [5, 7], [5, 7]], 10)],
        "random": bag,
        "says": [(([[3, 4], [4, 5], [5, 6]], 7), '9')],
        "claims": [(([[3, 4]], 3), '0'), (([[3, 4]], 2), '4'), (([[3, 4], [3, 5]], 3), '9')],
    },
    "grid-path-table-solve-1-rebuild": {
        "call": "cheapest_path",
        "brute": cheapest_path,
        "tests": [([[1, 1, 1], [9, 9, 1]],), ([[5]],), ([[1, 9, 1]],), ([[1, 9], [1, 1]],), ([[1, 2], [3, 4], [5, 6]],), ([[4], [3], [2]],), ([[1, 9, 9], [1, 1, 9], [9, 1, 1]],)],
        "random": number_grid,
        "says": [(([[1, 1, 1], [9, 9, 1]],), '20')],
        "claims": [(([[1, 9], [1, 1]],), 'inf'), (([[1, 9, 1]],), '2')],
    },
    "grid-path-table-solve-2-transfer": {
        "call": "most_coins",
        "brute": most_coins,
        "tests": [([[1, 3], [2, 1]],), ([[5]],), ([[1, 1]],), ([[1, 1], [1, 1]],), ([[0, 9, 0], [8, 0, 0], [0, 0, 7]],), ([[2], [3], [4]],), ([[1, 2, 3], [4, 5, 6]],), ([[5, 0], [3, 0]],)],
        "random": number_grid,
        "says": [(([[1, 3], [2, 1]],), '5')],
        "claims": [(([[1, 1]],), 'IndexError'), (([[1, 3], [2, 1]],), '3'), (([[1, 1], [1, 1]],), '5')],
    },
    "common-subsequence-solve-1-rebuild": {
        "call": "changes_needed",
        "brute": changes_needed,
        "tests": [("ABC", "AC"), ("", ""), ("A", "AB"), ("AB", "CD"), ("BA", "AB"), ("AAB", "ABB"), ("ABCD", "")],
        "random": two_words,
        "says": [(("ABC", "AC"), '3')],
        "claims": [(("A", "AB"), '0'), (("AB", "CD"), '0')],
    },
    "common-subsequence-solve-2-transfer": {
        "call": "longest_run",
        "brute": longest_run,
        "tests": [("TEAM", "STEAL"), ("", "A"), ("AA", "A"), ("AB", "AC"), ("A", "AB"), ("ABAB", "BABA"), ("ABC", "XBCY"), ("AXBXC", "ABC"), ("AB", "ACB")],
        "random": two_words,
        "says": [(("TEAM", "STEAL"), '3')],
        "claims": [(("AA", "A"), '2'), (("AB", "ACB"), '2'), (("A", "AB"), '0')],
    },
    "zero-one-knapsack-solve-1-rebuild": {
        "call": "best_value",
        "brute": best_value,
        "tests": [([[2, 3]], 6), ([], 5), ([[2, 3]], 2), ([[5, 4]], 3), ([[1, 1], [2, 5]], 4), ([[3, 4], [4, 5], [5, 6]], 7), ([[6, 9], [5, 7], [5, 7]], 10)],
        "random": bag,
        "says": [(([[2, 3]], 6), '9')],
        "claims": [(([[2, 3]], 2), '0'), (([[5, 4]], 3), '4')],
    },
    "zero-one-knapsack-solve-2-transfer": {
        "call": "can_pay",
        "brute": can_pay,
        "tests": [([5, 2, 2], 4), ([], 0), ([], 3), ([2], 2), ([2, 5], 7), ([2], 4), ([3, 3, 4], 7), ([1, 4, 9], 8), ([1], 1), ([3], 1)],
        "random": lambda rng: ([rng.randint(1, 7) for _ in range(rng.randint(0, 6))], rng.randint(0, 20)),
        "says": [(([5, 2, 2], 4), 'True')],
        "claims": [(([2], 2), 'False'), (([2], 2), 'False'), (([2, 5], 7), 'False')],
    },
}
