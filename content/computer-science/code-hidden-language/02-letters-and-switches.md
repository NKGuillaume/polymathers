---
slug: letters-and-switches
title: Letters and switches
objectives:
- Find the number behind a character, and count its bytes
- Turn a condition into a circuit of switches
concepts:
- character-encoding
- switch-logic
exercises:
- key: character-encoding-recall-1
  concept: character-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: In ASCII, A is 65, and the letters follow in order. Which number is E?
  answer: 69
  tolerance: 0
  reference_answer: A 65, B 66, C 67, D 68, E 69.
  difficulty: 1
- key: character-encoding-recall-2
  concept: character-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the difference between Unicode and UTF-8?
  options:
  - text: Unicode numbers characters, and UTF-8 turns the numbers into bytes
    correct: true
  - text: UTF-8 is the newer name for Unicode, and they are the same thing
    note: They do two different jobs, and other encodings of Unicode exist.
  - text: Unicode is for foreign letters, and UTF-8 is for English letters only
    note: Both cover all characters, English and others.
  reference_answer: First the number, then the way to store the number.
  difficulty: 1
- key: character-encoding-apply-1
  concept: character-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How many bytes does UTF-8 need for the word "café", if é is a single code point?
  answer: 5
  tolerance: 0
  unit: bytes
  reference_answer: The letters c, a and f take one byte each, and é takes two.
  difficulty: 2
- key: switch-logic-recall-1
  concept: switch-logic
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A lamp has two switches, one after the other on the same wire. Which word describes when it lights?
  options:
  - text: AND
    correct: true
  - text: OR
    note: This would need two separate paths, one for each switch.
  - text: NOT
    note: This describes one switch that breaks the path when pressed.
  reference_answer: The current has to pass both of them.
  difficulty: 1
- key: switch-logic-recall-2
  concept: switch-logic
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many rows does a truth table for three switches have?
  answer: 8
  tolerance: 0
  unit: rows
  reference_answer: Each switch has two settings, so $2 \times 2 \times 2 = 8$.
  difficulty: 1
- key: switch-logic-apply-1
  concept: switch-logic
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A motor should run when the key is turned and at least one of two pedals is pressed. Which circuit does
    this?
  options:
  - text: The key in series with two parallel pedals
    correct: true
  - text: The key and both pedals, all in series
    note: Then you would have to press both pedals at once.
  - text: The key and both pedals, all in parallel
    note: Then a pedal alone would start the motor without the key.
  reference_answer: Key AND (front pedal OR rear pedal).
  difficulty: 2
- key: switch-logic-connect-1
  concept: switch-logic
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A character arrives as 7 bits, worth 64, 32, 16, 8, 4, 2 and 1. The bit worth 64 and the bit worth 32
    each close one switch when they are 1. The two switches are in series with a lamp. For which character does
    the lamp light?
  options:
  - text: The small letter a, which is 97
    correct: true
  - text: The capital letter A, which is 65
    note: $65 = 64 + 1$, so the switch for 32 stays open.
  - text: The digit 5, which is 53
    note: $53 = 32 + 16 + 4 + 1$, so the switch for 64 stays open.
  reference_answer: $97 = 64 + 32 + 1$. Series means AND, so both bits have to be 1.
  difficulty: 3
- key: character-encoding-do-1
  concept: character-encoding
  kind: check
  dimension: application
  format: blanks
  prompt: In Python, ord gives the number of a character, and chr gives the character of a number. "A" is 65. Complete
    the results.
  code: true
  text: |-
    ord("A")  gives  65
    ord("D")  gives  {{68}}
    chr(67)   gives  {{"C"}}
  decoys:
  - '69'
  - '"B"'
  - '"D"'
  reference_answer: The letters follow in order, so D is three after A, and 67 is two after it.
  difficulty: 2
- key: character-encoding-do-2
  concept: character-encoding
  kind: check
  dimension: application
  format: sort
  prompt: Is the character part of ASCII, with its 128 entries for plain English text?
  groups:
    In ASCII:
    - The capital letter K
    - The digit 7
    - The question mark
    Only in larger codes:
    - The letter é
    - The euro sign
    - The Cyrillic letter ж
  reference_answer: ASCII has no accents and no other alphabets. Unicode has them all.
  difficulty: 2
- key: character-encoding-solve-3
  concept: character-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should turn the character "7" into the number 7, and print 8. Find the wrong line and fix it.
  code: true
  lines:
  - code = ord("7")
  - value = code
  - print(value + 1)
  wrong: 1
  fix: value = code - ord("0")
  decoys:
  - value = code - ord("1")
  - value = code + ord("0")
  reference_answer: The code of "7" is 55, and that of "0" is 48. The difference is 7.
  difficulty: 2
- key: switch-logic-do-1
  concept: switch-logic
  kind: check
  dimension: application
  format: sort
  prompt: Should the switches be in series (AND) or in parallel (OR)?
  groups:
    Series:
    - A press runs only while both hands are on its buttons
    - A safe opens only if two people turn their keys
    Parallel:
    - Any button on the bus rings the bell
    - The light comes on when either door opens
  reference_answer: '"Both" calls for one path through all. "Any" calls for a path for each.'
  difficulty: 2
