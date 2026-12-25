import builtins
import re


class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

    def __repr__(self):
        return str(self.value) if self.left is None and self.right is None else f'{self.value}({self.left!r}, {self.right!r})'


builtins.TreeNode = TreeNode


def tree(text):
    parts = re.findall(r'[^(),\s]+|[(),]', text)

    def read():
        word = parts.pop(0)
        if word == 'None':
            return None
        node = TreeNode({'True': True, 'False': False}.get(word, int(word) if word.lstrip('-').isdigit() else word))
        if parts and parts[0] == '(':
            parts.pop(0)
            node.left = read()
            parts.pop(0)
            node.right = read()
            parts.pop(0)
        return node

    return read()


def grow(rng, most=8, pick=lambda rng: rng.randrange(1, 10), least=0):
    def build(n):
        if n == 0:
            return None
        k = rng.randrange(n)
        return TreeNode(pick(rng), build(k), build(n - 1 - k))

    return build(rng.randint(least, most))


def paths(node, way=''):
    return [] if node is None else [(way, node), *paths(node.left, way + 'L'), *paths(node.right, way + 'R')]


def values(node):
    return [n.value for _, n in paths(node)]


def floors(node):
    table = {}
    for way, n in sorted(paths(node), key=lambda p: (len(p[0]), p[0])):
        table.setdefault(len(way), []).append(n.value)
    return [table[k] for k in sorted(table)]


def sorted_tree(rng, most=7, least=0, top=30, faults=0.0):
    root = None
    for v in rng.sample(range(1, top), rng.randint(least, most)):
        new = TreeNode(v)
        if root is None:
            root = new
            continue
        node = root
        while True:
            side = 'left' if v < node.value else 'right'
            if getattr(node, side) is None:
                setattr(node, side, new)
                break
            node = getattr(node, side)
    if root is not None and rng.random() < faults:
        rng.choice(paths(root))[1].value = rng.randrange(1, top)
    return root


def well_filed(node):
    return all(all(v < n.value for v in values(n.left)) and all(v > n.value for v in values(n.right)) for _, n in paths(node))


assert repr(tree('8(4(2, None), 9)')) == '8(4(2, None), 9)' and floors(tree('8(4(2, None), 9)')) == [[8], [4, 9], [2]]

