from itertools import combinations

def some(rng, pool, most=8):
    return [rng.choice(pool) for _ in range(rng.randint(0, most))]

def runs(xs):
    return [xs[i:j] for i in range(len(xs)) for j in range(i + 1, len(xs) + 1)]

def first_repeat(tickets):
    ends = [i for i in range(len(tickets)) if tickets[i] in tickets[:i]]
    return tickets[ends[0]] if ends else None

def by_label(pairs):
    return {k: [n for q, n in pairs if q == k] for k in dict.fromkeys(k for k, _ in pairs)}

def same_parts(boxes):
    out = []
    for name, parts in boxes.items():
        home = next((g for g in out if sorted(boxes[g[0]]) == sorted(parts)), None)
        home.append(name) if home else out.append([name])
    return out

def shapes(tunes):
    return by_label([(tuple(n - t[0] for n in t), k) for k, t in tunes.items()])

def balance(weights, load):
    return next(((a, b) for a, b in combinations(weights, 2) if a + b == load), None)

def one_pair(rng):
    while True:
        weights = sorted(rng.randint(1, 20) for _ in range(rng.randint(0, 7)))
        load = rng.randint(2, 40)
        if sum(a + b == load for a, b in combinations(weights, 2)) < 2:
            return weights, load

def trips(people, limit):
    if not people:
        return 0
    first, rest = people[0], people[1:]
    alone = 1 + trips(rest, limit)
    shared = [1 + trips(rest[:i] + rest[i + 1:], limit) for i in range(len(rest)) if first + rest[i] <= limit]
    return min([alone, *shared])

def named(rng, make):
    return {name: make() for name in "ABCDEF"[: rng.randint(0, 6)]}

def window(rng):
    steps = [rng.randint(0, 9) for _ in range(rng.randint(1, 8))]
    return steps, rng.randint(1, len(steps))

def fresh(songs):
    return [r for r in runs(songs) if len(set(r)) == len(r)]

SONGS = ["Moon", "Rain", "Fire", "Sea"]

