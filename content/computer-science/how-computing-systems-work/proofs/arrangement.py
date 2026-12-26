def between(prices, low, high):
    return [price for price in prices if low <= price <= high]


PROOF = {
    "arrange-for-the-question-do-3": {
        "call": "between",
        "brute": between,
        "tests": [([3, 5, 8, 12], 5, 9), ([3, 5, 8, 12], 4, 9), ([], 1, 5), ([1, 2, 3], 1, 3), ([1, 2, 3], 5, 9), ([4, 4, 6], 4, 4), ([5, 6], 1, 2)],
        "random": lambda rng: (sorted(rng.randint(1, 20) for _ in range(rng.randint(0, 8))), rng.randint(1, 10), rng.randint(5, 20)),
        "claims": [(([3, 5, 8, 12], 5, 9), "[]"), (([3, 5, 8, 12], 5, 9), "[8]")],
        "says": [(([3, 5, 8, 12], 5, 9), "[5, 8]")],
    },
}
