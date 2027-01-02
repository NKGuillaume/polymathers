---
slug: hcw-buffer-overflows
title: Buffer overflows
objectives:
- Work out which neighbour an oversized input overwrites
- Put the missing check where the input arrives
concepts:
- hcw-buffer
exercises:
- key: where-do-they-land
  concept: hcw-buffer
  kind: check
  dimension: application
  format: steps
  solved:
  - Number the places from 0. Which letter lands at place 8?
  - Places 0 to 7 belong to the name. Everything from place 8 on belongs to somebody else.
  - 'Smaller case: 3 places, 5 letters. Letters 4 and 5 land next door.'
  parts:
  - kind: number
    ask: How many letters don’t fit?
    right: 2
    slips:
    - t: 0
      note: 'Count them: M, a, x, i, m, i, l, i, a, n.'
    - t: 10
      note: That’s all of them.
    reply: 10 letters, 8 places.
  - kind: choice
    ask: Where does the ninth letter land?
    right:
    - In `lives`
    wrong:
    - t: It’s cut off
      note: Only if somebody wrote a check. Nobody did.
    - t: In the first place, over the M
      note: Nothing makes it turn back. It just goes on.
    reply: Place 8 is right behind the name.
  - kind: number
    ask: The ninth letter is an “a”, which is stored as 97. How many lives does the player have now?
    right: 97
    slips:
    - t: 3
      note: That was before. The place has been overwritten.
    reply: The same byte, read as a number. And the “n”, 110, is now the level.
  prompt: A game keeps 8 places for a name. Right behind them are `lives` (1 place) and `level` (1 place). Somebody
    types `Maximilian`.
  reference_answer: The name runs on into its neighbours.
  difficulty: 2
- key: where-do-they-land-2
  concept: hcw-buffer
  kind: check
  dimension: application
  format: steps
  solved:
  - Number the places from 0. Which letter lands at place 8?
  - Places 0 to 7 belong to the name. Everything from place 8 on belongs to somebody else.
  - 'Smaller case: 3 places, 5 letters. Letters 4 and 5 land next door.'
  parts:
  - kind: number
    ask: How many characters don’t fit?
    right: 1
    slips:
    - t: 0
      note: 'Count them: P, E, N, -, 2, 2, B.'
    - t: 7
      note: That’s all of them.
    reply: 7 characters, 6 places.
  - kind: choice
    ask: Where does the seventh character land?
    right:
    - In `discount`
    wrong:
    - t: It’s cut off
      note: Only if somebody wrote a check. Nobody did.
    - t: In the first place, over the P
      note: Nothing makes it turn back. It just goes on.
    reply: Place 6 is right behind the code.
  - kind: number
    ask: It is a “B”, which is stored as 66. What discount, in percent, does the customer get?
    right: 66
    slips:
    - t: 0
      note: That was before. The place has been overwritten.
    reply: The same byte, read as a number.
  prompt: A till keeps 6 places for a product code. Right behind them is `discount` (1 place). Somebody scans `PEN-22B`.
  reference_answer: The code runs on into its neighbour.
  difficulty: 2
  case_of: where-do-they-land
- key: the-missing-check
  concept: hcw-buffer
  kind: check
  dimension: application
  format: steps
  code:
  - char name[8];
  - for (i = 0; i < length; i++)
  - '  name[i] = input[i];'
  solved:
  - Who decides how many letters are copied? Here, it’s whoever types them.
  - Compare the length with the room **before** you copy.
  - 'Smaller case: room for 4, input “Anna”. Is 4 > 4? No, so it’s copied.'
  parts:
  - kind: number
    ask: Ana types “Ana”. How many places are written?
    right: 3
    slips:
    - t: 8
      note: Only as many as there are letters.
    reply: Three letters, three places. All is well.
  - kind: choice
    ask: The input has 5,000 letters. What does the loop do?
    right:
    - It writes 5,000 places, whatever they belong to
    wrong:
    - t: It stops after 8, since `name` has 8 places
      note: Nothing in the loop mentions the 8.
    - t: It asks for a shorter name
      note: Nobody wrote that.
    reply: The loop trusts the sender.
  - kind: fix
    ask: Add a line in front of the loop.
    text: if ({{length > 8}}) return TOO_LONG;
    tiles:
    - t: length > 5000
      note: Everything from 9 to 5,000 still gets through.
    - t: length == 8
      note: That refuses only names that just fit.
    reply: Now the room decides, and not the sender.
  prompt: This copies a name into 8 places, one letter after the other.
  reference_answer: Check the length against the room, before the first letter is written.
  difficulty: 2
