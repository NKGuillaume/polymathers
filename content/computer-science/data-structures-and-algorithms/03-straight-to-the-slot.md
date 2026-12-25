---
slug: straight-to-the-slot
title: Straight to the slot
objectives:
- Explain how a hash table finds a key without searching
- Trace what happens when two keys share a slot
concepts:
- hash-tables
- hash-collisions
exercises:
- key: hash-tables-recall-1
  concept: hash-tables
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a hash function do in a hash table?
  options:
  - text: It turns a key into a number for the slot
    correct: true
  - text: It locks a key so that nobody can read it
    note: That would be encryption. This only decides the place.
  - text: It puts the keys into alphabetical order
    note: Hashing scatters keys. It keeps no order.
  reference_answer: The number, modulo the table size, says where to look.
  difficulty: 1
- key: hash-tables-recall-2
  concept: hash-tables
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why must a key not change while it is in the table?
  options:
  - text: Its hash would then point to another slot
    correct: true
  - text: The table would then become too large
    note: The number of entries stays the same.
  - text: Its value would be deleted right away
    note: The value is still there, but you would look for it in the wrong place.
  reference_answer: The entry sits in the slot of the old key. The new key leads elsewhere.
  difficulty: 1
- key: hash-tables-apply-1
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A table has 10 slots and the rule is: key modulo 10. In which slot is the key 347?'
  answer: 7
  tolerance: 0
  reference_answer: 347 divided by 10 leaves 7. No other slot has to be looked at.
  difficulty: 2
- key: hash-collisions-recall-1
  concept: hash-collisions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a collision in a hash table?
  options:
  - text: Two different keys get the same slot
    correct: true
  - text: The same key is stored a second time
    note: That simply replaces the old value.
  - text: Two programs use the table at once
    note: That is a problem of concurrency, and has another name.
  reference_answer: There are more possible keys than slots, so it has to happen at times.
  difficulty: 1
- key: hash-collisions-recall-2
  concept: hash-collisions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens when a hash table becomes too full?
  options:
  - text: It grows, and the entries are placed again
    correct: true
  - text: It deletes the entries that are the oldest
    note: That would lose data. A cache may do it, but a plain hash table does not.
  - text: It stops hashing, and becomes a sorted list
    note: It stays a hash table, with more slots.
  reference_answer: Fewer entries per slot keep the lookups short.
  difficulty: 1
- key: hash-collisions-apply-1
  concept: hash-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A table uses chaining and the rule key modulo 5. You insert 3, 8, 14 and 23. How many keys are in slot
    3?
  answer: 3
  tolerance: 0
  reference_answer: 3, 8 and 23 all leave 3 when divided by 5. 14 leaves 4.
  difficulty: 2
- key: hash-collisions-connect-1
  concept: hash-collisions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Somebody writes a hash function that returns 1 for every key. What happens to the table?
  options:
  - text: It still works, but it searches like a list
    correct: true
  - text: It loses all the keys except for the last
    note: Each slot keeps several entries, and the keys are compared.
  - text: It works faster, since the slot is known
    note: The slot is known, but it holds everything.
  reference_answer: The answers stay right because the keys are compared. The speed is gone, since one slot holds
    all.
  difficulty: 3
- key: hash-tables-do-1
  concept: hash-tables
  kind: check
  dimension: application
  format: blanks
  prompt: 'A table has 8 slots. The rule is: key modulo 8.'
  text: Key 10 goes to slot {{2}}. Key 23 goes to slot {{7}}. To find key 23 later, we compute the slot {{again}}
    and look there.
  decoys:
  - '3'
  - '8'
  - at random
  reference_answer: 10 modulo 8 is 2, and 23 modulo 8 is 7. The same key always leads to the same slot.
  difficulty: 2
- key: hash-tables-do-2
  concept: hash-tables
  kind: check
  dimension: application
  format: sort
  prompt: Which question can a hash table answer quickly?
  groups:
    Quick:
    - What is the price of article 4711?
    - Is this e-mail address on the list?
    Slow:
    - Which articles cost between 5 and 10?
    - Which name comes next in the alphabet?
  reference_answer: It finds one exact key fast. It keeps no order, so ranges and neighbours need a look at everything.
  difficulty: 2
