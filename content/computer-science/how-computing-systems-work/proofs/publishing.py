def publish(live, pages):
    return live if "" in pages else list(pages)


PROOF = {
    "one-deciding-step-do-3": {
        "call": "publish",
        "brute": publish,
        "tests": [(["a"], ["b", "", "c"]), (["a"], ["b", "c"]), (["a"], [""]), (["a", "d"], ["b", "c", ""]), (["a"], ["", "b"]), (["a"], [])],
        "random": lambda rng: ([rng.choice("abc")], [rng.choice(["d", "e", "f", ""]) for _ in range(rng.randint(0, 5))]),
        "claims": [((["a"], ["b", "", "c"]), "['b']"), ((["a"], ["b", "", "c"]), "['b', '', 'c']")],
        "says": [((["a"], ["b", "", "c"]), "['a']")],
    },
}