- key: switch-logic-do-2
  concept: switch-logic
  kind: check
  dimension: application
  format: blanks
  prompt: A lamp follows the rule A AND (B OR C).
  text: With A = 1, B = 0, C = 1 the lamp is {{on}}. With A = 0, B = 1, C = 1 it is {{off}}. There are 8 settings
    in all, and the lamp is on in {{3}} of them.
  decoys:
  - '4'
  - '7'
  reference_answer: A must be 1, and B and C must not both be 0. This leaves three settings.
  difficulty: 2
- key: switch-logic-solve-3
  concept: switch-logic
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A truth table for the rule A AND NOT B. Find the wrong row and fix it.
  code: true
  lines:
  - 'A = 0, B = 0: off'
  - 'A = 0, B = 1: off'
  - 'A = 1, B = 0: on'
  - 'A = 1, B = 1: on'
  wrong: 3
  fix: 'A = 1, B = 1: off'
  decoys:
  - 'A = 1, B = 0: off'
  - 'A = 0, B = 1: on'
  reference_answer: When B is 1, NOT B is 0, so the lamp is off.
  difficulty: 2
---

## A number for every letter {#character-encoding}
<!-- locator: Idea 1 -->
<!-- concept: character-encoding -->
<!-- level: beginner -->

A phone cannot store the shape of an A. It stores a number. All phones share one long list, and in that list A is 65, B is 66, and C is 67.

So the word CAB is stored as 67, 65, 66. To show the word, the phone looks up each number and draws the shape that belongs to it.

There are numbers for small letters, for commas, for Chinese and Arabic writing, and for the little faces in your messages.

If the sender and the receiver use different lists, you see nonsense on the screen.

<!-- level: intermediate -->

**ASCII** is a code of 7 bits, so it has 128 entries. The capitals A to Z are 65 to 90, the small letters a to z are 97 to 122, and the digits "0" to "9" are 48 to 57. The *character* "5" is therefore stored as 53, not as 5.

**Unicode** aims to cover all the writing systems of the world. It gives each character a **code point**, such as 65 for A and 233 for é.

**UTF-8** turns code points into bytes. It uses 1 to 4 bytes for each. The 128 ASCII characters keep their single byte, so old ASCII text is valid UTF-8 already. An é takes two bytes: 195 and 169.

<!-- level: advanced -->

"One character" is less clear than it seems. An é can be the single code point 233, or a plain e followed by a combining accent. Both look the same, yet a simple comparison says they differ. Programs that compare text from several sources **normalise** it first. For the same reason, "the length of a text" may mean bytes, code points or the signs a reader sees.

UTF-8 is by far the most common encoding on the web, but not the only one. Inside JavaScript and Windows, text is mostly handled as UTF-16. If UTF-8 bytes are read with an older table called Latin-1, é turns into "Ã©". The bytes are unharmed. Only the wrong table was used.


## Two switches and a lamp {#switch-logic}
<!-- locator: Idea 2 -->
<!-- concept: switch-logic -->
<!-- level: beginner -->

A battery, a lamp and two switches.

Put the switches **one after the other** on the same wire. The lamp lights only if the first *and* the second are closed. Some machines are made like this: they run only while you press two buttons, so that both hands are safe.

Now put them **side by side**, each on its own path. The lamp lights if the first *or* the second is closed. Think of the stop buttons on a bus: any of them will do.

A third kind of switch *breaks* the path when pressed. The lamp is on when you do **not** press it.

<!-- level: intermediate -->

Write 1 for "closed" or "on", and 0 for "open" or "off". Then circuits become logic:

- Switches in **series** (one after the other): A **AND** B.
- Switches in **parallel** (side by side): A **OR** B. Both together are fine too.
- A **normally closed** switch, which opens when pressed: **NOT** A.

Larger conditions are built from these. "A AND (B OR C)" is switch A in series with a pair of parallel switches B and C.

A **truth table** lists the result for every setting. With $n$ switches it has $2^n$ rows, because each switch is one bit.

<!-- level: advanced -->

George Boole published an algebra of logic in the middle of the nineteenth century, long before anyone used it for circuits. Claude Shannon showed in a master's thesis of 1937 that the same algebra describes networks of switches and relays. Akira Nakashima in Japan and Victor Shestakov in the Soviet Union reached similar results on their own.

The gain is practical. "(A AND B) OR (A AND C)" needs four contacts. The algebra says it equals "A AND (B OR C)", which needs three. The model is an ideal, though. Real contacts bounce for some thousandths of a second when they close, so that one press may look like several.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Code, chapter 6 on logic with switches, and chapter 13 on the way from ASCII to Unicode.
- [Unicode: basic questions](https://www.unicode.org/faq/basic_q.html), from the Unicode Consortium.