PROOF = {
    'tree-depth-first-search-do-3-rebuild': {
        'call': 'count_nodes',
        'brute': lambda node: len(values(node)),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('7(1(None, 3), 7(7, 2))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '5',)],
        'claims': [
            ((tree('8(4, 9)'),), '2', 3,),
            ((tree('5'),), '3', 1,),
        ],
    },
    'empty-tree-base-case-do-2-rebuild': {
        'call': 'holds',
        'brute': lambda node, wanted: wanted in values(node),
        'tests': [(None, 3,), (None, 9,), (tree('5'), 3,), (tree('5'), 9,), (tree('5(3, None)'), 3,), (tree('5(3, None)'), 9,), (tree('5(None, 3)'), 3,), (tree('5(None, 3)'), 9,), (tree('8(4, 9)'), 3,), (tree('8(4, 9)'), 9,), (tree('8(4(2, 6), 9)'), 3,), (tree('8(4(2, 6), 9)'), 9,), (tree('1(None, 2(None, 3(None, 4)))'), 3,), (tree('1(None, 2(None, 3(None, 4)))'), 9,), (tree('1(2(3(4, None), None), None)'), 3,), (tree('1(2(3(4, None), None), None)'), 9,), (tree('7(1(None, 3), 7(7, 2))'), 3,), (tree('7(1(None, 3), 7(7, 2))'), 9,), (tree('8(4(2, 6), 9)'), 6,)],
        'random': lambda rng: (grow(rng), rng.randrange(1, 10)),
        'says': [((tree('8(4(2, 6), 9)'), 6,), 'True',), ((tree('8(4(2, 6), 9)'), 7,), 'False',)],
        'claims': [
            ((tree('8(4, 9)'), 4,), 'False',),
            ((tree('5'), 3,), 'None',),
        ],
    },
    'empty-tree-base-case-do-3-rebuild': {
        'call': 'total',
        'brute': lambda node: sum(values(node)),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('7(1(None, 3), 7(7, 2))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('4(None, 9)'),), 'AttributeError',)],
        'claims': [
            ((tree('5'),), 'AttributeError',),
            ((tree('5(None, 3)'),), '0',),
        ],
    },
    'traversal-orders-do-3-rebuild': {
        'call': 'parents_first',
        'brute': lambda node, out: values(node),
        'tests': [(None, [],), (tree('5'), [],), (tree('5(3, None)'), [],), (tree('5(None, 3)'), [],), (tree('8(4, 9)'), [],), (tree('8(4(2, 6), 9)'), [],), (tree('1(None, 2(None, 3(None, 4)))'), [],), (tree('1(2(3(4, None), None), None)'), [],), (tree('7(1(None, 3), 7(7, 2))'), [],), (tree('8(4(2, 6), 9(1, 3))'), [],)],
        'random': lambda rng: (grow(rng), []),
        'says': [((tree('8(4(2, 6), 9)'), [],), '[8, 4, 2, 6, 9]',)],
        'claims': [
            ((tree('8(4, 9)'), [],), '[8]', 1,),
            ((tree('5'), [],), 'AttributeError', 1,),
            ((tree('8(4, 9)'), [],), '[4, 8, 9]',),
        ],
    },
    'tree-depth-first-search-solve-1-transfer': {
        'call': 'dear_crates',
        'brute': lambda node, limit: sum(v > limit for v in values(node)),
        'tests': [(None, 2,), (None, 5,), (None, 7,), (tree('5'), 2,), (tree('5'), 5,), (tree('5'), 7,), (tree('5(3, None)'), 2,), (tree('5(3, None)'), 5,), (tree('5(3, None)'), 7,), (tree('5(None, 3)'), 2,), (tree('5(None, 3)'), 5,), (tree('5(None, 3)'), 7,), (tree('8(4, 9)'), 2,), (tree('8(4, 9)'), 5,), (tree('8(4, 9)'), 7,), (tree('8(4(2, 6), 9)'), 2,), (tree('8(4(2, 6), 9)'), 5,), (tree('8(4(2, 6), 9)'), 7,), (tree('1(None, 2(None, 3(None, 4)))'), 2,), (tree('1(None, 2(None, 3(None, 4)))'), 5,), (tree('1(None, 2(None, 3(None, 4)))'), 7,), (tree('1(2(3(4, None), None), None)'), 2,), (tree('1(2(3(4, None), None), None)'), 5,), (tree('1(2(3(4, None), None), None)'), 7,), (tree('7(1(None, 3), 7(7, 2))'), 2,), (tree('7(1(None, 3), 7(7, 2))'), 5,), (tree('7(1(None, 3), 7(7, 2))'), 7,), (tree('5'), 6,), (tree('8(4, 9)'), 9,)],
        'random': lambda rng: (grow(rng), rng.randrange(10)),
        'says': [((tree('8(4(2, 6), 9)'), 5,), '3',)],
        'claims': [
            ((tree('5'), 6,), '2',),
            ((tree('8(4, 9)'), 7,), '1',),
            ((tree('8(4, 9)'), 7,), '1',),
        ],
    },
    'tree-depth-first-search-solve-2-rebuild': {
        'call': 'levels',
        'brute': lambda node: len(floors(node)),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('7(1(None, 3), 7(7, 2))'),), (tree('1(2, 3(4, 5(None, 6)))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('4(None, 9(None, 7))'),), '1',)],
        'claims': [
            ((tree('5(None, 3)'),), '1',),
            ((tree('5(None, 3)'),), '1',),
        ],
    },
    'empty-tree-base-case-solve-1-rebuild': {
        'call': 'shortest_way',
        'brute': lambda node: min((len(w) + 1 for w, n in paths(node) if n.left is None and n.right is None), default=0),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('7(1(None, 3), 7(7, 2))'),), (tree('1(2(3, 4), 5(None, 6(7, 8)))'),), (tree('5(3, 4(1, None))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('5(None, 3(2, 4))'),), '3',)],
        'claims': [
            ((tree('8(4, 9)'),), '3', 3,),
            ((tree('5(None, 3)'),), '1', 2,),
        ],
    },
    'empty-tree-base-case-solve-2-transfer': {
        'call': 'most_calls',
        'brute': lambda node: max(values(node), default=0),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('7(1(None, 3), 7(7, 2))'),), (tree('1(4, 9)'),)],
        'random': lambda rng: (grow(rng, pick=lambda r: r.randrange(10)),),
        'says': [((tree('3(7(2, 6), 4)'),), '7',)],
        'claims': [
            ((tree('5'),), '0',),
            ((tree('1(4, 9)'),), '13',),
            ((tree('8(4, 9)'),), '17',),
        ],
    },
    'traversal-orders-solve-1-rebuild': {
        'call': 'work_plan',
        'brute': lambda node: [n.value for w, n in sorted(paths(node), key=lambda p: p[0] + "S")],
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('7(1(None, 3), 7(7, 2))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '[2, 4, 6, 8, 9]',)],
        'claims': [
            ((tree('8(4, 9)'),), '[8, 4, 9]',),
            ((tree('8(4, 9)'),), '[9, 4, 8]',),
        ],
    },
    'traversal-orders-solve-2-transfer': {
        'call': 'work_out',
        'brute': lambda node: eval((lambda f: f(f, node))(lambda f, n: str(n.value) if n.left is None else "(" + f(f, n.left) + str(n.value) + f(f, n.right) + ")")),
        'tests': [(tree('7'),), (tree('0'),), (tree('-(9, 4)'),), (tree('*(3, 5)'),), (tree('*(-(9, 4), 2)'),), (tree('-(9, -(4, 1))'),), (tree('-(-(9, 4), 1)'),), (tree('-(*(2, 3), *(4, 5))'),)],
        'random': lambda rng: ((lambda f: f(f, 3))(lambda f, k: TreeNode(rng.randrange(10)) if k == 0 or rng.random() < 0.3 else TreeNode(rng.choice("-*"), f(f, k - 1), f(f, k - 1))),),
        'says': [((tree('-(*(2, 5), 3)'),), '7',)],
        'claims': [
            ((tree('7'),), 'AttributeError',),
            ((tree('*(3, 5)'),), '9',),
            ((tree('-(9, 4)'),), '-5',),
        ],
    },
    'bottom-up-recursion-do-3-rebuild': {
        'call': 'tidy',
        'brute': lambda node: (lambda f: f(f, node))(lambda f, n: None if not any(values(n)) else TreeNode(n.value, f(f, n.left), f(f, n.right))),
        'tests': [(None,), (tree('0'),), (tree('5'),), (tree('0(0, None)'),), (tree('0(0, 0)'),), (tree('4(0(0, 0), 7)'),), (tree('4(0(3, 0), 0)'),), (tree('0(0(None, 0), 2)'),), (tree('8(4, 9)'),)],
        'random': lambda rng: (grow(rng, pick=lambda r: r.choice([0, 0, 0, 1, 2])),),
        'says': [((tree('4(0(0, 0), 7)'),), '4(None, 7)',), ((tree('4(0(3, 0), 7)'),), '4(0(3, None), 7)',)],
        'claims': [
            ((tree('5(0, 3)'),), '5(0, 3)', 1,),
            ((tree('0(3, 0)'),), 'None', 2,),
            ((tree('7(0(0, None), None)'),), '7(0, None)',),
        ],
    },
    'combined-return-values-do-2-rebuild': {
        'call': 'level_report',
        'brute': lambda node: (len(floors(node)), all(abs(len(floors(n.left)) - len(floors(n.right))) <= 1 for _, n in paths(node))),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),), (tree('9(1(2(3, None), None), 4(5, None))'),), (tree('5(None, 3(None, 4))'),), (tree('9(4(5, None), 1(None, 2(3, None)))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '(3, True)',), ((tree('5(3(4, None), None)'),), '(3, False)',)],
        'claims': [
            ((tree('5'),), '(1, False)',),
            ((tree('5(None, 3(None, 4))'),), '(3, True)',),
            ((tree('9(1(2(3, None), None), 4(5, None))'),), '(4, True)',),
        ],
    },
    'combined-return-values-do-3-rebuild': {
        'call': 'hang',
        'brute': lambda node: (sum(values(node)), all(sum(values(n.left)) == sum(values(n.right)) for _, n in paths(node))),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),), (tree('7(2(4, None), 6)'),), (tree('7(4(1, 1), 6)'),), (tree('7(6, 2(4, None))'),), (tree('2(3(1, 1), 5)'),)],
        'random': lambda rng: (grow(rng, pick=lambda r: r.randrange(1, 4)),),
        'says': [((tree('7(2(4, None), 6)'),), '(19, True)',)],
        'claims': [
            ((tree('5(3, None)'),), '(8, True)',),
            ((tree('5(3, None)'),), '(8, True)',),
        ],
    },
    'repeated-subtree-work-do-3-rebuild': {
        'call': 'star_report',
        'brute': lambda node: (sum(values(node)), sum(n.value >= sum(values(n)) - n.value for _, n in paths(node))),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),), (tree('9(4, 5)'),), (tree('8(9, 4)'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('9(3(2, 4), 1)'),), '(19, 3)',)],
        'claims': [
            ((tree('9(4, 5)'),), '(0, 3)', 4,),
            ((tree('1(4, 5)'),), '(10, 0)', 3,),
        ],
    },
    'bottom-up-recursion-solve-1-transfer': {
        'call': 'best_walk',
        'brute': lambda node: max((sum(n.value for w, n in paths(node) if way.startswith(w)) for way, _ in paths(node)), default=0),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('2(3(1, 4), 6)'),), '9',)],
        'claims': [
            ((tree('5'),), '6',),
            ((tree('8(4, 9)'),), '12',),
            ((tree('8(4, 9)'),), '21',),
        ],
    },
    'bottom-up-recursion-solve-2-rebuild': {
        'call': 'shop_sales',
        'brute': lambda node: sum(n.value for _, n in paths(node) if n.left is None and n.right is None),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('1(2(5, 3), 4)'),), '15',)],
        'claims': [
            ((tree('8(4, 9)'),), '9',),
            ((tree('8(4, 9)'),), '8',),
        ],
    },
    'combined-return-values-solve-1-rebuild': {
        'call': 'longest_way',
        'brute': lambda node: (len(floors(node)), max((len(a) + len(b) + 1 - 2 * next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), min(len(a), len(b))) for a, _ in paths(node) for b, _ in paths(node)), default=0)),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),), (tree('1(2(3(4, None), 5(None, 6)), None)'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('1(2(3(4, None), 5(None, 6)), None)'),), '(4, 5)',)],
        'claims': [
            ((tree('8(4, 9)'),), '(2, 2)', 2,),
            ((tree('1(2(3(4, None), 5(None, 6)), None)'),), '(4, 4)', 3,),
        ],
    },
    'combined-return-values-solve-2-transfer': {
        'call': 'staff',
        'brute': lambda node: (len(values(node)), sum(len(values(n)) > 3 for _, n in paths(node))),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),), (tree('1(2(3, 4), None)'),), (tree('1(2(3(4, 5), 6), 7(8, 9))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '(5, 1)',)],
        'claims': [
            ((tree('5'),), '(3, 0)',),
            ((tree('8(4(2, 6), 9)'),), '(1, 0)',),
            ((tree('1(2(3, 4), None)'),), '(4, 0)',),
        ],
    },
    'repeated-subtree-work-solve-1-rebuild': {
        'call': 'differences',
        'brute': lambda node: (sum(values(node)), sum(abs(sum(values(n.left)) - sum(values(n.right))) for _, n in paths(node))),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(3(4, None), None), None)'),), (tree('1(2(3(4, None), None), 5(None, 6))'),), (tree('9(3(2, 1), 3(1, 1))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '(29, 3)',)],
        'claims': [
            ((tree('8(4, 9)'),), '(0, 0)',),
            ((tree('8(4, 9)'),), '(21, 0)',),
        ],
    },
    'repeated-subtree-work-solve-2-transfer': {
        'call': 'over_limit',
        'brute': lambda node, limit: (sum(values(node)), sum(sum(values(n)) > limit for _, n in paths(node))),
        'tests': [(None, 3,), (None, 10,), (tree('5'), 3,), (tree('5'), 10,), (tree('5(3, None)'), 3,), (tree('5(3, None)'), 10,), (tree('5(None, 3)'), 3,), (tree('5(None, 3)'), 10,), (tree('8(4, 9)'), 3,), (tree('8(4, 9)'), 10,), (tree('8(4(2, 6), 9)'), 3,), (tree('8(4(2, 6), 9)'), 10,), (tree('1(None, 2(None, 3(None, 4)))'), 3,), (tree('1(None, 2(None, 3(None, 4)))'), 10,), (tree('1(2(3(4, None), None), None)'), 3,), (tree('1(2(3(4, None), None), None)'), 10,), (tree('1(2(3(4, None), None), 5(None, 6))'), 3,), (tree('1(2(3(4, None), None), 5(None, 6))'), 10,), (tree('9(3(2, 1), 3(1, 1))'), 3,), (tree('9(3(2, 1), 3(1, 1))'), 10,), (tree('1(20, 30)'), 10,), (tree('6(4, None)'), 10,)],
        'random': lambda rng: (grow(rng), rng.randrange(25)),
        'says': [((tree('5(3(2, 4), 6)'), 8,), '(20, 2)',)],
        'claims': [
            ((tree('8(4, 9)'), 10,), '(0, 0)',),
            ((tree('1(20, 30)'), 10,), '(51, 1)',),
            ((tree('8(4, 9)'), 10,), '(21, 0)',),
        ],
    },
    'breadth-first-search-do-3-rebuild': {
        'call': 'top_down',
        'brute': lambda root: sum(floors(root), []),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('8(4, 9(6, None))'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(4, None), 3(5, 6))'),), (tree('1(2(4(7, None), 5), 3(None, 6))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '[8, 4, 9, 2, 6]',)],
        'claims': [
            ((tree('8(4, 9)'),), '[8, 9, 4]', 2,),
            ((tree('5'),), 'AttributeError', 4,),
        ],
    },
    'level-size-snapshot-do-2-rebuild': {
        'call': 'level_sums',
        'brute': lambda root: [sum(f) for f in floors(root)],
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('8(4, 9(6, None))'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(4, None), 3(5, 6))'),), (tree('1(2(4(7, None), 5), 3(None, 6))'),), (tree('8(4(2, 6), 9(1, None))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '[8, 13, 8]',)],
        'claims': [
            ((tree('5'),), '[0, 5]',),
            ((tree('8(4, 9)'),), 'RuntimeError',),
            ((tree('8(4(2, 6), 9(1, None))'),), '[8, 10, 4, 8]',),
        ],
    },
    'level-size-snapshot-do-3-rebuild': {
        'call': 'last_of_each',
        'brute': lambda root: [f[-1] for f in floors(root)],
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('8(4, 9(6, None))'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(4, None), 3(5, 6))'),), (tree('1(2(4(7, None), 5), 3(None, 6))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '[8, 4, 2]',)],
        'claims': [
            ((tree('5'),), 'IndexError',),
            ((tree('8(4, 9)'),), '[8, 8]',),
        ],
    },
    'breadth-first-search-solve-1-transfer': {
        'call': 'news_steps',
        'brute': lambda friends, start, goal: next((k for k, s in enumerate(__import__("itertools").accumulate(range(len(friends)), lambda s, _: s | {f for p in s for f in friends[p]}, initial={start})) if goal in s), -1),
        'tests': [({0: []}, 0, 0,), ({0: [1], 1: []}, 0, 1,), ({0: [], 1: []}, 0, 1,), ({0: [1], 1: [0, 2], 2: []}, 0, 2,), ({0: [1, 2], 1: [3], 2: [4], 3: [], 4: [3]}, 0, 3,), ({0: [2, 1], 1: [3], 2: [4], 3: [], 4: [3]}, 0, 3,), ({'Ana': ['Ben', 'Cy'], 'Ben': ['Dee'], 'Cy': ['Dee'], 'Dee': ['Eli'], 'Eli': []}, 'Ana', 'Eli',), ({'Ana': ['Ben', 'Cy'], 'Ben': ['Dee'], 'Cy': ['Dee'], 'Dee': ['Eli'], 'Eli': []}, 'Eli', 'Ana',)],
        'random': lambda rng: (lambda n: ({i: rng.sample(range(n), rng.randint(0, min(2, n))) for i in range(n)}, 0, rng.randrange(n)))(rng.randint(1, 6)),
        'says': [(({'Ana': ['Ben', 'Cy'], 'Ben': ['Dee'], 'Cy': ['Dee'], 'Dee': ['Eli'], 'Eli': []}, 'Ana', 'Eli',), '3',)],
        'claims': [
            (({0: [1, 2], 1: [3], 2: [4], 3: [], 4: [3]}, 0, 3,), '3',),
            (({0: [1], 1: []}, 0, 1,), '-1',),
            (({0: [1], 1: []}, 0, 1,), '0',),
        ],
    },
    'breadth-first-search-solve-2-rebuild': {
        'call': 'nearest_above',
        'brute': lambda root, limit: next((v for f in floors(root) for v in f if v > limit), -1),
        'tests': [(None, 3,), (None, 7,), (tree('5'), 3,), (tree('5'), 7,), (tree('5(3, None)'), 3,), (tree('5(3, None)'), 7,), (tree('5(None, 3)'), 3,), (tree('5(None, 3)'), 7,), (tree('8(4, 9)'), 3,), (tree('8(4, 9)'), 7,), (tree('8(4(2, 6), 9)'), 3,), (tree('8(4(2, 6), 9)'), 7,), (tree('8(4, 9(6, None))'), 3,), (tree('8(4, 9(6, None))'), 7,), (tree('1(None, 2(None, 3(None, 4)))'), 3,), (tree('1(None, 2(None, 3(None, 4)))'), 7,), (tree('1(2(4, None), 3(5, 6))'), 3,), (tree('1(2(4, None), 3(5, 6))'), 7,), (tree('1(2(4(7, None), 5), 3(None, 6))'), 3,), (tree('1(2(4(7, None), 5), 3(None, 6))'), 7,), (tree('1(8, 2(None, 9))'), 5,), (tree('5(9, None)'), 7,), (tree('5'), 7,)],
        'random': lambda rng: (grow(rng), rng.randrange(1, 9)),
        'says': [((tree('1(8, 2(None, 9))'), 5,), '9',)],
        'claims': [
            ((tree('5'), 7,), 'never ends',),
            ((tree('5(9, None)'), 7,), 'never ends',),
        ],
    },
    'level-size-snapshot-solve-1-rebuild': {
        'call': 'bottom_first',
        'brute': lambda root: floors(root)[::-1],
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('8(4, 9(6, None))'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(4, None), 3(5, 6))'),), (tree('1(2(4(7, None), 5), 3(None, 6))'),)],
        'random': lambda rng: (grow(rng),),
        'says': [((tree('8(4(2, 6), 9)'),), '[[2, 6], [4, 9], [8]]',)],
        'claims': [
            ((tree('5(3, None)'),), 'IndexError', 2,),
            ((tree('5'),), 'AttributeError', 3,),
        ],
    },
    'level-size-snapshot-solve-2-transfer': {
        'call': 'last_day',
        'brute': lambda friends, start: next(k for k, (a, b) in enumerate(__import__("itertools").pairwise(__import__("itertools").accumulate(range(len(friends) + 1), lambda s, _: s | {f for p in s for f in friends[p]}, initial={start}))) if a == b),
        'tests': [({0: []}, 0,), ({0: [0]}, 0,), ({0: [1], 1: []}, 0,), ({0: [1], 1: [2], 2: []}, 0,), ({0: [1, 2], 1: [], 2: []}, 0,), ({0: [1, 2], 1: [3], 2: [3], 3: [0]}, 0,), ({0: [], 1: [0]}, 0,), ({'Ana': ['Ben'], 'Ben': ['Cy'], 'Cy': ['Ana', 'Dee'], 'Dee': []}, 'Ana',), ({'Ana': ['Ben'], 'Ben': ['Cy'], 'Cy': ['Ana', 'Dee'], 'Dee': []}, 'Dee',)],
        'random': lambda rng: (lambda n: ({i: rng.sample(range(n), rng.randint(0, min(2, n))) for i in range(n)}, 0))(rng.randint(1, 6)),
        'says': [(({'Ana': ['Ben'], 'Ben': ['Cy'], 'Cy': ['Ana', 'Dee'], 'Dee': []}, 'Ana',), '3',)],
        'claims': [
            (({0: [1], 1: [2], 2: []}, 0,), '1',),
            (({0: [1, 2], 1: [], 2: []}, 0,), 'IndexError',),
            (({0: [1], 1: [2], 2: []}, 0,), '1',),
        ],
    },
    'depth-or-breadth-solve-1-rebuild': {
        'call': 'place_below',
        'brute': lambda root: min((len(w), w, n.value) for w, n in paths(root) if n.left is None or n.right is None)[2],
        'tests': [(tree('5'),), (tree('5(3, None)'),), (tree('5(None, 3)'),), (tree('8(4, 9)'),), (tree('8(4(2, 6), 9)'),), (tree('8(4, 9(6, None))'),), (tree('1(None, 2(None, 3(None, 4)))'),), (tree('1(2(4, None), 3(5, 6))'),), (tree('1(2(4(7, None), 5), 3(None, 6))'),), (tree('1(2(4, 5), 3)'),), (tree('1(2(4(8, 9), 5), 3(6, 7))'),)],
        'random': lambda rng: (grow(rng, least=1),),
        'says': [((tree('8(4(2, 6), 9)'),), '9',)],
        'claims': [
            ((tree('1(2, 3(4, 5))'),), '5', 2,),
            ((tree('5(3, None)'),), '3', 3,),
        ],
    },
    'depth-or-breadth-solve-2-transfer': {
        'call': 'fewest_moves',
        'brute': lambda start, goal: next((k for k, s in enumerate(__import__("itertools").accumulate(range(goal), lambda s, _: {m for n in s for m in (n + 3, n * 2) if m <= goal}, initial={start})) if goal in s), -1),
        'tests': [(1, 1,), (2, 5,), (1, 7,), (1, 3,), (3, 12,), (5, 4,), (2, 16,), (1, 20,), (4, 11,), (1, 14,)],
        'random': lambda rng: (rng.randint(1, 6), rng.randint(1, 24)),
        'says': [((2, 13,), '3',), ((3, 5,), '-1',)],
        'claims': [
            ((1, 8,), '3',),
            ((2, 5,), '-1',),
            ((2, 5,), '0',),
        ],
    },
    'search-tree-bounds-do-3-rebuild': {
        'call': 'limits',
        'brute': lambda node, way: (lambda p: (max([p[way[:i]] for i in range(len(way)) if way[i] == "R"], default=0), min([p[way[:i]] for i in range(len(way)) if way[i] == "L"], default=100)))({w: n.value for w, n in paths(node)}),
        'tests': [(tree('5'), '',), (tree('5(3, 8)'), 'L',), (tree('5(3, 8)'), 'R',), (tree('5(3, 8)'), 'LR',), (tree('20(10(5, 15), 30)'), 'LL',), (tree('20(10(5, 15), 30)'), 'LRL',), (tree('20(10(5, 15), 30)'), 'LRR',), (tree('20(10, 30(25, 40))'), 'RLR',)],
        'random': lambda rng: (lambda a: (a, (lambda p: p[0] + rng.choice(["", "L", "R"]))(rng.choice(paths(a)))))(sorted_tree(rng, least=1)),
        'says': [((tree('50(30(20, 40), 70)'), 'LR',), '(30, 50)',)],
        'claims': [
            ((tree('5(3, 8)'), 'L',), '(5, 100)', {1: 'low', 3: 'high'},),
            ((tree('20(10(5, 15), 30)'), 'LL',), '(0, 30)',),
        ],
    },
    'passing-bounds-down-do-3-rebuild': {
        'call': 'keeps_rule',
        'brute': lambda node, low, high: all(all(v < n.value for v in values(n.left)) and all(v >= n.value for v in values(n.right)) for _, n in paths(node)),
        'tests': [(None, 0, 100,), (tree('5'), 0, 100,), (tree('5(3, None)'), 0, 100,), (tree('5(None, 8)'), 0, 100,), (tree('5(3, 8)'), 0, 100,), (tree('20(10(5, 15), 30)'), 0, 100,), (tree('20(10, 30(25, 40))'), 0, 100,), (tree('9(7(5(3, None), None), None)'), 0, 100,), (tree('3(None, 5(None, 7))'), 0, 100,), (tree('20(10(None, 15(12, 17)), None)'), 0, 100,), (tree('5(5, None)'), 0, 100,), (tree('5(None, 5)'), 0, 100,), (tree('5(8, 3)'), 0, 100,), (tree('20(10(5, 25), 30)'), 0, 100,), (tree('20(10, 30(15, 40))'), 0, 100,), (tree('20(10(5, 20), 30)'), 0, 100,), (tree('20(None, 30(20, None))'), 0, 100,), (tree('5(None, 3)'), 0, 100,), (tree('5(8, None)'), 0, 100,)],
        'random': lambda rng: (sorted_tree(rng, top=12, faults=0.7), 0, 100),
        'says': [((tree('5(3, 5)'), 0, 100,), 'True',), ((tree('5(5, 8)'), 0, 100,), 'False',)],
        'claims': [
            ((tree('5(None, 5)'), 0, 100,), 'False', 3,),
            ((tree('5(8, None)'), 0, 100,), 'True', 2,),
        ],
    },
    'in-order-check-do-3-rebuild': {
        'call': 'tidy_archive',
        'brute': lambda root: well_filed(root),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 8)'),), (tree('5(3, 8)'),), (tree('20(10(5, 15), 30)'),), (tree('20(10, 30(25, 40))'),), (tree('9(7(5(3, None), None), None)'),), (tree('3(None, 5(None, 7))'),), (tree('20(10(None, 15(12, 17)), None)'),), (tree('5(5, None)'),), (tree('5(None, 5)'),), (tree('5(8, 3)'),), (tree('20(10(5, 25), 30)'),), (tree('20(10, 30(15, 40))'),), (tree('20(10(5, 20), 30)'),), (tree('20(None, 30(20, None))'),), (tree('5(None, 3)'),), (tree('5(8, None)'),)],
        'random': lambda rng: (sorted_tree(rng, faults=0.5),),
        'says': [((tree('20(10(5, 15), 30)'),), 'True',), ((tree('20(10(5, 25), 30)'),), 'False',)],
        'claims': [
            ((tree('5(None, 5)'),), 'True',),
            ((tree('5(3, 8)'),), 'False',),
        ],
    },
    'search-tree-bounds-solve-1-transfer': {
        'call': 'next_bus',
        'brute': lambda node, now: min((v for v in values(node) if v >= now), default=-1),
        'tests': [(None, 5,), (tree('20'), 20,), (tree('30'), 20,), (tree('20'), 21,), (tree('20(10, 30)'), 5,), (tree('20(10, 30)'), 15,), (tree('20(10, 30)'), 25,), (tree('20(10(5, 15), 30)'), 12,), (tree('20(10(5, 15), 30)'), 16,), (tree('20(10(5, 15), 30)'), 31,)],
        'random': lambda rng: (sorted_tree(rng), rng.randrange(32)),
        'says': [((tree('50(30(20, 40), 70)'), 35,), '40',), ((tree('50(30(20, 40), 70)'), 75,), '-1',)],
        'claims': [
            ((tree('20'), 20,), '-1',),
            ((tree('30'), 20,), '20',),
            ((tree('20(10, 30)'), 5,), '30',),
        ],
    },
    'search-tree-bounds-solve-2-rebuild': {
        'call': 'hang_below',
        'brute': lambda node, number: (lambda b, a: next(n.value for _, n in paths(node) if n.value == b and n.right is None or n.value == a and n.left is None))(max((v for v in values(node) if v < number), default=None), min((v for v in values(node) if v > number), default=None)),
        'tests': [(tree('5'), 3,), (tree('5'), 7,), (tree('5(3, 8)'), 9,), (tree('5(3, 8)'), 2,), (tree('5(3, 8)'), 4,), (tree('5(3, 8)'), 6,), (tree('20(10(5, 15), 30)'), 17,), (tree('20(10(5, 15), 30)'), 12,), (tree('20(10, 30(25, 40))'), 22,)],
        'random': lambda rng: (lambda a: (a, rng.choice([v for v in range(32) if v not in values(a)])))(sorted_tree(rng, least=1)),
        'says': [((tree('50(30(20, 40), 70)'), 45,), '70',)],
        'claims': [
            ((tree('5(3, 8)'), 9,), '3',),
            ((tree('5(3, 8)'), 2,), '8',),
        ],
    },
    'passing-bounds-down-solve-1-transfer': {
        'call': 'sum_between',
        'brute': lambda node, low, high: sum(v for v in values(node) if low <= v <= high),
        'tests': [(None, 1, 9,), (tree('5'), 5, 5,), (tree('5(3, 8)'), 6, 9,), (tree('5(3, 8)'), 4, 8,), (tree('5(3, 8)'), 2, 4,), (tree('5(3, 8)'), 1, 9,), (tree('20(10(5, 15), 30)'), 6, 19,), (tree('20(10(5, 15), 30)'), 31, 40,), (tree('20(10, 30(25, 40))'), 22, 30,), (tree('20(10(5, 15), 30)'), 1, 4,)],
        'random': lambda rng: (sorted_tree(rng), *sorted((rng.randrange(32), rng.randrange(32)))),
        'says': [((tree('50(30(20, 40), 70)'), 25, 50,), '120',)],
        'claims': [
            ((tree('5(3, 8)'), 6, 9,), '0',),
            ((tree('5(3, 8)'), 4, 8,), '5',),
            ((tree('5(3, 8)'), 2, 4,), '5',),
        ],
    },
    'passing-bounds-down-solve-2-rebuild': {
        'call': 'check',
        'brute': lambda node, low, high: well_filed(node),
        'tests': [(None, 0, 100,), (tree('5'), 0, 100,), (tree('5(3, None)'), 0, 100,), (tree('5(None, 8)'), 0, 100,), (tree('5(3, 8)'), 0, 100,), (tree('20(10(5, 15), 30)'), 0, 100,), (tree('20(10, 30(25, 40))'), 0, 100,), (tree('9(7(5(3, None), None), None)'), 0, 100,), (tree('3(None, 5(None, 7))'), 0, 100,), (tree('20(10(None, 15(12, 17)), None)'), 0, 100,), (tree('5(5, None)'), 0, 100,), (tree('5(None, 5)'), 0, 100,), (tree('5(8, 3)'), 0, 100,), (tree('20(10(5, 25), 30)'), 0, 100,), (tree('20(10, 30(15, 40))'), 0, 100,), (tree('20(10(5, 20), 30)'), 0, 100,), (tree('20(None, 30(20, None))'), 0, 100,), (tree('5(None, 3)'), 0, 100,), (tree('5(8, None)'), 0, 100,)],
        'random': lambda rng: (sorted_tree(rng, faults=0.5), 0, 100),
        'says': [((tree('50(30(20, 60), 70)'), 0, 100,), 'True',)],
        'claims': [
            ((tree('5(None, 3)'), 0, 100,), 'True',),
            ((tree('5(None, 8)'), 0, 100,), 'TypeError',),
        ],
    },
    'in-order-check-solve-1-rebuild': {
        'call': 'smallest_gap',
        'brute': lambda node: min(abs(a - b) for a in values(node) for b in values(node) if a != b),
        'tests': [(tree('5(3, None)'),), (tree('5(None, 8)'),), (tree('5(3, 8)'),), (tree('20(10(5, 15), 30)'),), (tree('20(10, 30(25, 40))'),), (tree('9(7(5(3, None), None), None)'),), (tree('3(None, 5(None, 7))'),), (tree('20(10(None, 15(12, 17)), None)'),), (tree('50(30(20, 48), 70)'),), (tree('50(10, 90(55, None))'),)],
        'random': lambda rng: (sorted_tree(rng, least=2),),
        'says': [((tree('50(30(20, 48), 70)'),), '2',)],
        'claims': [
            ((tree('9(7, None)'),), '-2', 2,),
            ((tree('5(3, 8)'),), '-2', 4,),
        ],
    },
    'in-order-check-solve-2-transfer': {
        'call': 'offer',
        'brute': lambda root, k: sorted(values(root))[k - 1],
        'tests': [(tree('5'), 1,), (tree('5(3, None)'), 1,), (tree('5(3, None)'), 2,), (tree('5(3, 8)'), 2,), (tree('5(3, 8)'), 3,), (tree('20(10(5, 15), 30)'), 3,), (tree('20(10(5, 15), 30)'), 1,), (tree('20(10, 30(25, 40))'), 3,), (tree('20(10, 30(25, 40))'), 5,)],
        'random': lambda rng: (lambda a: (a, rng.randint(1, len(values(a)))))(sorted_tree(rng, least=1)),
        'says': [((tree('50(30(20, 40), 70)'), 3,), '40',)],
        'claims': [
            ((tree('5'), 1,), 'IndexError',),
            ((tree('5'), 1,), 'RecursionError',),
        ],
    },
    'in-order-check-solve-3-rebuild': {
        'call': 'first_fault',
        'brute': lambda root: (lambda o: next((o[i] for i in range(1, len(o)) if o[i] <= max(o[:i])), -1))([n.value for w, n in sorted(paths(root), key=lambda p: p[0].replace("L", "0").replace("R", "2") + "1")]),
        'tests': [(None,), (tree('5'),), (tree('5(3, None)'),), (tree('5(None, 8)'),), (tree('5(3, 8)'),), (tree('20(10(5, 15), 30)'),), (tree('20(10, 30(25, 40))'),), (tree('9(7(5(3, None), None), None)'),), (tree('3(None, 5(None, 7))'),), (tree('20(10(None, 15(12, 17)), None)'),), (tree('5(5, None)'),), (tree('5(None, 5)'),), (tree('5(8, 3)'),), (tree('20(10(5, 25), 30)'),), (tree('20(10, 30(15, 40))'),), (tree('20(10(5, 20), 30)'),), (tree('20(None, 30(20, None))'),), (tree('5(None, 3)'),), (tree('5(8, None)'),)],
        'random': lambda rng: (sorted_tree(rng, faults=0.7),),
        'says': [((tree('20(10(5, 20), 30)'),), '-1',)],
        'claims': [
            ((tree('5(3, 8)'),), '5',),
            ((tree('5(None, 3)'),), '-1',),
        ],
    },
    'grid-as-graph-do-3-rebuild': {
        'call': 'rooms_around',
        'brute': lambda grid, row, col: sum(x == "." and abs(r - row) + abs(c - col) == 1 for r, line in enumerate(grid) for c, x in enumerate(line)),
        'tests': [(['.'], 0, 0,), (['#'], 0, 0,), (['..'], 0, 0,), (['..'], 0, 1,), (['.#.'], 0, 0,), (['.#.'], 0, 1,), (['.#.'], 0, 2,), (['.', '.'], 0, 0,), (['.', '.'], 1, 0,), (['.', '#', '.'], 0, 0,), (['.', '#', '.'], 1, 0,), (['.', '#', '.'], 2, 0,), (['..#', '#..', '#.#'], 0, 0,), (['..#', '#..', '#.#'], 0, 1,), (['..#', '#..', '#.#'], 0, 2,), (['..#', '#..', '#.#'], 1, 0,), (['..#', '#..', '#.#'], 1, 1,), (['..#', '#..', '#.#'], 1, 2,), (['..#', '#..', '#.#'], 2, 0,), (['..#', '#..', '#.#'], 2, 1,), (['..#', '#..', '#.#'], 2, 2,), (['..#.', '.##.', '#..#'], 0, 0,), (['..#.', '.##.', '#..#'], 0, 1,), (['..#.', '.##.', '#..#'], 0, 2,), (['..#.', '.##.', '#..#'], 0, 3,), (['..#.', '.##.', '#..#'], 1, 0,), (['..#.', '.##.', '#..#'], 1, 1,), (['..#.', '.##.', '#..#'], 1, 2,), (['..#.', '.##.', '#..#'], 1, 3,), (['..#.', '.##.', '#..#'], 2, 0,), (['..#.', '.##.', '#..#'], 2, 1,), (['..#.', '.##.', '#..#'], 2, 2,), (['..#.', '.##.', '#..#'], 2, 3,), (['...', '.#.', '...'], 0, 0,), (['...', '.#.', '...'], 0, 1,), (['...', '.#.', '...'], 0, 2,), (['...', '.#.', '...'], 1, 0,), (['...', '.#.', '...'], 1, 1,), (['...', '.#.', '...'], 1, 2,), (['...', '.#.', '...'], 2, 0,), (['...', '.#.', '...'], 2, 1,), (['...', '.#.', '...'], 2, 2,), (['.#', '#.'], 0, 0,), (['.#', '#.'], 0, 1,), (['.#', '#.'], 1, 0,), (['.#', '#.'], 1, 1,), (['##', '##'], 0, 0,), (['##', '##'], 0, 1,), (['##', '##'], 1, 0,), (['##', '##'], 1, 1,), (['#.#', '...', '#.#'], 0, 0,), (['#.#', '...', '#.#'], 0, 1,), (['#.#', '...', '#.#'], 0, 2,), (['#.#', '...', '#.#'], 1, 0,), (['#.#', '...', '#.#'], 1, 1,), (['#.#', '...', '#.#'], 1, 2,), (['#.#', '...', '#.#'], 2, 0,), (['#.#', '...', '#.#'], 2, 1,), (['#.#', '...', '#.#'], 2, 2,), (['.#.', '.#.', '...'], 0, 0,), (['.#.', '.#.', '...'], 0, 1,), (['.#.', '.#.', '...'], 0, 2,), (['.#.', '.#.', '...'], 1, 0,), (['.#.', '.#.', '...'], 1, 1,), (['.#.', '.#.', '...'], 1, 2,), (['.#.', '.#.', '...'], 2, 0,), (['.#.', '.#.', '...'], 2, 1,), (['.#.', '.#.', '...'], 2, 2,)],
        'random': lambda rng: (lambda g: (g, rng.randrange(len(g)), rng.randrange(len(g[0]))))((lambda R, C: ["".join(rng.choice("..#") for _ in range(C)) for _ in range(R)])(rng.randint(1, 4), rng.randint(1, 4))),
        'says': [((['..#', '#..', '#.#'], 1, 1,), '3',)],
        'claims': [
            ((['.', '#', '.'], 0, 0,), '1',),
            ((['.'], 0, 0,), 'IndexError',),
        ],
    },
    'visited-marking-do-2-rebuild': {
        'call': 'area',
        'brute': lambda grid, row, col, seen: len((lambda grid, row, col: (lambda cells: __import__("functools").reduce(lambda s, _: s | {c for c in cells if any(abs(c[0] - a) + abs(c[1] - b) == 1 for a, b in s)}, cells, {(row, col)} & cells))({(r, c) for r, line in enumerate(grid) for c, x in enumerate(line) if x == "."}))(grid, row, col)),
        'tests': [(['.'], 0, 0, set(),), (['.'], 0, 0, set(),), (['#'], 0, 0, set(),), (['#'], 0, 0, set(),), (['..'], 0, 0, set(),), (['..'], 0, 1, set(),), (['.#.'], 0, 0, set(),), (['.#.'], 0, 2, set(),), (['.', '.'], 0, 0, set(),), (['.', '.'], 1, 0, set(),), (['.', '#', '.'], 0, 0, set(),), (['.', '#', '.'], 2, 0, set(),), (['..#', '#..', '#.#'], 0, 0, set(),), (['..#', '#..', '#.#'], 2, 2, set(),), (['..#.', '.##.', '#..#'], 0, 0, set(),), (['..#.', '.##.', '#..#'], 2, 3, set(),), (['...', '.#.', '...'], 0, 0, set(),), (['...', '.#.', '...'], 2, 2, set(),), (['.#', '#.'], 0, 0, set(),), (['.#', '#.'], 1, 1, set(),), (['##', '##'], 0, 0, set(),), (['##', '##'], 1, 1, set(),), (['#.#', '...', '#.#'], 0, 0, set(),), (['#.#', '...', '#.#'], 2, 2, set(),), (['.#.', '.#.', '...'], 0, 0, set(),), (['.#.', '.#.', '...'], 2, 2, set(),)],
        'random': lambda rng: (*(lambda rng: (lambda g: (g, rng.randrange(len(g)), rng.randrange(len(g[0]))))((lambda R, C: ["".join(rng.choice("..#") for _ in range(C)) for _ in range(R)])(rng.randint(1, 4), rng.randint(1, 4))))(rng), set()),
        'says': [((['..#', '#..', '#.#'], 0, 0, set(),), '5',)],
        'claims': [
            ((['..'], 0, 0, set(),), 'RecursionError', 1,),
            ((['.#.', '.#.', '...'], 0, 0, set(),), '5', 3,),
            ((['..'], 0, 0, set(),), 'RecursionError',),
        ],
    },
    'counting-components-do-3-rebuild': {
        'call': 'parts',
        'brute': lambda grid: len({frozenset((lambda grid, row, col: (lambda cells: __import__("functools").reduce(lambda s, _: s | {c for c in cells if any(abs(c[0] - a) + abs(c[1] - b) == 1 for a, b in s)}, cells, {(row, col)} & cells))({(r, c) for r, line in enumerate(grid) for c, x in enumerate(line) if x == "."}))(grid, r, c)) for r in range(len(grid)) for c in range(len(grid[0])) if grid[r][c] == "."}),
        'tests': [(['.'],), (['#'],), (['..'],), (['.#.'],), (['.', '.'],), (['.', '#', '.'],), (['..#', '#..', '#.#'],), (['..#.', '.##.', '#..#'],), (['...', '.#.', '...'],), (['.#', '#.'],), (['##', '##'],), (['#.#', '...', '#.#'],), (['.#.', '.#.', '...'],)],
        'random': lambda rng: ((lambda R, C: ["".join(rng.choice("..#") for _ in range(C)) for _ in range(R)])(rng.randint(1, 4), rng.randint(1, 4)),),
        'says': [((['..#.', '.##.', '#..#'],), '3',)],
        'claims': [
            ((['..'],), '2', 2,),
            ((['..'],), '2', 3,),
        ],
    },
    'grid-as-graph-solve-1-transfer': {
        'call': 'knight_moves',
        'brute': lambda size, row, col: sum((r - row) ** 2 + (c - col) ** 2 == 5 for r in range(size) for c in range(size)),
        'tests': [(1, 0, 0,), (3, 0, 0,), (3, 0, 2,), (3, 1, 1,), (5, 2, 2,), (4, 1, 1,), (4, 3, 0,), (8, 0, 1,), (8, 4, 4,)],
        'random': lambda rng: (lambda n: (n, rng.randrange(n), rng.randrange(n)))(rng.randint(1, 8)),
        'says': [((8, 4, 4,), '8',), ((8, 0, 0,), '2',)],
        'claims': [
            ((5, 2, 2,), '12',),
            ((3, 0, 2,), '0',),
            ((3, 0, 0,), '4',),
        ],
    },
    'grid-as-graph-solve-2-rebuild': {
        'call': 'doors',
        'brute': lambda grid: sum(line[c : c + 2] == ".." for line in grid for c in range(len(line))) + sum(a == b == "." for x, y in zip(grid, grid[1:]) for a, b in zip(x, y)),
        'tests': [(['.'],), (['#'],), (['..'],), (['.#.'],), (['.', '.'],), (['.', '#', '.'],), (['..#', '#..', '#.#'],), (['..#.', '.##.', '#..#'],), (['...', '.#.', '...'],), (['.#', '#.'],), (['##', '##'],), (['#.#', '...', '#.#'],), (['.#.', '.#.', '...'],)],
        'random': lambda rng: ((lambda R, C: ["".join(rng.choice("..#") for _ in range(C)) for _ in range(R)])(rng.randint(1, 4), rng.randint(1, 4)),),
        'says': [((['..', '#.'],), '4',)],
        'claims': [
            ((['..'],), '0',),
            ((['..'],), '0',),
        ],
    },
    'visited-marking-solve-1-transfer': {
        'call': 'reached',
        'brute': lambda calls, start: len(__import__("functools").reduce(lambda s, _: s | {o for p in s for o in calls[p]}, calls, {start})),
        'tests': [({'Ana': []}, 'Ana',), ({'Ana': ['Ana']}, 'Ana',), ({'Ana': ['Ben'], 'Ben': []}, 'Ana',), ({'Ana': ['Ben'], 'Ben': []}, 'Ben',), ({'Ana': ['Ben'], 'Ben': ['Cy'], 'Cy': []}, 'Ana',), ({'Ana': ['Ben', 'Cy'], 'Ben': ['Ana'], 'Cy': ['Ben']}, 'Ana',), ({'Ana': ['Ben', 'Cy'], 'Ben': ['Dee'], 'Cy': ['Dee'], 'Dee': [], 'Eli': ['Ana']}, 'Ana',)],
        'random': lambda rng: (lambda n: ({i: [rng.randrange(n) for _ in range(rng.randint(0, 2))] for i in range(n)}, 0))(rng.randint(1, 6)),
        'says': [(({'Ana': ['Ben'], 'Ben': ['Ana', 'Cy'], 'Cy': [], 'Dee': ['Ana']}, 'Ana',), '3',)],
        'claims': [
            (({'Ana': ['Ben'], 'Ben': []}, 'Ana',), '1',),
            (({'Ana': ['Ben'], 'Ben': []}, 'Ana',), '1',),
            (({'Ana': ['Ben'], 'Ben': []}, 'Ana',), '0',),
        ],
    },
    'visited-marking-solve-2-rebuild': {
        'call': 'way_out',
        'brute': lambda grid: (lambda cells: next((k for k, s in enumerate(__import__("itertools").accumulate(range(len(cells)), lambda s, _: s | {(r, c) for r, c in cells if any(abs(r - a) + abs(c - b) == 1 for a, b in s)}, initial={(0, 0)})) if (len(grid) - 1, len(grid[0]) - 1) in s), -1))({(r, c) for r, line in enumerate(grid) for c, x in enumerate(line) if x == "."}),
        'tests': [(['.'],), (['..'],), (['.#'],), (['.', '.'],), (['..', '##'],), (['...', '.#.', '...'],), (['.#.', '.#.', '...'],), (['.#...', '.#.#.', '...#.'],), (['..#.', '.##.', '#..#'],)],
        'random': lambda rng: ((lambda rng: (lambda g: (["." + g[0][1:], *g[1:]], 0, 0))((lambda R, C: ["".join(rng.choice("..#") for _ in range(C)) for _ in range(R)])(rng.randint(1, 4), rng.randint(1, 4))))(rng)[0],),
        'says': [((['..', '##'],), 'never ends',)],
        'claims': [
            ((['..'],), '-1',),
            ((['..'],), 'IndexError',),
        ],
    },
    'counting-components-solve-1-transfer': {
        'call': 'largest_block',
        'brute': lambda photo: max((len((lambda grid, row, col: (lambda cells: __import__("functools").reduce(lambda s, _: s | {c for c in cells if any(abs(c[0] - a) + abs(c[1] - b) == 1 for a, b in s)}, cells, {(row, col)} & cells))({(r, c) for r, line in enumerate(grid) for c, x in enumerate(line) if x == "."}))([x.translate({35: 46, 46: 35}) for x in photo], r, c)) for r in range(len(photo)) for c in range(len(photo[0]))), default=0),
        'tests': [(['.'],), (['#'],), (['..'],), (['.#.'],), (['.', '.'],), (['.', '#', '.'],), (['..#', '#..', '#.#'],), (['..#.', '.##.', '#..#'],), (['...', '.#.', '...'],), (['.#', '#.'],), (['##', '##'],), (['#.#', '...', '#.#'],), (['.#.', '.#.', '...'],), (['#.#'],), (['##.', '..#', '###'],)],
        'random': lambda rng: ((lambda R, C: ["".join(rng.choice("..#") for _ in range(C)) for _ in range(R)])(rng.randint(1, 4), rng.randint(1, 4)),),
        'says': [((['##.', '#..', '..#'],), '3',)],
        'claims': [
            ((['##'],), 'RecursionError',),
            ((['#'],), '0',),
            ((['#.#'],), '2',),
        ],
    },
    'counting-components-solve-2-rebuild': {
        'call': 'groups',
        'brute': lambda knows: len({frozenset(__import__("functools").reduce(lambda s, _: s | {o for p in s for o in knows[p]}, knows, {p})) for p in knows}),
        'tests': [({},), ({'Ana': []},), ({'Ana': [], 'Ben': []},), ({'Ana': ['Ben'], 'Ben': ['Ana']},), ({'Ana': ['Ben'], 'Ben': ['Ana'], 'Cy': []},), ({'Ana': ['Ben'], 'Ben': ['Ana', 'Cy'], 'Cy': ['Ben']},), ({'Ana': ['Cy'], 'Ben': ['Dee'], 'Cy': ['Ana'], 'Dee': ['Ben']},), ({'Ana': ['Ben', 'Cy'], 'Ben': ['Ana', 'Cy'], 'Cy': ['Ana', 'Ben'], 'Dee': []},)],
        'random': lambda rng: (lambda n: (lambda e: ({i: [j for j in range(n) if (i, j) in e or (j, i) in e] for i in range(n)},))({(i, j) for i in range(n) for j in range(i) if rng.random() < 0.3}))(rng.randint(1, 6)),
        'says': [(({'Ana': ['Ben'], 'Ben': ['Ana'], 'Cy': []},), '3',)],
        'claims': [
            (({'Ana': ['Ben'], 'Ben': ['Ana', 'Cy'], 'Cy': ['Ben']},), '2',),
            (({'Ana': ['Ben'], 'Ben': ['Ana']},), '2',),
        ],
    },
    'topological-order-do-3-rebuild': {
        'call': 'respects',
        'brute': lambda needs, p: all(p.index(b) < p.index(a) for a in needs for b in needs[a]),
        'tests': [({}, [],), ({'A': []}, ['A'],), ({'A': [], 'B': ['A']}, ['A', 'B'],), ({'A': ['B'], 'B': []}, ['A', 'B'],), ({'A': ['B'], 'B': []}, ['B', 'A'],), ({'A': [], 'B': ['A'], 'C': ['A', 'B']}, ['A', 'C', 'B'],), ({'A': [], 'B': ['A'], 'C': ['A', 'B']}, ['A', 'B', 'C'],), ({'A': [], 'B': []}, ['B', 'A'],)],
        'random': lambda rng: (lambda n: (n, rng.sample(sorted(n), len(n))))((lambda rng: (lambda n: (lambda p: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if p[j] < p[i] and rng.random() < 0.4] for i in range(n)},))(rng.sample(range(n), n)))(rng.randint(1, 5)))(rng)[0]),
        'says': [(({'eat': ['cook'], 'cook': ['shop'], 'shop': []}, ['shop', 'cook', 'eat'],), 'True',), (({'eat': ['cook'], 'cook': ['shop'], 'shop': []}, ['cook', 'shop', 'eat'],), 'False',)],
        'claims': [
            (({'A': [], 'B': ['A']}, ['A', 'B'],), 'False',),
            (({'A': ['B'], 'B': []}, ['A', 'B'],), 'True',),
        ],
    },
    'incoming-edge-counts-do-3-rebuild': {
        'call': 'task_order',
        'brute': lambda needs: next((list(p) for p in __import__("itertools").permutations(sorted(needs)) if all(p.index(b) < p.index(a) for a in needs for b in needs[a])), []),
        'tests': [({},), ({'A': []},), ({'A': [], 'B': []},), ({'A': ['B'], 'B': []},), ({'A': [], 'B': ['A'], 'C': ['A', 'B']},), ({'A': ['B', 'C'], 'B': ['C'], 'C': []},), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']},), ({'A': ['D'], 'B': ['D'], 'C': ['B'], 'D': []},)],
        'random': lambda rng: (lambda n: (lambda p: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if p[j] < p[i] and rng.random() < 0.4] for i in range(n)},))(rng.sample(range(n), n)))(rng.randint(1, 5)),
        'says': [(({'pour': ['boil', 'leaves'], 'boil': ['fill'], 'leaves': [], 'fill': []},), "['fill', 'boil', 'leaves', 'pour']",)],
        'claims': [
            (({'A': ['B'], 'B': []},), "['A', 'B', 'A']", 1,),
            (({'A': [], 'B': ['A'], 'C': ['A', 'B']},), "['A', 'B', 'C', 'C']", 4,),
        ],
    },
    'dependency-cycles-do-3-rebuild': {
        'call': 'can_finish',
        'brute': lambda needs: len(__import__("functools").reduce(lambda s, _: s | {a for a in needs if set(needs[a]) <= s}, needs, set())) == len(needs),
        'tests': [({},), ({'A': []},), ({'A': [], 'B': []},), ({'A': ['B'], 'B': []},), ({'A': [], 'B': ['A'], 'C': ['A', 'B']},), ({'A': ['B', 'C'], 'B': ['C'], 'C': []},), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']},), ({'A': ['D'], 'B': ['D'], 'C': ['B'], 'D': []},), ({'A': ['A']},), ({'A': ['B'], 'B': ['A']},), ({'A': [], 'B': ['C'], 'C': ['B']},), ({'A': ['B'], 'B': ['A'], 'C': ['B']},), ({'A': [], 'B': ['A', 'D'], 'C': ['B'], 'D': ['C']},)],
        'random': lambda rng: (lambda n: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if rng.random() < 0.25] for i in range(n)},))(rng.randint(1, 5)),
        'says': [(({'A': [], 'B': ['C'], 'C': ['B']},), 'True',)],
        'claims': [
            (({'A': [], 'B': ['C'], 'C': ['B']},), 'True',),
            (({'A': []},), 'False',),
        ],
    },
    'topological-order-solve-1-transfer': {
        'call': 'courses_for',
        'brute': lambda needs, goal: len(__import__("functools").reduce(lambda s, _: s | {b for a in s for b in needs[a]}, needs, {goal})),
        'tests': [({'A': []}, 'A',), ({'A': ['B'], 'B': []}, 'A',), ({'A': ['B'], 'B': []}, 'B',), ({'A': ['B'], 'B': ['C'], 'C': []}, 'A',), ({'A': ['B', 'C'], 'B': ['C'], 'C': []}, 'A',), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']}, 'D',), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']}, 'C',)],
        'random': lambda rng: (lambda n: (n, rng.choice(sorted(n))))((lambda rng: (lambda n: (lambda p: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if p[j] < p[i] and rng.random() < 0.4] for i in range(n)},))(rng.sample(range(n), n)))(rng.randint(1, 5)))(rng)[0]),
        'says': [(({'Art': [], 'Maths': [], 'Physics': ['Maths'], 'Rockets': ['Physics', 'Maths']}, 'Rockets',), '3',)],
        'claims': [
            (({'A': ['B'], 'B': ['C'], 'C': []}, 'A',), '2',),
            (({'A': ['B'], 'B': []}, 'A',), '1',),
            (({'A': ['B'], 'B': []}, 'B',), '2',),
        ],
    },
    'incoming-edge-counts-solve-1-rebuild': {
        'call': 'terms',
        'brute': lambda needs: max(((lambda f: f(f, a))(lambda f, x: 1 + max((f(f, y) for y in needs[x]), default=0)) for a in needs), default=0),
        'tests': [({},), ({'A': []},), ({'A': [], 'B': []},), ({'A': ['B'], 'B': []},), ({'A': [], 'B': ['A'], 'C': ['A', 'B']},), ({'A': ['B', 'C'], 'B': ['C'], 'C': []},), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']},), ({'A': ['D'], 'B': ['D'], 'C': ['B'], 'D': []},)],
        'random': lambda rng: (lambda n: (lambda p: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if p[j] < p[i] and rng.random() < 0.4] for i in range(n)},))(rng.sample(range(n), n)))(rng.randint(1, 5)),
        'says': [(({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C'], 'E': []},), '3',)],
        'claims': [
            (({'A': [], 'B': []},), 'never ends', 2,),
            (({'A': [], 'B': []},), '2', 1,),
        ],
    },
    'incoming-edge-counts-solve-2-transfer': {
        'call': 'finish_time',
        'brute': lambda needs, hours: max(((lambda f: f(f, a))(lambda f, x: hours[x] + max((f(f, y) for y in needs[x]), default=0)) for a in needs), default=0),
        'tests': [({}, {},), ({'A': []}, {'A': 4},), ({'A': [], 'B': []}, {'A': 4, 'B': 6},), ({'A': [], 'B': []}, {'A': 6, 'B': 4},), ({'A': [], 'B': [], 'C': ['A']}, {'A': 1, 'B': 9, 'C': 1},), ({'A': [], 'B': [], 'C': ['B']}, {'A': 9, 'B': 1, 'C': 1},), ({'A': [], 'B': ['A'], 'C': []}, {'A': 1, 'B': 1, 'C': 9},), ({'A': [], 'B': ['A']}, {'A': 2, 'B': 3},), ({'A': [], 'B': [], 'C': ['A', 'B']}, {'A': 1, 'B': 5, 'C': 1},), ({'A': [], 'B': [], 'C': ['A', 'B']}, {'A': 5, 'B': 1, 'C': 1},), ({'A': [], 'B': ['A'], 'C': ['A', 'B']}, {'A': 1, 'B': 5, 'C': 1},), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']}, {'A': 1, 'B': 2, 'C': 7, 'D': 1},)],
        'random': lambda rng: (lambda n: (n, {a: rng.randint(1, 6) for a in n}))((lambda rng: (lambda n: (lambda p: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if p[j] < p[i] and rng.random() < 0.4] for i in range(n)},))(rng.sample(range(n), n)))(rng.randint(1, 5)))(rng)[0]),
        'says': [(({'cut': [], 'cook': ['cut'], 'lay': [], 'eat': ['cook', 'lay']}, {'cut': 2, 'cook': 5, 'lay': 1, 'eat': 3},), '10',)],
        'claims': [
            (({'A': [], 'B': ['A']}, {'A': 2, 'B': 3},), '3',),
            (({'A': [], 'B': [], 'C': ['A', 'B']}, {'A': 1, 'B': 5, 'C': 1},), '5',),
            (({'A': [], 'B': []}, {'A': 4, 'B': 6},), '4',),
        ],
    },
    'incoming-edge-counts-solve-3-rebuild': {
        'call': 'queue_order',
        'brute': lambda needs: (lambda o: o)((lambda f: f(f, [a for a in needs if not needs[a]], 0))(lambda f, o, i: o if i >= len(o) else f(f, o + [b for b in needs if o[i] in needs[b] and set(needs[b]) <= set(o[: i + 1])], i + 1))),
        'tests': [({},), ({'A': []},), ({'A': [], 'B': []},), ({'A': ['B'], 'B': []},), ({'A': [], 'B': ['A'], 'C': ['A', 'B']},), ({'A': ['B', 'C'], 'B': ['C'], 'C': []},), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']},), ({'A': ['D'], 'B': ['D'], 'C': ['B'], 'D': []},), ({'A': [], 'B': ['A', 'C'], 'C': ['A']},)],
        'random': lambda rng: (lambda n: (lambda p: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if p[j] < p[i] and rng.random() < 0.4] for i in range(n)},))(rng.sample(range(n), n)))(rng.randint(1, 5)),
        'says': [(({'A': [], 'B': ['A', 'C'], 'C': ['A']},), "['A', 'B', 'C', 'B']",)],
        'claims': [
            (({'A': [], 'B': ['A']},), "['A']",),
            (({'A': [], 'B': ['A', 'C'], 'C': ['A']},), "['A', 'B', 'C']",),
        ],
    },
    'dependency-cycles-solve-1-transfer': {
        'call': 'shut_for_ever',
        'brute': lambda needs: sorted(a for a in needs if (lambda reach: any(b in reach(needs[b]) for b in {a} | reach(needs[a])))(lambda s: __import__("functools").reduce(lambda t, _: t | {y for x in t for y in needs[x]}, needs, set(s)))),
        'tests': [({},), ({'A': []},), ({'A': [], 'B': []},), ({'A': ['B'], 'B': []},), ({'A': [], 'B': ['A'], 'C': ['A', 'B']},), ({'A': ['B', 'C'], 'B': ['C'], 'C': []},), ({'A': [], 'B': ['A'], 'C': ['A'], 'D': ['B', 'C']},), ({'A': ['D'], 'B': ['D'], 'C': ['B'], 'D': []},), ({'A': ['A']},), ({'A': ['B'], 'B': ['A']},), ({'A': [], 'B': ['C'], 'C': ['B']},), ({'A': ['B'], 'B': ['A'], 'C': ['B']},), ({'A': [], 'B': ['A', 'D'], 'C': ['B'], 'D': ['C']},)],
        'random': lambda rng: (lambda n: ({"ABCDE"[i]: ["ABCDE"[j] for j in range(n) if rng.random() < 0.25] for i in range(n)},))(rng.randint(1, 5)),
        'says': [(({'hall': [], 'tower': ['cellar'], 'cellar': ['tower'], 'roof': ['tower', 'hall']},), "['cellar', 'roof', 'tower']",)],
        'claims': [
            (({'A': []},), "['A']",),
            (({'A': []},), 'never ends',),
            (({'A': []},), "['A']",),
        ],
    },
    'dependency-cycles-solve-2-rebuild': {
        'call': 'find_circle',
        'brute': lambda needs, start: (lambda walk: next(walk[i:j] for j in range(len(walk)) for i in range(j) if walk[i] == walk[j]))(list(__import__("itertools").accumulate(range(2 * len(needs)), lambda t, _: needs[t][0], initial=start))),
        'tests': [({'A': ['A']}, 'A',), ({'A': ['B'], 'B': ['A']}, 'A',), ({'A': ['B'], 'B': ['A']}, 'B',), ({'A': ['B'], 'B': ['C'], 'C': ['B']}, 'A',), ({'A': ['B'], 'B': ['B']}, 'A',), ({'A': ['B'], 'B': ['C'], 'C': ['D'], 'D': ['B']}, 'A',), ({'A': ['C', 'B'], 'B': ['A'], 'C': ['A']}, 'B',)],
        'random': lambda rng: (lambda n: ({"ABCDE"[i]: ["ABCDE"[rng.randrange(n)] for _ in range(rng.randint(1, 2))] for i in range(n)}, "A"))(rng.randint(1, 5)),
        'says': [(({'A': ['B'], 'B': ['C'], 'C': ['D'], 'D': ['B']}, 'A',), "['B', 'C', 'D']",)],
        'claims': [
            (({'A': ['B'], 'B': ['B']}, 'A',), "['A', 'B']", 5,),
            (({'A': ['A']}, 'A',), 'ValueError', 2,),
        ],
    },
}