- key: the-missing-check-2
  concept: hcw-buffer
  kind: check
  dimension: application
  format: steps
  code:
  - char temp[4];
  - for (i = 0; i < length; i++)
  - '  temp[i] = input[i];'
  solved:
  - Who decides how many letters are copied? Here, it’s whoever types them.
  - Compare the length with the room **before** you copy.
  - 'Smaller case: room for 4, input “Anna”. Is 4 > 4? No, so it’s copied.'
  parts:
  - kind: number
    ask: The sensor sends “21”. How many places are written?
    right: 2
    slips:
    - t: 4
      note: Only as many as there are digits.
    reply: Two digits, two places. All is well.
  - kind: choice
    ask: A broken sensor sends 300 digits. What does the loop do?
    right:
    - It writes 300 places, whatever they belong to
    wrong:
    - t: It stops after 4, since `temp` has 4 places
      note: Nothing in the loop mentions the 4.
    - t: It rounds the reading
      note: Nobody wrote that.
    reply: The loop trusts the sensor.
  - kind: fix
    ask: Add a line in front of the loop.
    text: if ({{length > 4}}) return TOO_LONG;
    tiles:
    - t: length > 300
      note: Everything from 5 to 300 still gets through.
    - t: length == 4
      note: That refuses only readings that just fit.
    reply: Now the room decides, and not the sensor.
  prompt: This copies a temperature reading into 4 places, one digit after the other.
  reference_answer: Check the length against the room, before the first digit is written.
  difficulty: 2
  case_of: the-missing-check
- key: what-does-the-language-do
  concept: hcw-buffer
  kind: check
  dimension: application
  format: sort
  groups:
    Is refused:
    - 'Python: `names[20] = "x"`'
    - 'Java: `names[20] = "x"`'
    May be written somewhere:
    - 'C: `name[20] = ''x''`'
  replies:
  - piece: 'C: `name[20] = ''x''`'
    note: It works out an address and writes there. Nobody checks whose it is.
  prompt: A program writes to place 20 of a list with 8 places. What happens?
  reference_answer: Python and Java compare each position with the length. C leaves it to you, and it’s faster for
    it.
  difficulty: 2
- key: what-does-the-language-do-2
  concept: hcw-buffer
  kind: check
  dimension: application
  format: sort
  groups:
    Is refused:
    - 'Python: `prices[9]`'
    - 'Rust: `prices[9]`'
    May touch a neighbour:
    - 'C: `prices[9]`'
  replies:
  - piece: 'C: `prices[9]`'
    note: You get some number, and it looks like a price.
  prompt: A program reads or writes outside a list with 5 places. What happens?
  reference_answer: Python and Rust check at the moment of access. C works out the address and takes what’s there.
  difficulty: 2
  case_of: what-does-the-language-do
- key: buf-recall-1
  concept: hcw-buffer
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: The room decides, and not the sender.
  difficulty: 1
  text: A buffer is a stretch of memory with a fixed {{size}}. If you write more than fits, the rest lands in the
    {{neighbours}}. So compare the {{length}} before you copy.
  decoys:
  - name
  - trash
  - time
- key: buf-recall-2
  concept: hcw-buffer
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A buffer has 16 places. An input has 20 letters and is copied without a check. How many places that belong
    to something else are overwritten?
  reference_answer: 20 − 16.
  difficulty: 1
  answer: 4
  tolerance: 0
  unit: places
- key: buf-apply-1
  concept: hcw-buffer
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This reads a city into 12 places. One line lets one letter too many in. Find it and repair it.
  reference_answer: With 13 letters, the last one lands next door.
  difficulty: 2
  code: true
  lines:
  - char city[12];
  - if (length > 13) return TOO_LONG;
  - copy(city, input, length);
  wrong: 1
  fix: if (length > 12) return TOO_LONG;
  decoys:
  - if (length < 12) return TOO_LONG;
  - if (length > 20) return TOO_LONG;
  replies:
  - piece: if (length < 12) return TOO_LONG;
    note: That refuses the short names and lets the long ones in.
  - piece: if (length > 20) return TOO_LONG;
    note: Now it lets in up to 20 letters.
