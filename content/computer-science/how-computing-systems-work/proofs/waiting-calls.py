def count(box):
    return repr(box).count("[")


def some_boxes(rng, depth=3):
    return [some_boxes(rng, depth - 1) for _ in range(rng.randint(0, 3))] if depth else []


PROOF = {
    "recursion-or-loop-do-3": {
        "call": "count",
        "brute": count,
        "tests": [([[], []],), ([],), ([[]],), ([[[]]],), ([[], [[], []]],), ([[[[]]], []],)],
        "random": lambda rng: (some_boxes(rng),),
        "claims": [(([[], []],), "0"), (([[], []],), "RecursionError"), (([[], []],), "1")],
        "says": [(([[], []],), "3")],
    },
}