PROOF = {
    "seen-set-do-3": {
        "call": "first_repeat",
        "brute": first_repeat,
        "tests": [([7, 3, 9, 3, 7],), ([],), ([5],), ([1, 2, 3],), ([4, 4],), ([1, 2, 2, 1],), ([9, 8, 7, 9, 8],)],
        "random": lambda r: (some(r, range(1, 8)),),
        "says": [(([7, 3, 9, 3, 7],), "3")],
        "claims": [
            (([7, 3],), "AttributeError"),
            (([7, 3],), "7", {2: "seen.add(ticket)", 3: "repeated = ticket in seen"}),
            (([7, 3],), "7"),
            (([3, 3],), "{3}"),
        ],
    },
    "seen-set-solve-1": {
        "call": "uses_it_up",
        "brute": lambda prices, voucher: any(a + b == voucher for a, b in combinations(prices, 2)),
        "tests": [([10, 35, 15], 50), ([], 50), ([25], 50), ([25, 25], 50), ([10, 30, 5], 50), ([40, 7, 3, 10], 50), ([30, 20], 50), ([70, 20], 50), ([30, 30], 50)],
        "random": lambda r: (some(r, range(1, 15)), r.randint(2, 28)),
        "says": [(([10, 35, 15], 50), "True")],
        "claims": [(([30, 20], 50), "False"), (([70, 20], 50), "True"), (([30, 30], 50), "True"), (([10], 50), "True")],
    },
    "seen-set-solve-2": {
        "call": "returning",
        "brute": lambda visitors: sum(v in visitors[:i] for i, v in enumerate(visitors)),
        "tests": [(["Ana", "Ben", "Ana", "Ana"],), ([],), (["Ana"],), (["Ana", "Ben"],), (["Ana", "Ben", "Cy", "Ana"],), (["Ben", "Ben", "Ben"],)],
        "random": lambda r: (some(r, ["Ana", "Ben", "Cy", "Dev"]),),
        "says": [((["Ana", "Ben", "Ana", "Ana"],), "1")],
        "claims": [((["Ana", "Ana"],), "0"), ((["Ana", "Ana"],), "KeyError")],
    },
    "seen-set-solve-3": {
        "call": "too_soon",
        "brute": lambda badges, gap: any(badges[i] == badges[j] and j - i <= gap for i, j in combinations(range(len(badges)), 2)),
        "tests": [(["A", "B", "A"], 2), (["A", "B", "A"], 1), ([], 3), (["A"], 1), (["A", "A"], 1), (["A", "B", "C", "A"], 2), (["A", "B", "C", "A", "A"], 1), (["A", "B"], 5)],
        "random": lambda r: (some(r, "ABCDE"), r.randint(1, 4)),
        "says": [((["A", "B", "A"], 2), "True"), ((["A", "B", "A"], 1), "False")],
        "claims": [((["A", "B", "A"], 1), "True"), ((["A", "A"], 1), "False", {2: "i", 3: "badge"}), ((["A", "B"], 1), "True")],
    },
    "group-by-key-do-3": {
        "call": "same_parts",
        "brute": same_parts,
        "tests": [
            ({"A": ["nut", "bolt"], "B": ["cap"], "C": ["bolt", "nut"]},),
            ({},),
            ({"A": []},),
            ({"A": ["nut"], "B": ["nut", "nut"]},),
            ({"A": ["nut", "bolt"], "B": ["bolt", "nut"]},),
            ({"A": ["cap", "nut", "bolt"], "B": ["nut", "bolt", "cap"], "C": ["bolt", "cap", "nut"]},),
            ({"A": ["nut"], "B": ["cap"], "C": ["nut"], "D": ["cap"]},),
        ],
        "random": lambda r: (named(r, lambda: some(r, ["nut", "bolt", "cap"], 3)),),
        "says": [(({"A": ["nut", "bolt"], "B": ["cap"], "C": ["bolt", "nut"]},), "[['A', 'C'], ['B']]")],
        "claims": [
            (({"A": ["nut", "bolt"], "B": ["bolt", "nut"]},), "[['A'], ['B']]", 3),
            (({"A": ["cap"], "B": ["cap"]},), "[['B']]", 5),
            (({"A": ["cap"]},), "KeyError"),
            (({"A": ["cap"]},), "UnboundLocalError"),
        ],
    },
    "group-by-key-solve-1": {
        "call": "by_minute",
        "brute": lambda runners: by_label([(s // 60, n) for n, s in runners]),
        "tests": [([("Ana", 210), ("Ben", 195), ("Cy", 250)],), ([],), ([("Ana", 59)],), ([("Ana", 60), ("Ben", 119)],), ([("Ana", 210), ("Ben", 195)],), ([("Ana", 130), ("Ben", 70), ("Cy", 179)],), ([("Ana", 65), ("Ben", 125)],)],
        "random": lambda r: ([(n, r.randint(0, 400)) for n in "ABCDEF"[: r.randint(0, 6)]],),
        "says": [(([("Ana", 210), ("Ben", 195), ("Cy", 250)],), "{3: ['Ana', 'Ben'], 4: ['Cy']}")],
        "claims": [(([("Ana", 210), ("Ben", 195)],), "{30: ['Ana'], 15: ['Ben']}"), (([("Ana", 210), ("Ben", 195)],), "{3.5: ['Ana'], 3.25: ['Ben']}"), (([("Ana", 210)],), "AttributeError")],
    },
    "group-by-key-solve-2": {
        "call": "by_team",
        "brute": lambda players: by_label([(t, n) for n, t in players]),
        "tests": [([("Ana", "red"), ("Ben", "red")],), ([],), ([("Ana", "red")],), ([("Ana", "red"), ("Ben", "blue")],), ([("Ana", "red"), ("Ben", "blue"), ("Cy", "red")],), ([("Ana", "blue"), ("Ben", "blue"), ("Cy", "blue")],)],
        "random": lambda r: ([(n, r.choice(["red", "blue", "green"])) for n in "ABCDEF"[: r.randint(0, 6)]],),
        "says": [(([("Ana", "red"), ("Ben", "red")],), "{'red': ['Ben']}")],
        "claims": [(([("Ana", "red")],), "KeyError"), (([("Ana", "red"), ("Ben", "blue")],), "KeyError")],
    },
    "group-by-key-solve-3": {
        "call": "shapes",
        "brute": shapes,
        "tests": [({"A": [1, 3], "B": [4, 6], "C": [5, 6]},), ({},), ({"A": [7]},), ({"A": [1, 3], "B": [3, 1]},), ({"A": [1, 3, 5], "B": [4, 6, 8]},), ({"A": [2, 2], "B": [5, 5], "C": [2, 5]},), ({"A": [1, 3]},), ({"A": [1, 3], "B": [4, 6]},)],
        "random": lambda r: (named(r, lambda: [r.randint(1, 4) for _ in range(r.randint(1, 3))]),),
        "says": [(({"A": [1, 3], "B": [4, 6], "C": [5, 6]},), "{(0, 2): ['A', 'B'], (0, 1): ['C']}")],
        "claims": [(({"A": [1, 3]},), "{(0, -2): ['A']}"), (({"A": [1, 3], "B": [4, 6]},), "{(1, 3): ['A'], (4, 6): ['B']}"), (({"A": [1, 3]},), "KeyError"), (({"A": [1, 3]},), "{(0, 2): [[1, 3]]}")],
    },
    "two-pointers-do-3": {
        "call": "balance",
        "brute": balance,
        "tests": [([1, 4, 7, 12], 11), ([], 5), ([5], 10), ([2, 5, 8], 13), ([2, 5, 8], 7), ([5, 5], 10), ([1, 2, 4, 9], 100), ([3, 6, 10, 15, 21], 25)],
        "random": one_pair,
        "says": [(([1, 4, 7, 12], 11), "(4, 7)")],
        "claims": [
            (([2, 5, 8], 13), "IndexError"),
            (([5], 10), "(5, 5)"),
            (([2, 5, 8], 13), "None", {3: "right -= 1", 4: "left += 1"}),
            (([2, 5, 8], 7), "None", {3: "right -= 1", 4: "left += 1"}),
            (([2, 5, 8], 13), "IndexError", {3: "right += 1"}),
        ],
    },
    "two-pointers-solve-1": {
        "call": "mirrored",
        "brute": lambda tiles: tiles == tiles[::-1],
        "tests": [(["A", "B", "A"],), ([],), (["A"],), (["A", "B"],), (["A", "B", "B", "A"],), (["A", "B", "C", "A"],), (["A", "B", "C", "B", "A"],), (["A", "B", "C", "D", "A"],)],
        "random": lambda r: (lambda half: (half + half[::-1][r.randint(0, 1) :],) if r.random() < 0.5 else (half,))(some(r, "ABC", 6)),
        "says": [((["A", "B", "A"],), "True"), ((["A", "B"],), "False")],
        "claims": [((["A", "B", "A"],), "IndexError"), ((["A", "B", "A"],), "False"), ((["A", "B", "A"],), "IndexError", {3: "right + 1"})],
    },
    "two-pointers-solve-2": {
        "call": "kayaks",
        "brute": trips,
        "tests": [([50, 60, 70], 120), ([], 120), ([50], 120), ([50, 50], 120), ([70, 80, 90], 120), ([40, 50, 70, 80], 120), ([30, 40, 50, 60, 100], 100)],
        "random": lambda r: (sorted(some(r, range(1, 11), 7)), r.randint(10, 20)),
        "says": [(([50, 60, 70], 120), "1")],
        "claims": [(([50], 120), "0"), (([50, 50], 120), "2")],
    },
    "two-pointers-solve-3": {
        "call": "pairs_that_fit",
        "brute": lambda parcels, limit: sum(a + b <= limit for a, b in combinations(parcels, 2)),
        "tests": [([1, 3, 4, 8], 7), ([], 5), ([2], 9), ([1, 2], 5), ([5, 6], 3), ([1, 2, 3], 10), ([2, 2, 2, 2], 4), ([1, 5, 6, 7, 9], 12)],
        "random": lambda r: (sorted(some(r, range(1, 12))), r.randint(1, 22)),
        "says": [(([1, 3, 4, 8], 7), "3")],
        "claims": [(([5, 6], 3), "1"), (([1, 2, 3], 10), "2", {2: "1"}), (([1, 2], 5), "2", {2: "right - left + 1"})],
    },
    "sliding-window-do-3": {
        "call": "longest_fresh",
        "brute": lambda songs: max(map(len, fresh(songs)), default=0),
        "tests": [(["Moon", "Rain", "Fire", "Rain"],), ([],), (["Moon", "Moon"],), (["Moon", "Rain", "Rain", "Moon"],), (["Moon", "Rain"],), (["Moon", "Rain", "Fire", "Sea"],), (["Moon", "Rain", "Fire", "Moon", "Rain", "Fire", "Rain", "Rain"],)],
        "random": lambda r: (some(r, SONGS, 9),),
        "says": [((["Moon", "Rain", "Fire", "Rain"],), "3")],
        "claims": [((["Moon", "Rain", "Rain", "Moon"],), "3", 3), ((["Moon", "Moon"],), "2", 4), ((["Moon", "Rain"],), "1")],
    },
    "sliding-window-solve-1": {
        "call": "best_stretch",
        "brute": lambda steps, days: max(sum(steps[i : i + days]) for i in range(len(steps) - days + 1)),
        "tests": [([4, 1, 6, 5], 2), ([3], 1), ([1, 2, 3], 2), ([1, 2, 3, 9], 2), ([9, 1, 1, 1], 2), ([2, 7, 1], 3), ([1, 8, 2, 9, 3], 3), ([5, 4, 6], 1)],
        "random": window,
        "says": [(([4, 1, 6, 5], 2), "11")],
        "claims": [(([1, 2, 3, 9], 2), "13", {2: "steps[0]"}), (([1, 2, 3], 2), "4", {2: "steps[i - 1]"}), (([1, 2, 3], 2), "3", {3: "min(best, total)"})],
    },
    "sliding-window-solve-2": {
        "call": "fresh_stretch",
        "brute": lambda stops: max(fresh(stops), key=len, default=[]),
        "tests": [(["A", "B", "B", "A"],), ([],), (["A", "A"],), (["A", "B", "C"],), (["A", "B", "A", "C"],), (["A", "B", "C", "B", "A", "D"],), (["A", "B", "C", "A", "D", "E"],)],
        "random": lambda r: (some(r, "ABCD", 9),),
        "says": [((["A", "B", "B", "A"],), "['B', 'B', 'A']")],
        "claims": [((["A", "A"],), "['A', 'A']"), ((["A", "B", "A"],), "['A', 'B', 'A']")],
    },
    "sliding-window-solve-3": {
        "call": "most_episodes",
        "brute": lambda minutes, limit: max((len(r) for r in runs(minutes) if sum(r) <= limit), default=0),
        "tests": [([30, 20, 25, 40], 60), ([], 60), ([70], 60), ([40], 60), ([10, 10, 50, 10], 60), ([20, 20, 20], 60), ([50, 20, 10, 10], 60), ([20, 50, 20, 20], 60), ([5, 60, 5, 5, 5], 60)],
        "random": lambda r: (some(r, range(1, 10)), r.randint(1, 25)),
        "says": [(([30, 20, 25, 40], 60), "2")],
        "claims": [(([40], 60), "0", {2: "best"}), (([20, 50, 20, 20], 60), "1", {3: "minutes[0]"}), (([40], 60), "0", {4: "end - start"})],
    },
}
