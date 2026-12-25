import builtins


class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

    def __repr__(self):
        seen, parts, node = [], [], self
        while isinstance(node, Node) and not any(node is s for s in seen):
            seen.append(node)
            parts.append(str(node.value))
            node = node.next
        return ' -> '.join([*parts, f'back to {node.value}' if isinstance(node, Node) else repr(node)])


builtins.Node = Node


def chain(*values, back=None):
    nodes = [Node(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if back is not None:
        nodes[-1].next = nodes[back]
    return nodes[0] if nodes else None


def items(head):
    out = []
    while head is not None:
        out.append(head.value)
        head = head.next
    return out


def some(rng, least=0, most=6, top=6):
    return chain(*(rng.randrange(top) for _ in range(rng.randint(least, most))))


def rising(rng, least=0, most=5, top=9):
    return chain(*sorted(rng.randrange(top) for _ in range(rng.randint(least, most))))


def looped(rng, least=1, most=7):
    n = rng.randint(least, most)
    return chain(*rng.sample(range(20), n), back=rng.choice([None, rng.randrange(n)]))


def ring_from(head):
    path = []
    while head is not None:
        if any(head is n for n in path):
            return path, next(i for i, n in enumerate(path) if n is head)
        path.append(head)
        head = head.next
    return path, None


assert repr(chain(1, 2, 3, back=1)) == '1 -> 2 -> 3 -> back to 2' and repr(chain(5)) == '5 -> None'

PROOF = {
    'reversing-links-do-3-rebuild': {
        'call': 'flip',
        'brute': lambda head: chain(*items(head)[::-1]),
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8),), '8 -> 5 -> 3 -> None',)],
        'claims': [
            ((chain(3, 5),), 'None', 4,),
            ((chain(3, 5),), '5 -> None', 2,),
            ((chain(3, 5),), 'never ends',),
        ],
    },
    'save-before-overwrite-do-3-rebuild': {
        'call': 'swap_first_two',
        'brute': lambda head: chain(*(lambda v: v[1::-1] + v[2:])(items(head))),
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8, 9),), '5 -> 3 -> 8 -> 9 -> None',)],
        'claims': [
            ((chain(3, 5, 8),), '5 -> 3 -> back to 5', 2,),
            ((chain(3, 5, 8),), '3 -> 8 -> None', 4,),
            ((chain(3, 5, 8),), '5 -> 3 -> back to 3',),
        ],
    },
    'recursive-reversal-do-3-rebuild': {
        'call': 'turn',
        'brute': lambda head: chain(*items(head)[::-1]),
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8),), '8 -> 5 -> 3 -> None',)],
        'claims': [
            ((chain(3, 5, 8),), '8 -> 3 -> None',),
            ((chain(3, 5),), 'RecursionError',),
            ((chain(3, 5),), '5 -> 3 -> back to 5',),
        ],
    },
    'reversing-links-solve-1-rebuild': {
        'call': 'play_backwards',
        'brute': lambda head: chain(*items(head)[::-1]),
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8),), '5 -> 3 -> None',)],
        'claims': [
            ((chain(3, 5),), 'None',),
            ((chain(3, 5),), '3 -> None',),
        ],
    },
    'reversing-links-solve-2-transfer': {
        'call': 'mirrored',
        'brute': lambda head: chain(*items(head)[::-1]),
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8),), '8 -> 5 -> 3 -> None',)],
        'claims': [
            ((chain(3, 5),), '5 -> 5 -> None',),
            ((chain(3, 5),), '3 -> None',),
            ((chain(3, 5),), 'None',),
        ],
    },
    'save-before-overwrite-solve-1-rebuild': {
        'call': 'pour',
        'brute': lambda source, target: chain(*items(source)[::-1], *items(target)),
        'tests': [(None, None,), (None, chain(1),), (chain(4), None,), (chain(4), chain(1),), (chain(3, 5), None,), (chain(3, 5, 8), None,), (chain(3, 5, 8), chain(1, 2),), (chain(2, 2, 6, 1), chain(7),)],
        'random': lambda rng: (some(rng, 0, 4), some(rng, 0, 4)),
        'says': [((chain(3, 5, 8), None,), '3 -> None',)],
        'claims': [
            ((chain(3, 5), None,), 'never ends',),
            ((chain(3, 5, 8), None,), 'AttributeError',),
        ],
    },
    'save-before-overwrite-solve-2-transfer': {
        'call': 'turn_first',
        'brute': lambda head, count: chain(*(lambda v: v[:count][::-1] + v[count:])(items(head))),
        'tests': [(None, 2,), (chain(4), 1,), (chain(4), 3,), (chain(3, 5), 1,), (chain(3, 5), 2,), (chain(3, 5, 8), 2,), (chain(3, 5, 8), 9,), (chain(1, 2, 3, 4, 5), 3,), (chain(1, 2, 3, 4, 5), 4,)],
        'random': lambda rng: (some(rng), rng.randint(1, 7)),
        'says': [((chain(3, 5, 8, 9), 3,), '8 -> 5 -> 3 -> 9 -> None',)],
        'claims': [
            ((chain(3, 5, 8), 2,), '5 -> back to 5',),
            ((chain(3, 5, 8), 2,), '5 -> 3 -> back to 5',),
            ((chain(3, 5, 8), 2,), '5 -> 3 -> None',),
        ],
    },
    'recursive-reversal-solve-1-rebuild': {
        'call': 'move_over',
        'brute': lambda rest, done: chain(*items(rest)[::-1], *items(done)),
        'tests': [(None, None,), (None, chain(2),), (chain(4), None,), (chain(3, 5), None,), (chain(3, 5, 8), None,), (chain(3, 5, 8), chain(1),), (chain(2, 2, 7, 1), None,)],
        'random': lambda rng: (some(rng, 0, 5), some(rng, 0, 3)),
        'says': [((chain(3, 5, 8), None,), '8 -> 5 -> 3 -> None',)],
        'claims': [
            ((chain(3, 5, 8), None,), '3 -> None', 3,),
            ((chain(3, 5, 8), None,), 'None', 3,),
            ((chain(3, 5, 8), None,), '3 -> None',),
        ],
    },
    'recursive-reversal-solve-2-transfer': {
        'call': 'from_the_back',
        'brute': lambda node: items(node)[::-1],
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8),), '[8, 5, 3]',)],
        'claims': [
            ((chain(3, 5),), 'TypeError',),
            ((chain(3, 5),), 'RecursionError',),
            ((chain(3, 5),), 'TypeError',),
        ],
    },
    'recursive-reversal-solve-3-rebuild': {
        'call': 'way_back',
        'brute': lambda head: chain(*items(head)[::-1]),
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(2, 2, 7),), (chain(1, 2, 3, 4),), (chain(6, 1, 6, 2, 9),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(3, 5, 8),), '8 -> None',)],
        'claims': [
            ((chain(3, 5),), '5 -> 3 -> back to 5',),
            ((chain(3, 5),), '5 -> None',),
        ],
    },
    'fast-and-slow-pointers-do-3-rebuild': {
        'call': 'comes_to_an_end',
        'brute': lambda head: ring_from(head)[1] is None,
        'tests': [(None,), (chain(6),), (chain(6, back=0),), (chain(6, 7),), (chain(6, 7, back=0),), (chain(6, 7, back=1),), (chain(1, 2, 3),), (chain(1, 2, 3, 4, 5, back=2),), (chain(1, 2, 3, 4, back=1),), (chain(1, 2, 3, 4, 5, 6),), (chain(1, 2, 3, 4, 5, 6, 7, back=5),), (chain(5, 5, 5),), (chain(2, 7, 7, 1),)],
        'random': lambda rng: (looped(rng),),
        'says': [((chain(3, 5, 8),), 'True',), ((chain(3, 5, 8, back=1),), 'False',)],
        'claims': [
            ((chain(6),), 'AttributeError', 1,),
            ((chain(5, 5, 5),), 'False', 3,),
            ((chain(3, 5, 8),), 'False',),
        ],
    },
    'cycle-meeting-argument-do-3-rebuild': {
        'call': 'rounds_to_meet',
        'brute': lambda length, slow, fast: (slow - fast) % length,
        'tests': [(1, 0, 0,), (2, 0, 1,), (2, 1, 0,), (6, 2, 0,), (6, 2, 5,), (6, 0, 1,), (5, 3, 3,), (8, 7, 1,), (9, 4, 8,)],
        'random': lambda rng: (lambda n: (n, rng.randrange(n), rng.randrange(n)))(rng.randint(1, 12)),
        'says': [((8, 5, 1,), '4',)],
        'claims': [
            ((6, 2, 0,), 'never ends',),
            ((6, 2, 0,), '0',),
            ((6, 2, 5,), 'never ends',),
        ],
    },
    'middle-of-a-list-do-3-rebuild': {
        'call': 'cut_here',
        'brute': lambda head: chain(*(lambda v: v[(len(v) - 1) // 2 :])(items(head))),
        'tests': [(chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(3, 5, 8, 9),), (chain(1, 2, 3, 4, 5),), (chain(1, 2, 3, 4, 5, 6),), (chain(2, 2, 2, 7),)],
        'random': lambda rng: (some(rng, 1, 7),),
        'says': [((chain(3, 5, 8, 9),), '5 -> 8 -> 9 -> None',), ((chain(3, 5, 8),), '5 -> 8 -> None',)],
        'claims': [
            ((chain(3, 5),), '5 -> None', {1: 'fast is not None', 2: 'fast.next is not None'},),
            ((chain(3, 5),), 'AttributeError',),
            ((chain(3, 5, 8),), '8 -> None',),
        ],
    },
    'fast-and-slow-pointers-solve-1-transfer': {
        'call': 'goes_on_for_ever',
        'brute': lambda notes: (lambda f: f(f, 0, len(notes) + 1))(lambda f, i, k: i != -1 and (k == 0 or f(f, notes[i], k - 1))),
        'tests': [([-1],), ([0],), ([1, -1],), ([1, 0],), ([1, 2, -1],), ([2, -1, 0],), ([1, 2, 1],), ([3, 2, -1, 1],), ([1, 2, 3, 4, 2],), ([1, 2, 3, 4, -1],), ([4, 0, 1, 2, 3],)],
        'random': lambda rng: (lambda n: ([rng.randrange(-1, n) for _ in range(n)],))(rng.randint(1, 7)),
        'says': [(([2, -1, 1],), 'False',), (([1, 2, 1],), 'True',)],
        'claims': [
            (([2, -1, 0],), 'never ends',),
            (([1, -1],), 'True',),
            (([1, 2, -1],), 'True',),
        ],
    },
    'fast-and-slow-pointers-solve-2-rebuild': {
        'call': 'meeting_round',
        'brute': lambda head: (lambda path, back: 0 if back is None else next(r for r in range(1, 99) if r >= back and r % (len(path) - back) == 0))(*ring_from(head)),
        'tests': [(None,), (chain(6),), (chain(6, back=0),), (chain(6, 7),), (chain(6, 7, back=0),), (chain(6, 7, back=1),), (chain(1, 2, 3),), (chain(1, 2, 3, 4, 5, back=2),), (chain(1, 2, 3, 4, back=1),), (chain(1, 2, 3, 4, 5, 6),), (chain(1, 2, 3, 4, 5, 6, 7, back=5),)],
        'random': lambda rng: (looped(rng),),
        'says': [((chain(6),), 'AttributeError',)],
        'claims': [
            ((chain(6, 7),), 'AttributeError',),
            ((chain(6, 7, 8),), 'AttributeError',),
        ],
    },
    'cycle-meeting-argument-solve-1-rebuild': {
        'call': 'loop_begins_at',
        'brute': lambda head: (lambda path, back: -1 if back is None else path[back].value)(*ring_from(head)),
        'tests': [(None,), (chain(6),), (chain(6, back=0),), (chain(6, 7),), (chain(6, 7, back=0),), (chain(6, 7, back=1),), (chain(1, 2, 3),), (chain(1, 2, 3, 4, 5, back=2),), (chain(1, 2, 3, 4, back=1),), (chain(1, 2, 3, 4, 5, 6),), (chain(1, 2, 3, 4, 5, 6, 7, back=5),)],
        'random': lambda rng: (looped(rng),),
        'says': [((chain(1, 2, 3, 4, 5, back=2),), '3',)],
        'claims': [
            ((chain(1, 2, 3, 4, 5, back=2),), '4', 3,),
            ((chain(1, 2, 3, 4, 5, back=2),), '4', 2,),
        ],
    },
    'cycle-meeting-argument-solve-2-transfer': {
        'call': 'ring_size',
        'brute': lambda node: len(ring_from(node)[0]),
        'tests': [(chain(4, back=0),), (chain(4, 6, back=0),), (chain(4, 6, 9, back=0),), (chain(4, 4, 4, back=0),), (chain(5, 5, 2, 5, back=0),), (chain(1, 2, 3, 4, 5, back=0),)],
        'random': lambda rng: (chain(*(rng.randrange(4) for _ in range(rng.randint(1, 7))), back=0),),
        'says': [((chain(4, 6, 9, back=0),), '3',)],
        'claims': [
            ((chain(4, 6, back=0),), 'never ends',),
            ((chain(4, 6, 9, back=0),), 'never ends',),
            ((chain(4, 6, back=0),), '1',),
        ],
    },
    'middle-of-a-list-solve-1-rebuild': {
        'call': 'split_line',
        'brute': lambda head: (lambda v: (chain(*v[: (len(v) + 1) // 2]), chain(*v[(len(v) + 1) // 2 :])))(items(head)),
        'tests': [(chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(3, 5, 8, 9),), (chain(1, 2, 3, 4, 5),), (chain(1, 2, 3, 4, 5, 6),), (chain(2, 2, 2, 7),)],
        'random': lambda rng: (some(rng, 1, 7),),
        'says': [((chain(3, 5, 8, 9, 7),), '(3 -> 5 -> 8 -> None, 9 -> 7 -> None)',)],
        'claims': [
            ((chain(3, 5, 8),), '(5 -> None, 8 -> None)', 4,),
            ((chain(3, 5),), '(3 -> 5 -> None, None)', 1,),
            ((chain(3, 5),), '(3 -> None, None)',),
        ],
    },
    'middle-of-a-list-solve-2-transfer': {
        'call': 'all_in_pairs',
        'brute': lambda head: len(items(head)) % 2 == 0,
        'tests': [(None,), (chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(3, 5, 8, 9),), (chain(1, 2, 3, 4, 5),), (chain(1, 2, 3, 4, 5, 6),), (chain(2, 2, 2, 7),)],
        'random': lambda rng: (some(rng, 0, 8),),
        'says': [((chain(3, 5, 8, 9),), 'True',), ((chain(3, 5, 8),), 'False',)],
        'claims': [
            ((chain(3, 5, 8),), 'AttributeError',),
            ((chain(3, 5),), 'False',),
            ((chain(3, 5, 8),), 'True',),
        ],
    },
    'middle-of-a-list-solve-3-rebuild': {
        'call': 'second_half',
        'brute': lambda head: chain(*(lambda v: v[len(v) // 2 :])(items(head))),
        'tests': [(chain(4),), (chain(3, 5),), (chain(3, 5, 8),), (chain(3, 5, 8, 9),), (chain(1, 2, 3, 4, 5),), (chain(1, 2, 3, 4, 5, 6),), (chain(2, 2, 2, 7),)],
        'random': lambda rng: (some(rng, 1, 7),),
        'says': [((chain(3, 5, 8, 9),), '5 -> 8 -> 9 -> None',)],
        'claims': [
            ((chain(4),), 'None',),
            ((chain(3, 5, 8),), '8 -> None',),
        ],
    },
    'dummy-head-node-do-3-rebuild': {
        'call': 'insert',
        'brute': lambda head, value: chain(*sorted(items(head) + [value])),
        'tests': [(None, 4,), (chain(4), 2,), (chain(4), 7,), (chain(4), 4,), (chain(3, 5, 8), 6,), (chain(3, 5, 8), 1,), (chain(3, 5, 8), 9,), (chain(3, 3, 5), 3,)],
        'random': lambda rng: (rising(rng), rng.randrange(9)),
        'says': [((chain(3, 5, 8), 6,), '3 -> 5 -> 6 -> 8 -> None',), ((chain(3, 5, 8), 1,), '1 -> 3 -> 5 -> 8 -> None',)],
        'claims': [
            ((chain(3, 5), 1,), '3 -> 5 -> None', 3,),
            ((chain(3, 5), 4,), '3 -> 5 -> None', 2,),
            ((chain(3, 5), 4,), '4 -> 3 -> 5 -> None',),
        ],
    },
    'fixed-gap-pointers-do-3-rebuild': {
        'call': 'value_from_end',
        'brute': lambda head, n: items(head)[-n],
        'tests': [(chain(4), 1,), (chain(3, 5), 1,), (chain(3, 5), 2,), (chain(3, 5, 8), 2,), (chain(3, 5, 8), 3,), (chain(3, 5, 8, 9, 7), 1,), (chain(3, 5, 8, 9, 7), 4,), (chain(2, 2, 6), 2,)],
        'random': lambda rng: (lambda k: (some(rng, k, 7), k))(rng.randint(1, 5)),
        'says': [((chain(3, 5, 8, 9), 2,), '8',)],
        'claims': [
            ((chain(3, 5, 8), 2,), '3',),
            ((chain(3, 5, 8), 2,), '3',),
            ((chain(3, 5, 8), 2,), 'AttributeError',),
        ],
    },
    'rewiring-past-a-node-do-3-rebuild': {
        'call': 'one_of_each',
        'brute': lambda head: chain(*sorted(set(items(head)))),
        'tests': [(None,), (chain(4),), (chain(2, 2),), (chain(2, 2, 2),), (chain(2, 5),), (chain(2, 2, 5, 5),), (chain(1, 3, 3, 3, 7),), (chain(1, 2, 3, 3),)],
        'random': lambda rng: (rising(rng, 0, 7, 5),),
        'says': [((chain(2, 2, 5, 5, 5),), '2 -> 5 -> None',)],
        'claims': [
            ((chain(2, 2, 2),), '2 -> 2 -> None', 3,),
            ((chain(2, 5),), '5 -> None', 4,),
        ],
    },
    'dummy-head-node-solve-1-rebuild': {
        'call': 'only_odd',
        'brute': lambda head: chain(*(v for v in items(head) if v % 2)),
        'tests': [(None,), (chain(2),), (chain(3),), (chain(2, 3),), (chain(3, 4),), (chain(3, 5),), (chain(2, 4, 6),), (chain(2, 2, 3, 4, 5),), (chain(1, 2, 3, 4),)],
        'random': lambda rng: (some(rng),),
        'says': [((chain(2, 3, 4, 5),), '2 -> 3 -> 5 -> None',)],
        'claims': [
            ((chain(3, 4),), '0 -> 3 -> None',),
            ((chain(3, 5),), '5 -> None',),
        ],
    },
    'dummy-head-node-solve-2-transfer': {
        'call': 'let_in',
        'brute': lambda head, friend, value: (lambda v: chain(*(v[: v.index(friend)] + [value] + v[v.index(friend) :] if friend in v else v)))(items(head)),
        'tests': [(None, 3, 9,), (chain(3), 3, 9,), (chain(4), 3, 9,), (chain(3, 5), 3, 9,), (chain(3, 5), 5, 9,), (chain(3, 5, 8), 8, 1,), (chain(3, 5, 8), 7, 1,), (chain(3, 5, 5, 8), 5, 2,)],
        'random': lambda rng: (some(rng), rng.randrange(6), rng.randrange(6)),
        'says': [((chain(3, 5, 8), 5, 9,), '3 -> 9 -> 5 -> 8 -> None',)],
        'claims': [
            ((chain(3, 5), 5, 9,), 'None',),
            ((chain(3, 5), 3, 9,), '3 -> 9 -> 5 -> None',),
            ((chain(3, 5), 3, 9,), '9 -> None',),
        ],
    },
    'fixed-gap-pointers-solve-1-rebuild': {
        'call': 'last_to_front',
        'brute': lambda head, k: chain(*(lambda v: v[-k:] + v[:-k])(items(head))),
        'tests': [(chain(3, 5), 1,), (chain(3, 5, 8), 1,), (chain(3, 5, 8), 2,), (chain(1, 2, 3, 4, 5), 2,), (chain(1, 2, 3, 4, 5), 4,), (chain(2, 2, 6, 1), 3,)],
        'random': lambda rng: (lambda k: (some(rng, k + 1, 7), k))(rng.randint(1, 4)),
        'says': [((chain(1, 2, 3, 4, 5), 2,), '4 -> 5 -> 1 -> 2 -> 3 -> None',)],
        'claims': [
            ((chain(3, 5, 8), 1,), 'None', 2,),
            ((chain(3, 5, 8), 1,), 'AttributeError', 1,),
        ],
    },
    'fixed-gap-pointers-solve-2-rebuild': {
        'call': 'last_part',
        'brute': lambda head, n: chain(*items(head)[-n:]),
        'tests': [(chain(4), 1,), (chain(3, 5), 1,), (chain(3, 5), 2,), (chain(7, 8, 9), 2,), (chain(7, 8, 9), 3,), (chain(1, 2, 3, 4, 5), 1,), (chain(1, 2, 3, 4, 5), 4,)],
        'random': lambda rng: (lambda k: (some(rng, k, 7), k))(rng.randint(1, 5)),
        'says': [((chain(6, 7, 8, 9), 2,), '7 -> 8 -> 9 -> None',)],
        'claims': [
            ((chain(7, 8, 9), 2,), 'AttributeError',),
            ((chain(7, 8, 9), 2,), '7 -> 8 -> 9 -> None',),
        ],
    },
    'rewiring-past-a-node-solve-1-rebuild': {
        'call': 'in_stock',
        'brute': lambda head: chain(*(v for v in items(head) if v)),
        'tests': [(None,), (chain(0),), (chain(4),), (chain(0, 0),), (chain(3, 0),), (chain(0, 0, 4),), (chain(4, 0, 0, 5, 0),), (chain(3, 5, 8),), (chain(0, 0, 0),)],
        'random': lambda rng: (some(rng, 0, 7, 3),),
        'says': [((chain(4, 0, 0, 5),), '4 -> 0 -> 5 -> None',)],
        'claims': [
            ((chain(3, 0),), 'never ends',),
            ((chain(3, 0),), 'None',),
        ],
    },
    'rewiring-past-a-node-solve-2-transfer': {
        'call': 'thin_out',
        'brute': lambda head: chain(*items(head)[::2]),
        'tests': [(None,), (chain(4),), (chain(1, 2),), (chain(1, 2, 3),), (chain(1, 2, 3, 4),), (chain(1, 2, 3, 4, 5),), (chain(1, 2, 3, 4, 5, 6),)],
        'random': lambda rng: (some(rng, 0, 7),),
        'says': [((chain(1, 2, 3, 4, 5),), '1 -> 3 -> 5 -> None',)],
        'claims': [
            ((chain(1, 2, 3, 4),), '1 -> 4 -> None',),
            ((chain(1, 2, 3, 4),), '1 -> 3 -> 4 -> None', {2: 'here.next.next'},),
            ((chain(1, 2, 3),), '3 -> None',),
        ],
    },
    'merging-sorted-lists-do-3-rebuild': {
        'call': 'merge_tables',
        'brute': lambda a, b: chain(*sorted(items(a) + items(b), reverse=True)),
        'tests': [(None, None,), (None, chain(3),), (chain(3), None,), (chain(9, 5), chain(7),), (chain(7), chain(9, 5),), (chain(8, 4, 1), chain(6, 5),), (chain(4, 4), chain(6, 4),)],
        'random': lambda rng: tuple(chain(*items(rising(rng))[::-1]) for _ in "ab"),
        'says': [((chain(9, 5), chain(8, 7),), '9 -> 8 -> 7 -> 5 -> None',)],
        'claims': [
            ((chain(9, 5), chain(7),), '7 -> 9 -> 5 -> None', 1,),
            ((chain(9, 5), chain(7),), '9 -> 5 -> None', 2,),
        ],
    },
    'tail-pointer-do-3-rebuild': {
        'call': 'raised',
        'brute': lambda head, amount: chain(*(v + amount for v in items(head))),
        'tests': [(None, 1,), (chain(4), 2,), (chain(1, 2), 1,), (chain(1, 2, 3), 1,), (chain(1, 2, 3, 4), 5,), (chain(3, 3, 8), 0,)],
        'random': lambda rng: (some(rng), rng.randrange(5)),
        'says': [((chain(3, 5, 8), 2,), '5 -> 7 -> 10 -> None',)],
        'claims': [
            ((chain(1, 2, 3), 1,), '2 -> 4 -> None', {2: 'dummy.next'},),
            ((chain(1, 2), 1,), '3 -> None',),
            ((chain(1, 2), 1,), '1 -> 1 -> None',),
        ],
    },
    'attaching-the-rest-do-3-rebuild': {
        'call': 'all_times',
        'brute': lambda a, b: chain(*sorted(items(a) + items(b))),
        'tests': [(None, None,), (None, chain(3),), (chain(3), None,), (chain(2), chain(3, 9),), (chain(2, 9), chain(3),), (chain(2, 5), chain(3, 4, 9),), (chain(1, 2, 3), chain(7, 8),), (chain(7, 8), chain(1, 2),), (chain(4, 4), chain(4, 6),)],
        'random': lambda rng: (rising(rng), rising(rng)),
        'says': [((chain(2, 5), chain(3, 4, 9),), '2 -> 3 -> 4 -> 5 -> 9 -> None',)],
        'claims': [
            ((chain(2), chain(3, 9),), 'AttributeError',),
            ((chain(2, 5), chain(3, 4),), '5 -> None',),
            ((chain(2), chain(3, 9),), '2 -> None',),
        ],
    },
    'merging-sorted-lists-solve-1-transfer': {
        'call': 'both_free',
        'brute': lambda a, b: [v for v in items(a) if v in items(b)],
        'tests': [(None, None,), (chain(3), None,), (None, chain(3),), (chain(3), chain(3, 5),), (chain(1, 5), chain(3, 5),), (chain(4, 5), chain(3, 5),), (chain(1, 2, 3), chain(4, 5),), (chain(1, 4, 6, 9), chain(2, 4, 9),), (chain(2, 4, 9), chain(1, 4, 6, 9),)],
        'random': lambda rng: tuple(chain(*sorted(rng.sample(range(9), rng.randint(0, 6)))) for _ in "ab"),
        'says': [((chain(3, 5, 8, 9), chain(4, 5, 9),), '[5, 9]',)],
        'claims': [
            ((chain(3), chain(3, 5),), 'AttributeError',),
            ((chain(1, 5), chain(3, 5),), '[3, 5]',),
            ((chain(4, 5), chain(3, 5),), '[4, 5]',),
        ],
    },
    'merging-sorted-lists-solve-2-rebuild': {
        'call': 'one_line',
        'brute': lambda a, b: chain(*sorted(items(a) + items(b))),
        'tests': [(None, None,), (None, chain(3),), (chain(3), None,), (chain(2), chain(3, 9),), (chain(2, 9), chain(3),), (chain(2, 5), chain(3, 4, 9),), (chain(1, 2, 3), chain(7, 8),), (chain(7, 8), chain(1, 2),), (chain(4, 4), chain(4, 6),)],
        'random': lambda rng: (rising(rng), rising(rng)),
        'says': [((chain(2, 5), chain(3, 9),), '2 -> 3 -> 5 -> None',)],
        'claims': [
            ((chain(2), chain(3, 9),), '2 -> 9 -> None',),
            ((chain(2), chain(3, 9),), 'AttributeError',),
        ],
    },
    'tail-pointer-solve-1-rebuild': {
        'call': 'light_first',
        'brute': lambda head, limit: chain(*[v for v in items(head) if v < limit], *[v for v in items(head) if v >= limit]),
        'tests': [(None, 3,), (chain(1), 3,), (chain(5), 3,), (chain(5, 1), 3,), (chain(1, 5), 3,), (chain(5, 1, 9, 2), 3,), (chain(4, 3, 1, 3, 2, 8), 3,), (chain(1, 2), 9,), (chain(7, 6), 2,)],
        'random': lambda rng: (some(rng, 0, 6, 8), rng.randrange(9)),
        'says': [((chain(5, 1, 9, 2), 4,), '1 -> 2 -> 5 -> 9 -> None',)],
        'claims': [
            ((chain(1, 9, 2), 4,), '1 -> 2 -> 9 -> back to 2', 4,),
            ((chain(5, 9, 1), 4,), '1 -> None', 2,),
        ],
    },
    'tail-pointer-solve-2-rebuild': {
        'call': 'above_zero',
        'brute': lambda head: chain(*(v for v in items(head) if v > 0)),
        'tests': [(None,), (chain(0),), (chain(4),), (chain(4, 0),), (chain(0, 4),), (chain(4, 0, 6, 0, 0),), (chain(-2, 3, -1, 5),), (chain(1, 2, 3),)],
        'random': lambda rng: (chain(*(rng.randrange(-2, 4) for _ in range(rng.randint(0, 6)))),),
        'says': [((chain(4, 0, 6, 0),), '4 -> 6 -> 0 -> None',)],
        'claims': [
            ((chain(4, 0),), 'None',),
            ((chain(4, 0),), '0 -> None',),
        ],
    },
    'tail-pointer-solve-3-transfer': {
        'call': 'add_all',
        'brute': lambda head, values: chain(*items(head), *values),
        'tests': [(chain(3), [],), (chain(3), [5],), (chain(3), [5, 7],), (chain(3, 4), [5],), (chain(3, 4, 6), [5, 7, 1],), (chain(2, 2), [2, 2],)],
        'random': lambda rng: (some(rng, 1, 5), [rng.randrange(9) for _ in range(rng.randint(0, 4))]),
        'says': [((chain(3, 4), [5, 7],), '3 -> 4 -> 5 -> 7 -> None',)],
        'claims': [
            ((chain(3), [5],), 'AttributeError',),
            ((chain(3), [5],), '3 -> 5 -> back to 3',),
            ((chain(3), [5, 7],), '3 -> 7 -> None',),
        ],
    },
    'attaching-the-rest-solve-1-rebuild': {
        'call': 'all_prices',
        'brute': lambda a, b: chain(*sorted(items(a) + items(b))),
        'tests': [(None, None,), (None, chain(3),), (chain(3), None,), (chain(2), chain(3, 9),), (chain(2, 9), chain(3),), (chain(2, 5), chain(3, 4, 9),), (chain(1, 2, 3), chain(7, 8),), (chain(7, 8), chain(1, 2),), (chain(4, 4), chain(4, 6),)],
        'random': lambda rng: (rising(rng), rising(rng)),
        'says': [((chain(2, 4), chain(3, 8, 9),), '2 -> 3 -> 4 -> None',)],
        'claims': [
            ((chain(2, 9), chain(3),), '2 -> 3 -> None',),
            ((chain(2), chain(3, 9),), '2 -> None',),
        ],
    },
    'attaching-the-rest-solve-2-transfer': {
        'call': 'let_group_in',
        'brute': lambda line, group: chain(*items(line)[:1], *items(group), *items(line)[1:]),
        'tests': [(chain(1), chain(5),), (chain(1, 2), chain(5),), (chain(1), chain(5, 6),), (chain(1, 2), chain(5, 6),), (chain(1, 2, 3), chain(5, 6, 7),), (chain(4, 4), chain(4),)],
        'random': lambda rng: (some(rng, 1, 5), some(rng, 1, 5)),
        'says': [((chain(1, 2, 3), chain(7, 8),), '1 -> 7 -> 8 -> 2 -> 3 -> None',)],
        'claims': [
            ((chain(1, 2), chain(5, 6),), '1 -> 5 -> 2 -> None', 2,),
            ((chain(1, 2), chain(5, 6),), '5 -> 6 -> 2 -> None', 4,),
            ((chain(1, 2), chain(5, 6),), '1 -> 5 -> 6 -> back to 5',),
        ],
    },
}
