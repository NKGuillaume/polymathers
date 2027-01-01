from math import comb


def arrivals(graph, source):
    distances = {source: 0}
    for tick in range(1, len(graph)):
        for node in list(distances):
            for target in graph[node]:
                distances.setdefault(target, tick)
    return distances


def network(random):
    nodes = range(random.randint(1, 9))
    return ({node: [other for other in nodes if random.randrange(3) == 0] for node in nodes}, 0)


PROOF = {
    "problem-1-code": dict(
        call="repeat",
        claims=[], says=[(([7, 2, 5, 2, 7],), "2")],
        brute=lambda ids: next((x for index, x in enumerate(ids) if x in ids[:index]), None),
        tests=[(ids,) for ids in [[], [1], [1, 2], [4, 4], [3, 0, 3], [2, 1, 1, 2], [0, 0]]],
        random=lambda rng: ([rng.randrange(10) for _ in range(rng.randrange(20))],),
    ),
    "problem-2-code": dict(
        call="relay", brute=arrivals, random=network,
        claims=[], says=[(({0: [1], 1: []}, 0), "{0: 0, 1: 1}")],
        tests=[(graph, 0) for graph in [
            {0: []}, {0: [0]}, {0: [1], 1: []}, {0: [], 1: [0]},
            {0: [1], 1: [2], 2: [0]}, {0: [1, 2], 1: [3], 2: [3], 3: [0]},
        ]],
    ),
    "problem-3-code": dict(
        call="ways",
        claims=[], says=[((4,), "5")],
        brute=lambda n: sum(comb(n - pairs, pairs) for pairs in range(n // 2 + 1)),
        tests=[(n,) for n in range(12)],
        random=lambda rng: (rng.randrange(70),),
    ),
}
