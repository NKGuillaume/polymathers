def some(rng, pool, most=7, least=0):
    return [rng.choice(pool) for _ in range(rng.randint(least, most))]


def places(xs):
    return [(i, k) for i in range(len(xs)) for k in range(i, len(xs))]


def stretches(xs):
    return [xs[i : k + 1] for i, k in places(xs)]


def cross_out(text, pairs):
    while any(p in text for p in pairs):
        for p in pairs:
            text = text.replace(p, "")
    return text


def signs(rng, pool, most=7):
    return "".join(some(rng, pool, most))


def nested(rng, pairs, depth=3):
    text = ""
    for _ in range(rng.randint(0, 2)):
        a, b = rng.choice(pairs)
        text += a + (nested(rng, pairs, depth - 1) if depth else "") + b
    return text


def half_nested(rng, pairs):
    return "".join(nested(rng, pairs, 1) + rng.choice(pairs)[0] for _ in range(rng.randint(0, 3))) + nested(rng, pairs, 1)


def nested_log(rng, depth=2):
    log = []
    for _ in range(rng.randint(0, 2)):
        name = rng.choice("abc")
        log += ["start:" + name, *(nested_log(rng, depth - 1) if depth else []), "end:" + name]
    if log and rng.random() < 0.4:
        log.pop(rng.randrange(len(log)))
    return log


def log_text(log):
    return "".join(e[-1].upper() if e[0] == "s" else e[-1] for e in log)


def first_true(xs):
    return next((i for i, x in enumerate(xs) if x), -1)


def bad_start(text, pairs):
    openers = [p[0] for p in pairs]
    return any(c not in openers for c in cross_out(text, pairs))


def pair_places(text):
    return [(next(i for i in range(k, -1, -1) if text[i : k + 1].count("(") == text[i : k + 1].count(")")), k) for k, c in enumerate(text) if c == ")"]


def unmatched(text):
    marks = list(text)
    while True:
        rest = [i for i, c in enumerate(marks) if c]
        hit = next(((a, b) for a, b in zip(rest, rest[1:]) if marks[a] == "(" and marks[b] == ")"), None)
        if not hit:
            return rest
        marks[hit[0]] = marks[hit[1]] = ""


def without_pairs(cards):
    cards = list(cards)
    while any(a == b for a, b in zip(cards, cards[1:])):
        i = next(i for i in range(len(cards) - 1) if cards[i] == cards[i + 1])
        del cards[i : i + 2]
    return cards


def pile_after(moves, k):
    pile = []
    for move in moves[: k + 1]:
        pile = pile[:-1] if move == "back" else pile + [move]
    return pile


def some_moves(rng):
    moves, height = [], 0
    for _ in range(rng.randint(0, 8)):
        if height and rng.random() < 0.45:
            moves.append("back")
            height -= 1
        else:
            moves.append(rng.randint(1, 9))
            height += 1
    return moves


def some_lines(rng, depth=2):
    lines = []
    for _ in range(rng.randint(0, 3)):
        if depth and rng.random() < 0.4:
            lines += [("open", 0), *some_lines(rng, depth - 1), ("close", rng.randint(1, 3))]
        else:
            lines.append(("item", rng.randint(1, 9)))
    return lines


def lines_total(lines):
    text = "".join({"item": f"+{n}", "open": "+(0", "close": f")*{n}"}[kind] for kind, n in lines)
    return eval("0" + text)


def some_cards(rng, signs, depth=3, numbers=range(1, 10)):
    if not depth or rng.random() < 0.3:
        return [rng.choice(numbers)]
    return some_cards(rng, signs, depth - 1, numbers) + some_cards(rng, signs, depth - 1, numbers) + [rng.choice(signs)]


def rewrite(cards, rules):
    cards = list(cards)
    while True:
        i = next((i for i in range(2, len(cards)) if cards[i] in rules and cards[i - 1] not in rules and cards[i - 2] not in rules), None)
        if i is None:
            return cards
        cards[i - 2 : i + 1] = rules[cards[i]](cards[i - 2], cards[i - 1])