- key: hash-tables-solve-3
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Build a small table with 4 slots, then store the key 6 and look it up. The program should print "six".
  code: true
  items:
  - table = [None] * 4
  - slot = 6 % len(table)
  - table[slot] = (6, "six")
  - key, value = table[slot]
  - print(value)
  reference_answer: The rule needs the number of slots, so the table comes first. Then store, then read from the
    same slot.
  difficulty: 3
- key: hash-collisions-do-1
  concept: hash-collisions
  kind: check
  dimension: application
  format: sort
  prompt: 'A table has 5 slots, and the rule is: key modulo 5. Which keys share a slot?'
  groups:
    Slot 1:
    - '6'
    - '11'
    - '21'
    Slot 2:
    - '7'
    - '12'
  reference_answer: Look at what is left after dividing by 5.
  difficulty: 2
- key: hash-collisions-do-2
  concept: hash-collisions
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the reasoning.
  text: Two keys in one slot are called a {{collision}}. The table then has to compare the {{keys}}. When it gets
    too full, it {{grows}}, and every entry is placed again.
  decoys:
  - crash
  - slots
  - shrinks
  reference_answer: Collisions are normal. Too many of them make lookups slow.
  difficulty: 2
- key: hash-collisions-solve-3
  concept: hash-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This table keeps a list in each slot. It should print "sun", but prints "moon". Find the line to fix.
  code: true
  lines:
  - slots = [[], [], []]
  - slots[1 % 3].append((1, "sun"))
  - slots[4 % 3].append((4, "moon"))
  - 'def find(key):'
  - '    for k, v in slots[key % 3]:'
  - '        if k % 3 == key % 3: found = v'
  - '    return found'
  - print(find(1))
  wrong: 5
  fix: '        if k == key: found = v'
  decoys:
  - '        if v == key: found = v'
  - '        if k != key: found = v'
  reference_answer: Keys 1 and 4 share slot 1. Only comparing the keys themselves tells the two entries apart.
  difficulty: 3
- key: hash-tables-distinguish-1
  concept: hash-tables
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A dictionary maps each user name to an email address. Which question forces the program to look through
    the entries one by one?
  options:
  - text: What is the address of user kim?
    note: kim is the key, so the slot is computed.
  - text: Who has the address k@example.org?
    correct: true
  - text: Is there already a user called kim?
    note: This is a key test, which goes straight to one slot.
  - text: Change the address of user kim.
    note: The key leads to the slot, and the value there is replaced.
  reference_answer: A hash table finds by key. Going from a value back to its key is not helped by the hash at all.
  difficulty: 3
- key: hash-tables-transfer-1
  concept: hash-tables
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A till looks for two gift vouchers that together are worth exactly 50. Fill the gaps so that it prints
    `1 2`, their positions.
  code: true
  text: |-
    seen = {}
    for i, value in enumerate([20, 35, 15, 30]):
        if {{50 - value}} in seen:
            print(seen[50 - value], i)
            break
        seen[{{value}}] = i
  decoys:
  - 50 + value
  - i
  - value - 50
  replies:
  - piece: 50 + value
    note: No voucher is worth more than 50, so the partner is 50 minus this one.
  - piece: i
    note: The position is what you want back. The search is by amount, so the amount has to be the key.
  - piece: value - 50
    note: This is below zero for these vouchers. The missing amount is 50 minus the value.
  reference_answer: For each voucher, ask whether the missing amount has been seen. The dictionary is keyed by amount,
    so that question takes one step.
  difficulty: 3
- key: hash-collisions-distinguish-1
  concept: hash-collisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A table has 5 slots, the rule is key modulo 5, and each case starts empty. What happens at the second
    store?
  groups:
    Collision:
    - 7 is stored, then 12
    - 9 is stored, then 4
    Value replaced:
    - 7 is stored, then 7
    - 10 is stored, then 10
    Separate slots:
    - 6 is stored, then 8
  replies:
  - piece: 7 is stored, then 12
    note: Both give 2 and the keys differ, so the slot now holds two entries.
  - piece: 9 is stored, then 4
    note: Both give 4, and 9 is not 4.
  - piece: 7 is stored, then 7
    note: It is the same key. The table compares keys and replaces the value.
  - piece: 10 is stored, then 10
    note: One key can only be in the table once.
  - piece: 6 is stored, then 8
    note: 6 goes to slot 1 and 8 to slot 3.
  reference_answer: 'A collision needs two different keys with one slot. The same key again is no collision: its
    old value is replaced.'
  difficulty: 3