- key: buf-apply-2
  concept: hcw-buffer
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A player enters a long name, and suddenly the **score** is wrong, although no line of code changes it
    there. Where do you look first?
  reference_answer: The damage shows up at the neighbour, often much later. So ask what lies in front of it in memory.
  difficulty: 2
  options:
  - text: At the line that copies the name
    correct: true
  - text: At the line that shows the score
    note: It shows what’s in memory. Who changed that?
  - text: At the line that adds up the score
    note: Without a long name, it adds up correctly.
- key: buf-distinguish-1
  concept: hcw-buffer
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Program A reads memory that was already given back. Program B writes 10 letters into 8 places. Both read
    or write the wrong memory. What would **not** repair B?
  reference_answer: A has the right place at the wrong time. B has the wrong place at any time.
  difficulty: 3
  options:
  - text: Giving the memory back later
    correct: true
  - text: Checking the length first
    note: That’s exactly what B is missing.
  - text: Keeping room for 10 letters
    note: It would help for this input, though not for the next one.
- key: buf-transfer-1
  concept: hcw-buffer
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: A paper form has boxes for a name, and right next to them the box “Discount, filled in by staff”. Which
    rules keep a long name out of that box?
  reference_answer: The rule has to stop any name, and not only the ones you’ve thought of.
  difficulty: 3
  groups:
    Keeps it out:
    - Stop at the last box of the name
    - Hand back forms with a name that is too long
    Doesn’t:
    - Ask people to write clearly
    - Print ten more boxes for the name
  replies:
  - piece: Print ten more boxes for the name
    note: Until somebody comes with an even longer one.
---

## Too long a name {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-buffer -->
<!-- short -->

<!-- figure: 1 -->

### Type longer names
<!-- figure: 2 -->

### The number nobody asks for
<!-- figure: 3 -->

<!-- task: where-do-they-land -->

<!-- task: the-missing-check -->

## More than a wrong score {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-buffer -->
<!-- short -->

### Where to go next
<!-- figure: 4 -->

<!-- task: what-does-the-language-do -->

### Tell a friend
If you pour ten glasses of water into a jug for eight, two of them end up on the table. What was lying on the table?

Next puzzle: you’ve seen all the parts. A program is slow, then it crashes. Where do you start?

## How a buffer overflows {#full-1}
<!-- locator: Full text -->

A buffer is a row of places in memory with a fixed size. In C, `name[i]` means: take the address of `name`, go i places further. Whether that place still belongs to `name` isn’t checked.

```c
char name[8];
for (i = 0; i < length; i++)
  name[i] = input[i];
```

If `length` is 10, the last two letters land in whatever lies behind the name. In what order the compiler puts things there isn’t fixed, so the same mistake can do different damage on another computer. Sometimes nothing seems to happen at all.

Texts in C also end with a zero byte. So room for 8 places means at most 7 letters if the text is used as a C string.

## Why it’s a security hole {#full-2}
<!-- locator: Full text -->

On the stack, the address to return to can be within reach. If an attacker overwrites it, the program goes on wherever they want. The Morris worm of 1988 spread this way, among others.

Since then, hurdles have been added. Compilers place a secret value in front of the return address and check it. Systems mark the stack as not executable and shuffle the addresses. These make an attack harder, but they don’t remove the mistake.

Reading too far is dangerous as well. The Heartbleed bug of 2014 made servers send back up to 64 KB of memory that nobody should have seen, because they trusted a length sent by the visitor.

The repair is always the same: compare the length with the room. Languages such as Python, Java and Rust do it at each access.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Smashing the Stack in the 21st Century](https://thesquareplanet.com/blog/smashing-the-stack-21st-century/) shows in detail what happens, with today’s hurdles.
- [CWE-787: Out-of-bounds Write](https://cwe.mitre.org/data/definitions/787.html) is the official entry for this mistake, with examples.
