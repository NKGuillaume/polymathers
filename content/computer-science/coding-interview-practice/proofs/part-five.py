import builtins


class Node:
    def __init__(self, value, next=None, prev=None):
        self.value, self.next, self.prev = value, next, prev

    def __repr__(self):
        seen, parts, node = [], [], self
        while isinstance(node, Node) and not any(node is s for s in seen):
            seen.append(node)
            parts.append(str(node.value))
            node = node.next
        return " -> ".join([*parts, f"back to {node.value}" if isinstance(node, Node) else repr(node)])


builtins.Node = Node


def chain(*values):
    head = None
    for value in reversed(values):
        head = Node(value, head)
    return head


def items(head):
    return [] if head is None else [head.value, *items(head.next)]


def some(rng, least=0, most=7):
    return chain(*(rng.randrange(6) for _ in range(rng.randint(least, most))))


def woven(a, b):
    a, b = items(a), items(b)
    short = min(len(a), len(b))
    return chain(*(value for pair in zip(a, b) for value in pair), *a[short:], *b[short:])


def turned(head, first, last):
    values = items(head)
    return chain(*values[: first - 1], *values[first - 1 : last][::-1], *values[last:])


def lifted(left, times):
    return turned(left, 2, times + 2)


def halves(rng):
    n = rng.randint(0, 4)
    return some(rng, n, n) if n else None, some(rng, *[n and n - rng.randint(0, 1)] * 2)


def some_section(rng):
    n = rng.randint(1, 7)
    first = rng.randint(1, n)
    return some(rng, n, n), first, rng.randint(first, n)


def some_lift(rng):
    n = rng.randint(0, 6)
    return chain(0, *(rng.randrange(6) for _ in range(n))), rng.randint(0, max(n - 1, 0))


PROOF = {
    "weaving-two-chains-do-2": {
        "call": "weave",
        "brute": woven,
        "tests": [(None, None), (chain(1), None), (chain(1), chain(2)), (chain(1, 2), chain(3)), (chain(1, 2), chain(4, 3)), (chain(1, 2, 3), chain(5, 4)), (chain(1, 2, 3), chain(6, 5, 4))],
        "random": halves,
        "says": [((chain(1, 2, 3), chain(5, 4)), "1 -> 5 -> 2 -> 4 -> 3 -> None")],
        "claims": [((chain(1, 2), chain(3)), "AttributeError", 5), ((chain(1, 2), chain(3)), "2 -> None", 6)],
    },
    "weaving-two-chains-solve-4": {
        "call": "weave",
        "brute": woven,
        "tests": [(None, None), (chain(1), None), (None, chain(7)), (chain(1), chain(7)), (chain(1, 2), chain(7)), (chain(1), chain(7, 8, 9)), (chain(1, 2, 3, 4), chain(7)), (chain(1, 2), chain(7, 8)), (chain(1, 2, 3), chain(7, 8, 9))],
        "random": lambda rng: (some(rng, 0, 5), some(rng, 0, 5)),
        "says": [((chain(1), chain(7, 8, 9)), "1 -> 7 -> None")],
        "claims": [((chain(1, 2), chain(7)), "1 -> 7 -> None"), ((chain(1), chain(7)), "1 -> 7 -> back to 1")],
    },
    "reversing-a-section-do-2": {
        "call": "turn",
        "brute": turned,
        "tests": [(None, 1, 1), (chain(1), 1, 1), (chain(1, 2), 1, 1), (chain(1, 2), 1, 2), (chain(1, 2), 2, 2), (chain(1, 2, 3), 1, 2), (chain(1, 2, 3), 2, 3), (chain(1, 2, 3, 4), 1, 4), (chain(1, 2, 3, 4, 5), 2, 4), (chain(1, 2, 3, 4, 5, 6), 3, 6)],
        "random": some_section,
        "says": [((chain(1, 2, 3, 4, 5), 2, 4), "1 -> 4 -> 3 -> 2 -> 5 -> None")],
        "claims": [((chain(1, 2), 1, 2), "1 -> None"), ((chain(1, 2, 3), 1, 2), "2 -> 1 -> None")],
    },
    "reversing-a-section-solve-4": {
        "call": "lift",
        "brute": lifted,
        "tests": [(chain(0), 0), (chain(0, 1), 0), (chain(0, 1, 2), 0), (chain(0, 1, 2), 1), (chain(0, 1, 2, 3), 1), (chain(0, 1, 2, 3), 2), (chain(0, 1, 2, 3, 4), 2), (chain(0, 1, 2, 3, 4), 3), (chain(0, 1, 2, 3, 4, 5), 3)],
        "random": some_lift,
        "says": [((chain(0, 1, 2, 3, 4), 2), "0 -> 3 -> 1 -> 4 -> None")],
        "claims": [((chain(0, 1, 2), 1), "0 -> 2 -> back to 0"), ((chain(0, 1, 2), 1), "0 -> 2 -> None")],
    },
}