PLUS = {"+": lambda a, b: [a + b], "*": lambda a, b: [a * b]}
MINUS = {"-": lambda a, b: [a - b], "*": lambda a, b: [a * b]}
PLAN = {"and": lambda a, b: [a + b], "or": lambda a, b: [min(a, b)]}
TEXTS = {"join": lambda a, b: [a + b], "swap": lambda a, b: [b, a]}


def some_steps(rng):
    steps = [rng.choice("abc")]
    for _ in range(rng.randint(0, 4)):
        steps += [rng.choice("abcd"), *(["swap"] if rng.random() < 0.5 else []), "join"]
    return steps


def next_where(xs, i, rule, nothing=None):
    return next((x for x in xs[i + 1 :] if rule(x, xs[i])), nothing)


def next_place(xs, i, rule, nothing):
    return next((k for k in range(i + 1, len(xs)) if rule(xs[k], xs[i])), nothing)


def last_place(xs, i, rule, nothing=-1):
    return next((k for k in range(i - 1, -1, -1) if rule(xs[k], xs[i])), nothing)


def free_blocks(rows):
    cells = lambda a, b, c, d: [rows[i][k] for i in range(a, b) for k in range(c, d)]
    wide = len(rows[0]) if rows else 0
    return max([(b - a) * (d - c) for a in range(len(rows)) for b in range(a + 1, len(rows) + 1) for c in range(wide) for d in range(c + 1, wide + 1) if "#" not in cells(a, b, c, d)], default=0)

