def some_bookings(rng, fewest=0):
    return [sorted(rng.sample(range(10), 2)) for _ in range(rng.randint(fewest, 6))]

def merged_blocks(bookings):
    half_hours = {moment for start, end in bookings for moment in range(2 * start, 2 * end + 1)}
    starts = sorted(moment for moment in half_hours if moment - 1 not in half_hours)
    ends = sorted(moment for moment in half_hours if moment + 1 not in half_hours)
    return [[start // 2, end // 2] for start, end in zip(starts, ends)]

def busiest_moment(bookings):
    return max((sum(start <= hour < end for start, end in bookings) for hour in range(20)), default=0)

def windows_overlap(first, second):
    squares = lambda window: {(across, down) for across in range(*window[0]) for down in range(*window[1])}
    return bool(squares(first) & squares(second))

PROOF = {
    "interval-overlap-do-3-rebuild": {
        "call": "shared_hours",
        "brute": lambda first, second: len(set(range(*first)) & set(range(*second))),
        "tests": [
            ([9, 11], [10, 13]),
            ([8, 9], [11, 12]),
            ([1, 5], [2, 3]),
            ([2, 3], [1, 5]),
            ([1, 2], [2, 3]),
            ([4, 6], [1, 5]),
            ([1, 3], [1, 3]),
        ],
        "random": lambda rng: (sorted(rng.sample(range(10), 2)), sorted(rng.sample(range(10), 2))),
        "says": [
            (([9, 11], [10, 13]), '1'),
            (([8, 9], [11, 12]), '0'),
        ],
        "claims": [
            (([8, 9], [11, 12]), '-2'),
            (([9, 11], [10, 13]), '4', {1: 'min', 2: 'max'}),
            (([8, 9], [11, 12]), '2'),
        ],
    },
    "interval-overlap-solve-1-rebuild": {
        "call": "fits_in",
        "brute": lambda bookings, start, end: not any(set(range(start, end)) & set(range(*booking)) for booking in bookings),
        "tests": [
            ([[10, 11]], 9, 12),
            ([], 1, 2),
            ([[1, 3]], 3, 4),
            ([[3, 4]], 1, 3),
            ([[1, 3]], 2, 5),
            ([[2, 5]], 1, 3),
            ([[1, 2], [5, 6]], 2, 5),
            ([[1, 9]], 3, 4),
        ],
        "random": lambda rng: (some_bookings(rng), *sorted(rng.sample(range(10), 2))),
        "says": [
            (([[10, 11]], 9, 12), 'True'),
        ],
        "claims": [
            (([[1, 3]], 2, 5), 'True'),
            (([[1, 3]], 3, 4), 'False'),
        ],
    },
    "interval-overlap-solve-2-transfer": {
        "call": "windows_overlap",
        "brute": windows_overlap,
        "tests": [
            ([[0, 4], [0, 3]], [[3, 8], [2, 5]]),
            ([[0, 4], [0, 3]], [[3, 8], [3, 5]]),
            ([[0, 1], [0, 1]], [[0, 1], [0, 1]]),
            ([[0, 9], [0, 9]], [[3, 4], [3, 4]]),
            ([[3, 4], [3, 4]], [[0, 9], [0, 9]]),
            ([[0, 2], [0, 2]], [[2, 4], [0, 2]]),
            ([[2, 4], [0, 2]], [[0, 2], [0, 2]]),
            ([[0, 2], [0, 2]], [[5, 6], [5, 6]]),
        ],
        "random": lambda rng: tuple([sorted(rng.sample(range(7), 2)) for _ in range(2)] for _ in range(2)),
        "says": [
            (([[0, 4], [0, 3]], [[3, 8], [2, 5]]), 'True'),
            (([[0, 4], [0, 3]], [[3, 8], [3, 5]]), 'False'),
        ],
        "claims": [
            (([[0, 2], [0, 2]], [[2, 4], [0, 2]]), 'True'),
            (([[0, 4], [0, 3]], [[3, 8], [3, 5]]), 'True'),
        ],
    },
    "merging-intervals-do-3-rebuild": {
        "call": "merge",
        "brute": merged_blocks,
        "tests": [
            ([[9, 12], [16, 17], [11, 14], [10, 11]],),
            ([],),
            ([[1, 2]],),
            ([[1, 4], [2, 3]],),
            ([[1, 2], [2, 3]],),
            ([[5, 6], [1, 2]],),
            ([[3, 4], [1, 3]],),
            ([[1, 2], [4, 5], [7, 8]],),
        ],
        "random": lambda rng: (some_bookings(rng),),
        "says": [
            (([[9, 12], [16, 17], [11, 14], [10, 11]],), '[[9, 14], [16, 17]]'),
        ],
        "claims": [
            (([[1, 4], [2, 3]],), '[[1, 3]]', 3),
            (([[5, 6], [1, 2]],), '[[5, 6]]', 1),
        ],
    },
    "merging-intervals-solve-1-rebuild": {
        "call": "pauses",
        "brute": lambda bookings: (lambda blocks: [[left[1], right[0]] for left, right in zip(blocks, blocks[1:])])(merged_blocks(bookings)),
        "tests": [
            ([[1, 8], [2, 3], [9, 10]],),
            ([[1, 2]],),
            ([[1, 2], [2, 3]],),
            ([[4, 5], [1, 2]],),
            ([[1, 3], [5, 6], [8, 9]],),
            ([[1, 9], [2, 3], [4, 5]],),
            ([[1, 4], [2, 6], [7, 8]],),
        ],
        "random": lambda rng: (some_bookings(rng, 1),),
        "says": [
            (([[1, 8], [2, 3], [9, 10]],), '[[3, 9]]'),
        ],
        "claims": [
            (([[1, 3], [5, 6], [8, 9]],), '[[1, 5], [1, 8]]'),
            (([[1, 8], [2, 3], [9, 10]],), '[[3, 9]]'),
        ],
    },
    "merging-intervals-solve-2-transfer": {
        "call": "painted_metres",
        "brute": lambda strips: len({metre for strip in strips for metre in range(*strip)}),
        "tests": [
            ([[2, 5], [4, 7], [9, 10]],),
            ([],),
            ([[0, 3]],),
            ([[1, 9], [2, 3]],),
            ([[4, 5], [1, 2]],),
            ([[1, 2], [2, 3]],),
            ([[3, 6], [1, 4]],),
        ],
        "random": lambda rng: (some_bookings(rng),),
        "says": [
            (([[2, 5], [4, 7], [9, 10]],), '6'),
        ],
        "claims": [
            (([[4, 5], [1, 2]],), '1'),
            (([[2, 5], [4, 7], [9, 10]],), '7'),
            (([[0, 3], [1, 2]],), '4'),
        ],
    },
    "interval-events-do-3-rebuild": {
        "call": "most_at_once",
        "brute": busiest_moment,
        "tests": [
            ([[9, 12], [10, 11], [11, 13]],),
            ([],),
            ([[1, 2]],),
            ([[1, 2], [2, 3]],),
            ([[1, 5], [2, 4], [3, 6]],),
            ([[5, 6], [1, 2]],),
            ([[1, 2], [3, 4], [1, 4]],),
        ],
        "random": lambda rng: (some_bookings(rng),),
        "says": [
            (([[9, 12], [10, 11], [11, 13]],), '2'),
        ],
        "claims": [
            (([[1, 2]],), '2'),
            (([[1, 5], [2, 4], [3, 6]],), '1'),
            (([[1, 2]],), '0'),
        ],
    },
    "interval-events-solve-1-rebuild": {
        "call": "rooms_needed",
        "brute": busiest_moment,
        "tests": [
            ([[9, 12], [10, 11], [11, 13]],),
            ([],),
            ([[1, 2]],),
            ([[1, 2], [2, 3]],),
            ([[1, 5], [2, 4], [3, 6]],),
            ([[5, 6], [1, 2]],),
            ([[1, 2], [1, 2], [1, 2]],),
        ],
        "random": lambda rng: (some_bookings(rng),),
        "says": [
            (([[9, 12], [10, 11], [11, 13]],), '2'),
        ],
        "claims": [
            (([[1, 2], [2, 3]],), '2', 3),
            (([[5, 6], [1, 2]],), '2', 4),
        ],
    },
    "interval-events-solve-2-transfer": {
        "call": "all_can_sit",
        "brute": lambda rides, seats: all(sum(people for people, on, off in rides if on <= stop < off) <= seats for stop in range(10)),
        "tests": [
            ([[3, 1, 5], [2, 3, 7]], 4),
            ([[3, 1, 5], [2, 5, 7]], 4),
            ([], 1),
            ([[2, 1, 2]], 2),
            ([[2, 1, 2]], 1),
            ([[1, 1, 9], [1, 2, 8], [1, 3, 7]], 2),
            ([[2, 4, 5], [2, 1, 2]], 2),
        ],
        "random": lambda rng: ([[rng.randint(1, 4), *ride] for ride in some_bookings(rng)], rng.randint(1, 7)),
        "says": [
            (([[3, 1, 5], [2, 3, 7]], 4), 'False'),
            (([[3, 1, 5], [2, 5, 7]], 4), 'True'),
        ],
        "claims": [
            (([[2, 1, 2]], 2), 'False'),
            (([[3, 1, 5], [2, 3, 7]], 4), 'True'),
            (([[2, 1, 2]], 2), 'False'),
        ],
    },
}
