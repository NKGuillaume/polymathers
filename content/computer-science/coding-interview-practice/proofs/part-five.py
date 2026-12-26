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


class Line:
    def __init__(self, names, watch_nodes=False):
        self.front, self.end, self.watch_nodes = Node(None), Node(None), watch_nodes
        self.nodes = {name: Node(name) for name in names}
        row = [self.front, *self.nodes.values(), self.end]
        for left, right in zip(row, row[1:]):
            left.next, right.prev = right, left

    def walk(self, node, link):
        names, node = [], getattr(node, link)
        while node is not None and node.value is not None and len(names) < 3 + len(self.nodes):
            names.append(node.value)
            node = getattr(node, link)
        repeated = next((i for i, name in enumerate(names) if name in names[:i]), None)
        return names if repeated is None or self.watch_nodes else [*names[: repeated + 1], "..."]

    def __repr__(self):
        there, back = self.walk(self.front, "next"), self.walk(self.end, "prev")
        shown = " <-> ".join(there) or "empty"
        if there != back[::-1]:
            shown = f"forwards {', '.join(there)}, backwards {', '.join(back)}"
        if self.watch_nodes and (set(self.nodes) != set(there) or any(self.nodes[n].value != n for n in self.nodes)):
            shown += f", dictionary: {', '.join(sorted(self.nodes)) or 'empty'}"
        return shown


def names_in(line):
    return line.walk(line.front, "next")


def remove(line, name):
    node = line.nodes.pop(name)
    node.prev.next, node.next.prev = node.next, node.prev


def add_first(line, name):
    node = line.nodes[name] = Node(name, line.front.next, line.front)
    node.next.prev = line.front.next = node


builtins.remove, builtins.add_first = remove, add_first


def opened(line, name, room):
    return Line([name, *(n for n in names_in(line) if n != name)][:room], True)


def some_line(rng, watch_nodes=False, least=0, most=6):
    return Line(rng.sample("ABCDEFG", rng.randint(least, most)), watch_nodes)


def some_opening(rng):
    room = rng.randint(1, 5)
    return some_line(rng, True, 0, room), rng.choice("ABCDEFG"), room


assert repr(Line("ABC")) == "A <-> B <-> C" and repr(Line("")) == "empty"


class Tree(dict):
    def __init__(self, *words):
        super().__init__()
        for word in words:
            node = self
            for letter in word:
                node = node.setdefault(letter, {})
            node["end"] = True

    def __repr__(self):
        return f"tree({', '.join(repr(word) for word in below(self))})"


def below(node, word=""):
    deeper = (below(node[key], word + key) for key in sorted(node) if key != "end")
    return [word] * ("end" in node) + [found for words in deeper for found in words]


builtins.collect = below


def some_word(rng, least=1):
    return "".join(rng.choice("abc") for _ in range(rng.randint(least, 4)))


def some_words(rng):
    return Tree(*(some_word(rng) for _ in range(rng.randint(0, 6))))


def longest_start(root, text):
    return max((word for word in below(root) if text.startswith(word)), key=len, default="")


assert repr(Tree("to", "ten")) == "tree('ten', 'to')" and repr(Tree()) == "tree()"


def robot_moves(row, place, key):
    closed = "#" if key else "#D"
    return [(p, key or row[p] == "K") for p in (place - 1, place + 1) if row[p] not in closed]


builtins.moves = robot_moves


def robot_reaches(row, place, key, seen):
    walls = "#" if key else "#D"
    left = max(i for i in range(place + 1) if row[i] in walls and i != place) + 1
    right = min(i for i in range(place, len(row)) if row[i] in walls and i != place)
    part = row[left:right]
    return "G" in part or not key and "K" in part and robot_reaches(row, place, True, seen)


def some_corridor(rng):
    row = [rng.choice("...KDG") for _ in range(rng.randint(1, 7))]
    place = rng.randrange(len(row))
    row[place] = "."
    return f"#{''.join(row)}#", place + 1, rng.random() < 0.2, set()


def wall_moves(row, place, left):
    neighbours = [(p, left - (row[p] == "#")) for p in (place - 1, place + 1) if p in range(len(row))]
    return [state for state in neighbours if state[1] >= 0]


def to_nearest(n, shops):
    return [min(abs(house - shop) for shop in shops) for house in range(n)]


def some_street(rng):
    n = rng.randint(1, 9)
    return n, rng.sample(range(n), rng.randint(1, min(n, 3)))


def days_until_all(friends, first):
    def distance(person, seen=()):
        return 0 if person in first else 1 + min((distance(f, (*seen, person)) for f in friends[person] if f not in seen), default=99)

    return max(map(distance, friends))