PROOF = {
    'matching-pairs-stack-do-3-rebuild': {
        'call': 'lids_fit',
        'brute': lambda text: cross_out(text, ["()", "[]", "{}", "<>"]) == "",
        'tests': [('([]{})',), ('',), ('(',), (')',), ('([)]',), ('(]',), ('(()',), ('())',), ('{[()]}',), ('][',), ('()[]',)],
        'random': lambda r: (nested(r, ["()", "[]", "{}"]) if r.random() < 0.5 else signs(r, "()[]{}", 6),),
        'says': [(('([]{})',), 'True')],
        'claims': [
            (('(',), 'True', 4),
            ((')',), 'IndexError', 3),
        ],
    },
    'closing-order-check-do-3-rebuild': {
        'call': 'first_misfit',
        'brute': lambda text: first_true([bad_start(text[: i + 1], ["()", "[]"]) for i in range(len(text))]),
        'tests': [('([)]',), ('',), ('()',), (')',), ('((',), ('[]]',), ('([])(',), ('()(]',), ('[()()]',)],
        'random': lambda r: (signs(r, "()[]", 7) if r.random() < 0.6 else nested(r, ["()", "[]"]),),
        'says': [(('([)]',), '2')],
        'claims': [
            (('()',), '1'),
            (('()',), '1'),
            ((')',), "')'"),
        ],
    },
    'leftover-openers-do-3-rebuild': {
        'call': 'still_open',
        'brute': lambda text: [i for i in unmatched(text) if text[i] == "("],
        'tests': [('(()(',), ('',), ('(',), (')',), ('(()',), ('())(',), ('()()',), ('((()',), (')))((',)],
        'random': lambda r: (signs(r, "(()", 8),),
        'says': [(('(()(',), '[0, 3]')],
        'claims': [
            (('(',), "['(']"),
            ((')',), 'IndexError'),
            (('(()',), '[1]'),
        ],
    },
    'matching-pairs-stack-solve-1-transfer': {
        'call': 'log_fits',
        'brute': lambda log: cross_out(log_text(log), ["Aa", "Bb", "Cc"]) == "",
        'tests': [(['start:a', 'start:b', 'end:a', 'end:b'],), ([],), (['start:a'],), (['end:a'],), (['start:a', 'end:a'],), (['start:a', 'end:b'],), (['start:a', 'start:b', 'end:b', 'end:a'],), (['start:a', 'end:a', 'end:a'],), (['start:a', 'start:a', 'end:a'],)],
        'random': lambda r: (nested_log(r),),
        'says': [((['start:a', 'start:b', 'end:a', 'end:b'],), 'False')],
        'claims': [
            ((['start:a', 'end:a'],), 'False'),
            ((['start:a', 'end:a'],), 'False'),
            ((['start:a'],), 'True'),
        ],
    },
    'matching-pairs-stack-solve-2-rebuild': {
        'call': 'well_nested',
        'brute': lambda text: cross_out(text, ["()", "[]", "{}", "<>"]) == "",
        'tests': [('(<>)',), ('',), ('(',), ('>',), ('()',), ('(<)>',), ('<>()',), ('(>',), ('<<>',), ('<(<>)>',)],
        'random': lambda r: (nested(r, ["()", "<>"]) if r.random() < 0.5 else signs(r, "()<>", 6),),
        'says': [(('(<>)',), 'False')],
        'claims': [
            (('()',), 'False'),
            (('()',), 'False'),
        ],
    },
    'closing-order-check-solve-1-transfer': {
        'call': 'left_on_table',
        'brute': without_pairs,
        'tests': [(['a', 'b', 'b', 'a', 'c'],), ([],), (['a'],), (['a', 'a'],), (['a', 'b', 'a'],), (['a', 'a', 'a'],), (['a', 'b', 'a', 'a'],), (['c', 'a', 'b', 'b', 'a', 'c'],)],
        'random': lambda r: (some(r, "abc", 8),),
        'says': [((['a', 'b', 'b', 'a', 'c'],), "['c']")],
        'claims': [
            ((['a'],), 'IndexError'),
            ((['a', 'b', 'a'],), "['a']"),
            ((['a', 'b', 'a', 'a'],), "['b', 'a']"),
        ],
    },
    'closing-order-check-solve-2-rebuild': {
        'call': 'find_pairs',
        'brute': pair_places,
        'tests': [('(()())',), ('',), ('()',), ('()()',), ('(())',), ('((()))',), ('()(())',)],
        'random': lambda r: (nested(r, ["()"]),),
        'says': [(('(()())',), '[(1, 2), (3, 4), (0, 5)]')],
        'claims': [
            (('()()',), '[(0, 1), (0, 3)]', 3),
            (('()',), "[('(', 1)]", 2),
        ],
    },
    'leftover-openers-solve-1-transfer': {
        'call': 'closing_text',
        'brute': lambda text: "".join({"(": ")", "[": "]"}[c] for c in reversed(cross_out(text, ["()", "[]"]))),
        'tests': [('[()(',), ('',), ('(',), ('([',), ('[()',), ('[]',), ('(([',), ('[(',), ('([]()[',)],
        'random': lambda r: (half_nested(r, ["()", "[]"]),),
        'says': [(('[()(',), "')]'")],
        'claims': [
            (('(',), "'('"),
            (('[()',), "')'"),
            (('([',), "')]'"),
        ],
    },
    'leftover-openers-solve-2-transfer': {
        'call': 'brackets_to_add',
        'brute': lambda text: len(unmatched(text)),
        'tests': [('(()',), ('',), ('(',), (')',), (')(',), ('())((',), ('()()',), ('))((',)],
        'random': lambda r: (signs(r, "()", 8),),
        'says': [(('(()',), '0')],
        'claims': [
            ((')',), '0'),
            ((')(',), '0'),
        ],
    },
    'stack-with-saved-state-do-3-rebuild': {
        'call': 'lowest_after',
        'brute': lambda moves: [min(pile_after(moves, k), default=None) for k in range(len(moves))],
        'tests': [([30, 20, 25, 'back', 'back'],), ([],), ([4],), ([4, 'back'],), ([4, 4, 'back'],), ([2, 5, 'back', 1, 'back'],), ([9, 5, 7, 'back', 'back', 'back', 3],)],
        'random': lambda r: (some_moves(r),),
        'says': [(([30, 20, 25, 'back', 'back'],), '[30, 20, 20, 20, 30]')],
        'claims': [
            (([2, 5],), '[2, 5]', 3),
            (([2, 5],), '[2, 5]', 4),
        ],
    },
    'postfix-evaluation-do-3-rebuild': {
        'call': 'work_out',
        'brute': lambda cards: rewrite(cards, PLUS)[0],
        'tests': [([5, 2, 1, '+', '*', 4, '+'],), ([7],), ([1, 2, '+'],), ([3, 4, '*'],), ([2, 3, 4, '+', '*'],), ([2, 3, '*', 4, '+'],), ([0, 5, '*'],), ([1, 2, 3, 4, '+', '+', '+'],)],
        'random': lambda r: (some_cards(r, "+*"),),
        'says': [(([5, 2, 1, '+', '*', 4, '+'],), '19')],
        'claims': [
            (([1, 2, '+'],), '1'),
            (([1, 2, '+'],), 'IndexError'),
        ],
    },
    'operand-order-do-3-rebuild': {
        'call': 'work_out',
        'brute': lambda cards: rewrite(cards, MINUS)[0],
        'tests': [([20, 5, '-'],), ([7],), ([9, 4, '-'],), ([9, 4, 1, '-', '-'],), ([9, 4, '-', 1, '-'],), ([3, 3, '-'],), ([2, 8, '-'],)],
        'random': lambda r: (some_cards(r, "-"),),
        'says': [(([20, 5, '-'],), '-15')],
        'claims': [
            (([9, 4, '-'],), '9'),
            (([9, 4, 1, '-', '-'],), '-4'),
        ],
    },
    'stack-with-saved-state-solve-1-transfer': {
        'call': 'list_total',
        'brute': lines_total,
        'tests': [([('item', 4), ('open', 0), ('item', 2), ('item', 1), ('close', 3)],), ([],), ([('item', 7)],), ([('open', 0), ('close', 2)],), ([('open', 1), ('item', 2), ('close', 1)],), ([('item', 5), ('open', 0), ('item', 2), ('close', 1)],), ([('item', 5), ('open', 0), ('item', 2), ('close', 3)],), ([('item', 1), ('open', 0), ('item', 2), ('open', 0), ('item', 3), ('close', 2), ('close', 2), ('item', 4)],)],
        'random': lambda r: (some_lines(r),),
        'says': [(([('item', 4), ('open', 0), ('item', 2), ('item', 1), ('close', 3)],), '13')],
        'claims': [
            (([('item', 5), ('open', 0), ('item', 2), ('close', 1)],), '2'),
            (([('open', 1), ('item', 2), ('close', 1)],), '3'),
            (([('item', 5), ('open', 0), ('item', 2), ('close', 3)],), '21'),
        ],
    },
    'stack-with-saved-state-solve-2-rebuild': {
        'call': 'heaviest_after',
        'brute': lambda moves: [max(pile_after(moves, k), default=0) for k in range(len(moves))],
        'tests': [([8, 3, 'back'],), ([],), ([5],), ([5, 'back'],), ([9, 2, 4],), ([3, 8, 'back'],), ([4, 4, 'back', 'back', 1],), ([2, 6, 3, 'back', 'back', 5],)],
        'random': lambda r: (some_moves(r),),
        'says': [(([8, 3, 'back'],), '[8, 3, 8]')],
        'claims': [
            (([9, 2, 4],), '[9, 9, 4]'),
            (([5],), '[0]'),
        ],
    },
    'postfix-evaluation-solve-1-rebuild': {
        'call': 'playable',
        'brute': lambda cards: len(rewrite(cards, PLUS)) == 1 and rewrite(cards, PLUS)[0] not in PLUS,
        'tests': [([1, 2, '+', '+', 3],), ([],), ([4],), (['+'],), ([1, '+'],), ([1, 2],), ([1, 2, '+'],), ([1, '+', 2],), ([1, 2, '*', 3, '+'],), ([1, 2, 3, '+'],)],
        'random': lambda r: (some_cards(r, "+*", 2) if r.random() < 0.4 else some(r, [1, 2, 3, "+", "*"], 6),),
        'says': [(([1, 2, '+', '+', 3],), 'False')],
        'claims': [
            (([1, '+', 2],), 'True', 3),
            (([1, 2],), 'True', 4),
        ],
    },
    'postfix-evaluation-solve-2-transfer': {
        'call': 'plan_price',
        'brute': lambda plan: rewrite(plan, PLAN)[0],
        'tests': [([4, 9, 2, 'or', 'and'],), ([7],), ([3, 5, 'or'],), ([3, 5, 'and'],), ([1, 5, 2, 'or', 'and'],), ([1, 8, 9, 'or', 'and'],), ([2, 3, 'and', 4, 'or'],), ([9, 9, 'or', 1, 'and'],)],
        'random': lambda r: (some_cards(r, ["and", "or"]),),
        'says': [(([4, 9, 2, 'or', 'and'],), '4')],
        'claims': [
            (([1, 5, 2, 'or', 'and'],), '7'),
            (([3, 5, 'or'],), '5'),
        ],
    },
    'operand-order-solve-1-transfer': {
        'call': 'build_text',
        'brute': lambda steps: rewrite(steps, TEXTS)[0],
        'tests': [(['note', 'foot', 'swap', 'join'],), (['a'],), (['a', 'b', 'join'],), (['a', 'b', 'swap', 'join'],), (['a', 'b', 'join', 'c', 'join'],), (['a', 'b', 'c', 'join', 'join'],), (['a', 'b', 'c', 'swap', 'join', 'join'],)],
        'random': lambda r: (some_steps(r),),
        'says': [((['note', 'foot', 'swap', 'join'],), "'footnote'")],
        'claims': [
            ((['a', 'b', 'join'],), "'ba'"),
            ((['a', 'b', 'swap', 'join'],), "'ab'"),
            ((['a'],), 'UnboundLocalError'),
        ],
    },
    'operand-order-solve-2-rebuild': {
        'call': 'work_out',
        'brute': lambda cards: rewrite(cards, MINUS)[0],
        'tests': [([2, 9, 4, '-', '*'],), ([7],), ([9, 4, '-'],), ([3, 5, '*'],), ([9, 4, 1, '-', '-'],), ([2, 3, '*', 4, '-'],), ([1, 2, 3, '*', '-'],)],
        'random': lambda r: (some_cards(r, "-*"),),
        'says': [(([2, 9, 4, '-', '*'],), '10')],
        'claims': [
            (([9, 4, '-'],), '-5', 2),
            (([2, 9, 4, '-', '*'],), 'IndexError', 3),
        ],
    },
    'next-greater-item-do-3-rebuild': {
        'call': 'next_taller',
        'brute': lambda heights: [next_where(heights, i, lambda a, b: a > b) for i in range(len(heights))],
        'tests': [([160, 155, 170, 165],), ([],), ([5],), ([5, 3],), ([4, 4],), ([1, 2, 3],), ([3, 2, 1],), ([2, 1, 2, 3],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([160, 155, 170, 165],), '[170, 170, None, None]')],
        'claims': [
            (([5, 3],), '[None, 5]'),
            (([4, 4],), '[4, None]'),
            (([1, 2, 3],), '[3, 3, None]'),
        ],
    },
    'monotonic-stack-do-3-rebuild': {
        'call': 'next_taller',
        'brute': lambda heights: [next_where(heights, i, lambda a, b: a > b) for i in range(len(heights))],
        'tests': [([160, 155, 170, 165],), ([],), ([5],), ([2, 1, 3],), ([4, 4],), ([3, 1],), ([1, 2, 3],), ([3, 2, 1],), ([5, 1, 4, 2, 6],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([160, 155, 170, 165],), '[170, 170, None, None]')],
        'claims': [
            (([2, 1, 3],), '[None, 3, None]', 2),
            (([3, 1],), 'IndexError', 3),
            (([1, 2],), '[None, None]'),
        ],
    },
    'amortised-pops-do-3-rebuild': {
        'call': 'count_moves',
        'brute': lambda values: [len(values), sum(next_where(values, i, lambda a, b: a > b) is not None for i in range(len(values)))],
        'tests': [([3, 2, 1, 4],), ([],), ([5],), ([1, 2],), ([2, 1, 3],), ([4, 4],), ([5, 3, 1, 6, 2],), ([1, 2, 3, 4],), ([4, 3, 2, 1],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([3, 2, 1, 4],), '[4, 3]')],
        'claims': [
            (([2, 1, 3],), '[3, 1]'),
            (([2, 1, 3],), '[3, 1]'),
            (([1, 2],), '[1, 1]'),
        ],
    },
    'next-greater-item-solve-1-transfer': {
        'call': 'days_to_wait',
        'brute': lambda prices: [next_place(prices, i, lambda a, b: a > b, i) - i for i in range(len(prices))],
        'tests': [([50, 45, 40, 60],), ([],), ([5],), ([5, 4],), ([9, 5, 7],), ([10, 20],), ([4, 4, 5],), ([3, 1, 2, 5, 4],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([50, 45, 40, 60],), '[3, 2, 1, 0]')],
        'claims': [
            (([5, 4],), '[1, 0]'),
            (([9, 5, 7],), '[2, 1, 0]'),
            (([10, 20],), '[10, 0]'),
        ],
    },
    'monotonic-stack-solve-1-transfer': {
        'call': 'sea_view',
        'brute': lambda floors: [i for i in range(len(floors)) if all(h < floors[i] for h in floors[i + 1 :])],
        'tests': [([4, 2, 3, 1],), ([],), ([5],), ([3, 3],), ([2, 1, 3],), ([3, 2, 1],), ([1, 2, 4],), ([2, 5, 5, 3, 4],)],
        'random': lambda r: (some(r, range(1, 8)),),
        'says': [(([4, 2, 3, 1],), '[0, 2, 3]')],
        'claims': [
            (([3, 3],), '[0, 1]', 2),
            (([2, 1, 3],), '[0, 2]', 2),
        ],
    },
    'monotonic-stack-solve-2-rebuild': {
        'call': 'next_lower',
        'brute': lambda prices: [next_where(prices, i, lambda a, b: a < b) for i in range(len(prices))],
        'tests': [([5, 3, 4, 2],), ([],), ([5],), ([5, 3],), ([4, 4],), ([1, 2, 3],), ([3, 2, 1],), ([2, 6, 6, 1],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([5, 3, 4, 2],), '[None, 4, None, None]')],
        'claims': [
            (([4, 4],), '[4, None]'),
            (([5, 3],), '[None, None]'),
        ],
    },
    'monotonic-stack-solve-3-transfer': {
        'call': 'last_higher',
        'brute': lambda prices: [next((p for p in reversed(prices[:i]) if p > prices[i]), None) for i in range(len(prices))],
        'tests': [([8, 3, 5, 9, 2],), ([],), ([5],), ([4, 4],), ([9, 7, 5],), ([1, 2, 3],), ([5, 1, 1, 4],), ([7, 2, 7, 3],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([8, 3, 5, 9, 2],), '[None, 8, 8, None, 9]')],
        'claims': [
            (([4, 4],), '[None, 4]'),
            (([9, 7, 5],), '[None, 9, 9]'),
            (([5],), '[None, 5]'),
        ],
    },
    'amortised-pops-solve-1-transfer': {
        'call': 'taller_around',
        'brute': lambda heights: [next((h for h in heights[i + 1 :] + heights[:i] if h > heights[i]), None) for i in range(len(heights))],
        'tests': [([6, 2, 4],), ([],), ([5],), ([2, 1],), ([4, 4],), ([3, 1, 2],), ([1, 2, 3],), ([5, 4, 3, 2, 1],), ([2, 1, 5, 3, 4],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([6, 2, 4],), '[None, 4, 6]')],
        'claims': [
            (([3, 1, 2],), '[None, 2, None]', 1),
            (([2, 1],), 'IndexError', 3),
        ],
    },
    'amortised-pops-solve-2-rebuild': {
        'call': 'leavers',
        'brute': lambda heights: [sum(next_place(heights, i, lambda a, b: a > b, -1) == k for i in range(k)) for k in range(len(heights))],
        'tests': [([2, 1, 3],), ([],), ([5],), ([1, 2],), ([4, 4],), ([5, 1, 3],), ([3, 2, 1, 4],), ([1, 2, 1, 3, 2],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([2, 1, 3],), '[0, 0, 1]')],
        'claims': [
            (([5, 1, 3],), '[0, 0, 0]'),
            (([4, 4],), '[0, 1]'),
        ],
    },
    'nearest-smaller-bounds-do-3-rebuild': {
        'call': 'lower_on_the_left',
        'brute': lambda floors: [last_place(floors, i, lambda a, b: a < b) for i in range(len(floors))],
        'tests': [([2, 5, 4, 6, 1],), ([],), ([5],), ([2, 2],), ([1, 2, 3],), ([3, 2, 1],), ([1, 4, 3, 2],), ([3, 1, 4, 4, 2],)],
        'random': lambda r: (some(r, range(1, 8)),),
        'says': [(([2, 5, 4, 6, 1],), '[-1, 0, 0, 2, -1]')],
        'claims': [
            (([2, 2],), '[-1, 0]', 2),
            (([5],), 'IndexError', 3),
            (([5],), '[0]'),
        ],
    },
    'width-from-bounds-do-3-rebuild': {
        'call': 'largest_banner',
        'brute': lambda floors: max([min(x) * len(x) for x in stretches(floors)], default=0),
        'tests': [([2, 5, 4, 6, 1, 0],), ([0],), ([1, 0],), ([3, 2, 0],), ([2, 2, 2, 0],), ([1, 2, 3, 0],), ([4, 0, 3, 3, 0],), ([5, 1, 5, 0],)],
        'random': lambda r: (some(r, range(0, 8)) + [0],),
        'says': [(([2, 5, 4, 6, 1, 0],), '12')],
        'claims': [
            (([1, 0],), 'IndexError'),
            (([3, 2, 0],), '3'),
            (([1, 0],), '2'),
        ],
    },
    'end-sentinel-do-3-rebuild': {
        'call': 'largest_banner',
        'brute': lambda floors: max([min(x) * len(x) for x in stretches(floors)], default=0),
        'tests': [([2, 3, 4],), ([],), ([5],), ([3, 2],), ([2, 2, 2],), ([2, 5, 4, 6, 1],), ([0, 0],), ([4, 0, 3, 3],), ([1, 2, 3, 4, 5],)],
        'random': lambda r: (some(r, range(0, 8)),),
        'says': [(([2, 3, 4],), '6')],
        'claims': [
            (([5],), '0', 1),
            (([3, 2],), '3', 3),
        ],
    },
    'nearest-smaller-bounds-solve-1-rebuild': {
        'call': 'lower_on_the_right',
        'brute': lambda floors: [next_place(floors, i, lambda a, b: a < b, len(floors)) for i in range(len(floors))],
        'tests': [([2, 5, 4, 6, 1],), ([],), ([5],), ([2, 2],), ([5, 3],), ([1, 2, 3],), ([3, 2, 1],), ([3, 1, 4, 4, 2],)],
        'random': lambda r: (some(r, range(1, 8)),),
        'says': [(([2, 5, 4, 6, 1],), '[4, 2, 4, 4, 5]')],
        'claims': [
            (([5],), '[-1]'),
            (([2, 2],), '[1, 2]'),
            (([5, 3],), '[3, 2]'),
        ],
    },
    'nearest-smaller-bounds-solve-2-transfer': {
        'call': 'calm_days',
        'brute': lambda prices: [i - last_place(prices, i, lambda a, b: a > b) for i in range(len(prices))],
        'tests': [([5, 3, 4],), ([],), ([5],), ([5, 3],), ([2, 2],), ([1, 2, 3],), ([3, 2, 1],), ([4, 1, 2, 3, 6],)],
        'random': lambda r: (some(r, range(1, 8)),),
        'says': [(([5, 3, 4],), '[0, 1, 2]')],
        'claims': [
            (([5],), '[0]'),
            (([5, 3],), '[1, 0]'),
        ],
    },
    'width-from-bounds-solve-1-transfer': {
        'call': 'mild_runs',
        'brute': lambda temps: [max(len(temps[i : k + 1]) for i, k in places(temps) if i <= d <= k and min(temps[i : k + 1]) >= temps[d]) for d in range(len(temps))],
        'tests': [([12, 15, 9, 14],), ([],), ([5],), ([4, 2],), ([1, 2, 3],), ([3, 2, 1],), ([5, 1, 4, 2, 3],), ([-2, 3, -5, 0],)],
        'random': lambda r: (r.sample(range(-5, 15), r.randint(0, 7)),),
        'says': [(([12, 15, 9, 14],), '[2, 1, 4, 1]')],
        'claims': [
            (([5],), 'never ends'),
            (([5],), '[0]'),
            (([4, 2],), '[1, 1]'),
        ],
    },
    'width-from-bounds-solve-3-transfer': {
        'call': 'most_points',
        'brute': lambda values: max([min(x) * sum(x) for x in stretches(values)], default=0),
        'tests': [([3, 1, 4, 5],), ([],), ([2],), ([2, 3],), ([3, 2],), ([1, 1, 1],), ([5, 1, 5],), ([2, 6, 4, 3],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([3, 1, 4, 5],), '45')],
        'claims': [
            (([2],), 'IndexError'),
            (([2, 3],), '4'),
        ],
    },
    'end-sentinel-solve-1-transfer': {
        'call': 'best_convoy',
        'brute': lambda speeds: max([min(x) * len(x) for x in stretches(speeds)], default=0),
        'tests': [([9, 12, 10, 3],), ([],), ([5],), ([3, 2],), ([1, 2, 3],), ([4, 4, 4],), ([6, 1, 6, 5],), ([2, 7, 7, 2],)],
        'random': lambda r: (some(r, range(1, 9)),),
        'says': [(([9, 12, 10, 3],), '27')],
        'claims': [
            (([5],), '0'),
            (([5],), '0'),
            (([5],), '10'),
        ],
    },
    'end-sentinel-solve-2-transfer': {
        'call': 'largest_free_block',
        'brute': free_blocks,
        'tests': [(['..#', '...', '#..'],), (['.'],), (['#'],), (['.', '.'],), (['.', '#', '.'],), (['.#.'],), (['...', '...'],), (['#..', '...', '...'],), (['.#..', '.#..', '....'],)],
        'random': lambda r: (lambda wide: (["".join(r.choice("..#") for _ in range(wide)) for _ in range(r.randint(1, 4))],))(r.randint(1, 4)),
        'says': [((['..#', '...', '#..'],), '4')],
        'claims': [
            ((['.', '.'],), '1'),
            ((['.', '#', '.'],), '2'),
            ((['.#.'],), '2'),
        ],
    },
}
