def may_ride(height, with_adult, closed):
    if closed:
        return False
    return True if with_adult else height >= 120


def needs_reminder(paid, days_late, blocked):
    if paid or blocked:
        return False
    return days_late > 14


def call(phones, name):
    return "calling " + phones[name] if name in phones else "not in the list"


def tag(prices, item):
    return f"price: {prices[item]}" if item in prices else "no price"


def yes_or_no(rng):
    return rng.random() < 0.5


def some_table(rng, values):
    return {name: rng.choice(values) for name in "abcd" if yes_or_no(rng)}


PROOF = {
    "logical-connectives-do-2": {
        "call": "may_ride",
        "brute": may_ride,
        "tests": [(130, False, False), (100, False, False), (100, True, False), (120, False, False), (130, True, True), (100, True, True), (130, False, True)],
        "random": lambda rng: (rng.randint(80, 200), yes_or_no(rng), yes_or_no(rng)),
        "claims": [((130, False, False), "False"), ((130, False, False), "False")],
        "says": [((130, False, False), "True")],
    },
    "logical-connectives-apply-2": {
        "call": "needs_reminder",
        "brute": needs_reminder,
        "tests": [(True, 20, False), (False, 20, False), (False, 14, False), (False, 20, True), (True, 3, False), (False, 3, False), (True, 20, True)],
        "random": lambda rng: (yes_or_no(rng), rng.randint(0, 40), yes_or_no(rng)),
        "claims": [((True, 3, False), "True"), ((False, 3, False), "True")],
        "says": [((True, 20, False), "True")],
    },
    "optional-results-do-2": {
        "call": "call",
        "brute": call,
        "tests": [({"Ana": "22"}, "Ana"), ({"Ana": "22"}, "Cleo"), ({}, "Ana"), ({"Ana": "22", "Ben": "35"}, "Ben"), ({"Ben": "0"}, "Ben"), ({"Ben": "0"}, "Ana")],
        "random": lambda rng: (some_table(rng, ["22", "35", "0"]), rng.choice("abcde")),
        "claims": [(({"Ana": "22"}, "Cleo"), "TypeError"), (({"Ana": "22"}, "Ana"), "'calling Ana'")],
        "says": [(({"Ana": "22"}, "Ana"), "'calling 22'")],
    },
    "optional-results-apply-1": {
        "call": "tag",
        "brute": tag,
        "tests": [({"bag": 0}, "bag"), ({"tea": 3}, "cake"), ({"tea": 3}, "tea"), ({}, "tea"), ({"bag": 0, "tea": 3}, "tea"), ({"bag": 0}, "tea")],
        "random": lambda rng: (some_table(rng, [0, 1, 3]), rng.choice("abcde")),
        "claims": [(({"tea": 3}, "cake"), "'price: None'"), (({"tea": 3}, "cake"), "'price: None'")],
        "says": [(({"bag": 0}, "bag"), "'no price'")],
    },
}