def group(*pairs, people=""):
    friends = {person: [] for person in people}
    for a, b in pairs:
        friends.setdefault(a, []).append(b)
        friends.setdefault(b, []).append(a)
    return friends


def some_group(rng):
    people = "ABCDEF"[: rng.randint(1, 6)]
    pairs = {(people[rng.randrange(i)], people[i]) for i in range(1, len(people))}
    pairs |= {tuple(sorted(rng.sample(people, 2))) for _ in range(rng.randint(0, 2)) if len(people) > 1}
    return group(*sorted(pairs), people=people), rng.sample(people, rng.randint(1, len(people)))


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
    "two-way-links-do-3": {
        "call": "take_out",
        "brute": lambda line, name: Line([n for n in names_in(line) if n != name]),
        "tests": [(Line(""), "A"), (Line("A"), "A"), (Line("AB"), "A"), (Line("AB"), "B"), (Line("ABC"), "B"), (Line("ABC"), "D"), (Line("ABCD"), "A"), (Line("ABCD"), "C"), (Line("ABCDE"), "E")],
        "random": lambda rng: (some_line(rng), rng.choice("ABCDEFG")),
        "says": [((Line("ABC"), "B"), "forwards A, C, backwards C, B, A")],
        "claims": [((Line("ABC"), "B"), "forwards A, C, backwards C"), ((Line("ABC"), "B"), "forwards A, C, backwards C, B, C, ...")],
    },
    "two-way-links-solve-4": {
        "call": "drop_last",
        "brute": lambda line: Line(names_in(line)[:-1]),
        "tests": [(Line(before),) for before in ("", "A", "AB", "ABC", "ABCD", "BA", "ABCDE")],
        "random": lambda rng: (some_line(rng),),
        "says": [((Line("ABC"),), "A <-> B")],
        "claims": [((Line("AB"),), "forwards A, B, backwards A"), ((Line("AB"),), "forwards A, backwards B, A")],
    },
    "map-into-a-list-do-3": {
        "call": "push_out",
        "brute": lambda line: Line(names_in(line)[:-1], True),
        "tests": [(Line(before, True),) for before in ("", "A", "AB", "ABC", "ABCD", "BA", "ABCDE")],
        "random": lambda rng: (some_line(rng, True),),
        "says": [((Line("ABC", True),), "A <-> B, dictionary: A, C")],
        "claims": [((Line("AB", True),), "A, dictionary: B"), ((Line("AB", True),), "A, dictionary: empty")],
    },
    "map-into-a-list-solve-4": {
        "call": "open_file",
        "brute": opened,
        "tests": [(Line("", True), "A", 1), (Line("", True), "A", 3), (Line("A", True), "A", 1), (Line("A", True), "B", 1), (Line("A", True), "B", 2), (Line("AB", True), "A", 2), (Line("AB", True), "B", 2), (Line("AB", True), "C", 2), (Line("AB", True), "C", 3), (Line("ABC", True), "D", 3), (Line("ABC", True), "B", 3), (Line("ABC", True), "C", 4), (Line("ABCD", True), "E", 4)],
        "random": some_opening,
        "says": [((Line("ABC", True), "D", 3), "D <-> A <-> B")],
        "claims": [((Line("AB", True), "C", 2), "C <-> B"), ((Line("A", True), "B", 2), "B"), ((Line("AB", True), "A", 2), "A <-> A")],
    },
    "prefix-tree-do-2": {
        "call": "add",
        "brute": lambda root, word: Tree(*below(root), word),
        "tests": [(Tree(), "a"), (Tree("to"), "ten"), (Tree("to"), "in"), (Tree("to"), "to"), (Tree("tower"), "to"), (Tree("to"), "tower"), (Tree("tea", "ten"), "two")],
        "random": lambda rng: (some_words(rng), some_word(rng)),
        "says": [((Tree("to"), "ten"), "tree('ten', 'to')")],
        "claims": [((Tree("to"), "in"), "tree('', 'to')", 5), ((Tree("to"), "tea"), "tree('tea')", 3)],
    },
    "prefix-tree-do-3": {
        "call": "has",
        "brute": lambda root, word: word in below(root),
        "tests": [(Tree(), "a"), (Tree("tower"), "to"), (Tree("tower"), "tower"), (Tree("to", "tower"), "to"), (Tree("in"), "in"), (Tree("in"), "inn"), (Tree("in"), "on")],
        "random": lambda rng: (some_words(rng), some_word(rng)),
        "says": [((Tree("tower"), "to"), "True")],
        "claims": [((Tree("to", "tower"), "to"), "False"), ((Tree("in"), "in"), "False")],
    },
    "prefix-tree-solve-4": {
        "call": "longest",
        "brute": longest_start,
        "tests": [(Tree(), "in"), (Tree("in"), ""), (Tree("in", "inn", "to"), "inner"), (Tree("in"), "inner"), (Tree("in"), "in"), (Tree("inner"), "in"), (Tree("a", "abc"), "abd"), (Tree("to"), "ton"), (Tree("b"), "ab"), (Tree("aa"), "aaa")],
        "random": lambda rng: (some_words(rng), some_word(rng, 0)),
        "says": [((Tree("in", "inn", "to"), "inner"), "'inn'")],
        "claims": [((Tree("in"), "inner"), "'i'"), ((Tree("in"), "inner"), "''")],
    },
    "prefix-completion-do-2": {
        "call": "collect",
        "brute": below,
        "tests": [(Tree(), ""), (Tree("a"), ""), (Tree("to"), ""), (Tree("tea", "ten"), ""), (Tree("to", "tower"), ""), (Tree("b", "a", "ab"), ""), (Tree("n", "a"), "te")],
        "random": lambda rng: (some_words(rng), some_word(rng, 0)),
        "says": [((Tree("tea", "ten"), ""), "['tea', 'ten']")],
        "claims": [((Tree("to"), ""), "['o']", 4), ((Tree("to"), ""), "['', 't', 'to']", 1)],
    },
    "prefix-completion-solve-4": {
        "call": "offers",
        "brute": lambda root, start: [word for word in below(root) if word.startswith(start)],
        "tests": [(Tree(), "s"), (Tree("sit", "so"), "s"), (Tree("so"), "s"), (Tree("tea"), "te"), (Tree("tea", "ten", "to"), "te"), (Tree("so"), "so"), (Tree("so"), "x"), (Tree("so"), "sox")],
        "random": lambda rng: (some_words(rng), some_word(rng)),
        "says": [((Tree("sit", "so"), "s"), "['it', 'o']")],
        "claims": [((Tree("so"), "s"), "['sso']"), ((Tree("tea"), "te"), "['ea']")],
    },
    "state-as-node-do-3": {
        "call": "reaches",
        "brute": robot_reaches,
        "tests": [("#K.DG#", 2, False, set()), ("#..G#", 1, False, set()), ("#.DG#", 1, False, set()), ("#.DG#", 1, True, set()), ("#.DKG#", 1, False, set()), ("#.G#", 1, False, set()), ("#.#", 1, False, set()), ("#K..D.G#", 3, False, set()), ("#GD.K#", 3, False, set())],
        "random": some_corridor,
        "says": [(("#K.DG#", 2, False, set()), "False")],
        "claims": [(("#..G#", 1, False, set()), "False"), (("#..G#", 1, False, set()), "False")],
    },
    "state-as-node-solve-4": {
        "call": "moves",
        "brute": wall_moves,
        "tests": [(".#.", 0, 1), (".#.", 0, 0), ("..#", 0, 1), ("..#", 1, 1), ("#.#", 1, 2), (".", 0, 1), ("...", 1, 0), (".#.#.", 2, 1)],
        "random": lambda rng: (lambda row: (row, rng.randrange(len(row)), rng.randint(0, 3)))("".join(rng.choice("..#") for _ in range(rng.randint(1, 7)))),
        "says": [((".#.", 0, 1), "[(1, 0)]")],
        "claims": [((".#.", 0, 1), "[]"), (("..#", 0, 1), "[(1, 0)]"), ((".#.", 0, 1), "[(1, 1)]")],
    },
    "many-starts-search-do-2": {
        "call": "nearest",
        "brute": to_nearest,
        "tests": [(5, [0, 3]), (1, [0]), (2, [1]), (8, [1, 6]), (7, [4, 0]), (4, [0, 1, 2, 3]), (6, [5, 2])],
        "random": some_street,
        "says": [((5, [0, 3]), "[0, 1, 2, 3, 4]")],
        "claims": [((5, [0, 3]), "KeyError"), ((5, [0, 3]), "KeyError")],
    },
    "many-starts-search-solve-4": {
        "call": "days",
        "brute": days_until_all,
        "tests": [(group(("Ana", "Ben"), ("Ben", "Cem")), ["Ana"]), (group(("Ana", "Ben")), ["Ana"]), (group(("Ana", "Ben")), ["Ana", "Ben"]), (group(people=["Ana"]), ["Ana"]), (group("AB", "BC", "CD"), ["A", "D"]), (group("AB", "BC", "CD", "DE"), ["B"]), (group("AB", "AC", "AD"), ["B"])],
        "random": some_group,
        "says": [((group(("Ana", "Ben"), ("Ben", "Cem")), ["Ana"]), "2")],
        "claims": [((group(("Ana", "Ben")), ["Ana"]), "never ends", 4), ((group(("Ana", "Ben")), ["Ana"]), "2", 2)],
    },
}