- key: hash-collisions-transfer-1
  concept: hash-collisions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A link shortener turns each long web address into a 4 character code by hashing it. What must it do when
    a new address is given a code that is already taken?
  options:
  - text: Nothing, since two addresses cannot share a code
    note: There are endless addresses and only so many 4 character codes, so some must share.
  - text: Replace the old address with the new one
    note: Everybody who has the old short link would now land on the wrong page.
  - text: Hash the new address again in the same way
    note: The same input gives the same hash, so the clash stays.
  - text: Compare the addresses and pick another code
    correct: true
  reference_answer: Far more addresses exist than short codes, so two will share one. The service has to compare
    the stored address and, if it differs, pick another code.
  difficulty: 3
---

## A cloakroom with a rule {#hash-tables}
<!-- locator: Idea 1 -->
<!-- concept: hash-tables -->
<!-- level: beginner -->

A cloakroom has 10 hooks, numbered 0 to 9. The rule: hang your coat on the hook that has the last digit of your phone number.

Your number ends in 7? Hook 7. When you come back, you do not look through all the coats. You use the same rule, and go straight to hook 7.

A **hash table** does this with data. A rule turns the key into a hook number. The same key always gives the same number. So putting in and finding are both quick.

<!-- level: intermediate -->

A **hash function** turns a key into a whole number. The table is an array, and the number modulo its length gives the slot:

```python
def slot(word, size):
    return sum(ord(c) for c in word) % size

print(slot("cab", 8))  # 6
print(slot("dog", 8))  # 2
```

Lookup, insert and delete take O(1) on average, since they go to one slot and do not search the rest.

Two demands on the keys: equal keys must have equal hashes, and a key must not change while it is in the table. That is why Python refuses a list as a dictionary key, but takes a string.

<!-- level: advanced -->

O(1) is an average, under the assumption that the keys spread out well. In the worst case all keys share a slot, and a lookup costs O(n).

Attackers can cause this on purpose by sending many colliding keys, for example as form fields. For this reason Python mixes a random secret into the hash of strings, chosen when the process starts. So `hash("a")` differs between two runs, and must never be stored.

A hash table gives up order. "All keys between 10 and 20" needs a look at every entry. For ranges, use a sorted structure.


## Two coats on one hook {#hash-collisions}
<!-- locator: Idea 2 -->
<!-- concept: hash-collisions -->
<!-- level: beginner -->

Your phone number ends in 7. So does mine. We both want hook 7.

That is no disaster. We hang both coats there. When you come back, you go to hook 7 and look at two coats, not at two hundred.

But what if 500 people come, and there are still only 10 hooks? Then every hook has about 50 coats, and finding yours is slow.

The answer is to get more hooks before it is too crowded, and hang each coat again by the new rule.

<!-- level: intermediate -->

When two different keys get the same slot, that is a **collision**. Two common ways to handle it:

- **Chaining:** each slot holds a small list of entries.
- **Open addressing:** if the slot is taken, try other slots in a fixed pattern. Python's dictionary does this.

In both cases the *key* is stored with the value, and is compared at lookup.

The **load factor** is entries divided by slots. When it passes a limit, the table grows, and every entry is placed again, because the slot depends on the size:

```python
print(13 % 8, 21 % 8)  # 5 5
print(13 % 16, 21 % 16)  # 13 5
```

<!-- level: advanced -->

Collisions come sooner than most people expect. With 365 slots and only 23 random keys, the chance of at least one collision is already just over 50% (the birthday problem). So a table cannot avoid them; it has to cope.

One resize costs O(n). If the size doubles each time, inserts are still amortised O(1), but a single insert can be slow. Systems that care about such pauses, Redis for example, move the entries bit by bit while they go on serving requests.

Open addressing uses the cache well, but suffers when it is nearly full, and a deleted entry has to leave a marker so that later searches do not stop too early.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Hash Tables](https://opendatastructures.org/ods-python/5_Hash_Tables.html), in Open Data Structures.
- [Why must dictionary keys be immutable?](https://docs.python.org/3/faq/design.html), in the Python FAQ.
