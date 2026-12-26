---
slug: read-it-sign-by-sign
title: Read it sign by sign
objectives:
- Choose the few facts that your code must remember while it reads a text
- Build a long text without copying it again and again
concepts:
- reading-by-state
- collect-then-join
exercises:
- key: reading-by-state-recall-1
  concept: reading-by-state
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Your code reads a text with a state. How does it read, and what is the state for?
  typed: true
  text: It reads one {{sign}} at a time. The state is a note with all you must know about the signs so {{far}}.
  decoys:
  - number
  - long
  accept:
  - - Sign
    - character
    - Character
    - symbol
    - char
  - - Far
  reference_answer: What the state leaves out can be forgotten.
  difficulty: 1
- key: reading-by-state-recall-2
  concept: reading-by-state
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You read the digits of 47 from left to right. The number so far is 4, and now the 7 comes. How do you
    get the new number?
  typed: true
  text: Take the old number times {{10}}, plus the new {{digit}}.
  decoys:
  - 7 times
  - letter
  accept:
  - []
  - - Digit
    - sign
    - '7'
    - figure
  reference_answer: 4 x 10 + 7 = 47. Each new digit moves the old ones one place to the left.
  difficulty: 1
- key: reading-by-state-apply-1
  concept: reading-by-state
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    This code forgets to set the number back after the hours. What does it print?

    ```python
    total = number = 0
    for sign in "1h5m":
        if sign == "h":
            total += number * 60
        elif sign == "m":
            total += number
        else:
            number *= 10
            number += int(sign)
    print(total)
    ```
  answer: 75
  tolerance: 0
  reference_answer: After the `h`, the number is still 1. So the 5 makes 15, and 60 + 15 = 75. The right answer
    is 65.
  difficulty: 2
- key: collect-then-join-recall-1
  concept: collect-then-join
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '`result = result + sign` runs in a long loop. Why can this be slow?'
  typed: true
  text: Python cannot change a text. So each `+` can {{copy}} the whole text so far.
  decoys:
  - sort
  - delete
  accept:
  - - Copy
    - recopy
    - duplicate
  reference_answer: '1 + 2 + 3 and so on: for 10,000 signs about 50 million copies.'
  difficulty: 1
- key: collect-then-join-recall-2
  concept: collect-then-join
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What is the safe way to build a long text from many small pieces?
  typed: true
  text: Collect the pieces in a {{list}}, and join them {{once}} at the end.
  decoys:
  - dictionary
  - sorted
  accept:
  - - List
  - - Once
    - one time
    - 1 time
  reference_answer: Then each piece is copied one time, when the text is made.
  difficulty: 1
- key: collect-then-join-apply-1
  concept: collect-then-join
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A text is built from 1,000 single signs. Say that each `+` copies all the signs that are already there.
    How many old signs are copied in all?
  answer: 499500
  tolerance: 0
  unit: signs
  reference_answer: The first `+` copies none, and the last one copies 999. 0 + 1 + 2 and so on up to 999 is 499,500.
  difficulty: 2
- key: reading-by-state-connect-1
  concept: reading-by-state
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Each whole number in a long text should become a single `#`. So `Room 12, bed 4` becomes `Room #, bed
    #`. What does your code keep while it reads?'
  options:
  - text: Whether the last sign was a digit, and a list of pieces
    correct: true
  - text: The list of pieces only, with a `#` for each digit
    note: Then `12` becomes `##`. The code must know if a number is going on.
  - text: The whole number so far, and a text that grows by `+`
    note: The value of the number is not needed, and each `+` can copy the text.
  reference_answer: One small state for the reading, and one list for the writing.
  difficulty: 3
- key: reading-by-state-do-1
  concept: reading-by-state
  kind: check
  dimension: application
  format: blanks
  prompt: Read `2h45m` sign by sign. The state is the total in minutes and the number so far. Complete the notes.
  text: |-
    After `h`: the total is {{120}}, and the number goes back to {{0}}.
    After `4` and `5`: the number is {{45}}.
    After `m`: the total is {{165}}.
  decoys:
  - '9'
  - '2'
  replies:
  - piece: '2'
    gap: 2
    note: The 2 has been used up. If it stays, the next digit makes 24 out of it.
  - piece: '9'
    gap: 3
    note: 4 comes first, so it stands for 40. Times 10, then plus 5.
  - piece: '2'
    gap: 1
    note: These are the hours. The total counts minutes.
  - piece: '45'
    gap: 4
    note: The two hours are in the total as well.
  reference_answer: 2 x 60 = 120, and 120 + 45 = 165.
  difficulty: 2
- key: reading-by-state-do-2
  concept: reading-by-state
  kind: check
  dimension: application
  format: fix
  prompt: A recorder writes down words, and a `-` for each second of silence. Count the words. `count_words("to--be-or")`
    must return `3`, but it returns `1`. Find the line and repair it.
  code: true
  lines:
  - 'def count_words(line):'
  - '    inside, words = False, 0'
  - '    for sign in line:'
  - '        if sign == "-":'
  - '            inside = True'
  - '        elif not inside:'
  - '            inside, words = True, words + 1'
  - '    return words'
  wrong: 4
  fix: '            inside = False'
  decoys:
  - '            words = words + 1'
  - '            words = 0'
  replies:
  - piece: '            words = words + 1'
    note: This counts the silent seconds, and two of them can stand side by side. For `"to--be-or"` it returns `4`.
  - piece: '            words = 0'
    note: The count is lost at each `-`. For `"to--be-or"` it returns `0`.
  reference_answer: 'The state is one fact: am I inside a word? A `-` says no, and only then can a new word begin.'
  difficulty: 2
- key: reading-by-state-do-3
  concept: reading-by-state
  kind: check
  dimension: application
  format: choice
  prompt: Your code has read `1h3`. The state is the total in minutes and the number so far. What may it forget
    now?
  options:
  - text: That the text began with a 1
    correct: true
  - text: The 3, because no letter has come after it yet
    note: The next digit or letter needs it. The number so far belongs to the state.
  - text: The 60 minutes, because the hours are done
    note: They are part of the result. Nobody would add them again later.
  reference_answer: 'The state is: total 60, number 3. The signs behind these two values are not needed any more.'
  difficulty: 2
- key: reading-by-state-solve-4
  concept: reading-by-state
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: '`add_up("12,5,30")` returns `47`. Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def add_up(text):'
  - '    total = number = 0'
  - '    for sign in text:'
  - '        if sign == ",": total, number = total + number, 0'
  - '        else: number = number * 10 + int(sign)'
  - '    return total + number'
  decoys:
  - '    return total'
  - '        else: number = number + int(sign)'
  replies:
  - piece: '    return total'
    note: No comma comes after the last number. For `"12,5,30"` this returns `17`.
  - piece: '        else: number = number + int(sign)'
    note: This makes 1 + 2 = 3 out of 12. For `"12,5,30"` it returns `11`.
  reference_answer: A comma ends a number, and so does the end of the text. That is why the last number is added
    after the loop.
  difficulty: 2
- key: reading-by-state-solve-5
  concept: reading-by-state
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: You read a text once, from left to right. Is a small state enough, or do you need a stack?
  groups:
    A small state:
    - Count the words in a line
    - Find out how often a digit follows a letter
    A stack:
    - Check brackets inside brackets, of three kinds
    - Open folders inside folders, and go back out again
  replies:
  - piece: Count the words in a line
    note: 'One fact is enough: am I inside a word?'
  - piece: Find out how often a digit follows a letter
    note: You need the sign before this one, and a count.
  - piece: Check brackets inside brackets, of three kinds
    note: Each open bracket waits for its own partner. There can be any number of them.
  - piece: Open folders inside folders, and go back out again
    note: To go back, you must know all the folders you came through.
  reference_answer: Ask if the note stays small however long the text is. If things wait inside each other, it does
    not.
  difficulty: 3
- key: reading-by-state-solve-6
  concept: reading-by-state
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A drink costs 4 euros. The machine takes coins of 1 and 2 euros, one after the other. What must it remember
    about the coins so far?
  options:
  - text: How much money they are together
    correct: true
  - text: Each coin, in the order in which it came
    note: '1 and 2, or 2 and 1: the machine does the same next. The order is not needed.'
  - text: Only the last coin
    note: A 2 can be the first coin or the one that completes the 4 euros.
  reference_answer: The sum is the state. Two rows of coins with the same sum need not be told apart.
  difficulty: 3
- key: collect-then-join-do-1
  concept: collect-then-join
  kind: check
  dimension: application
  format: sort
  prompt: What does each line do with the things that are already there?
  groups:
    Copies all of them:
    - '`line = line + sign`'
    - '`names = names + [name]`'
    - '`text = "-" + text`'
    Leaves them alone:
    - '`parts.append(sign)`'
    - '`count = count + 1`'
  replies:
  - piece: '`line = line + sign`'
    note: A text cannot be changed, so a new one is made from the old one.
  - piece: '`names = names + [name]`'
    note: '`+` makes a new list. `append` would add to the old one.'
  - piece: '`text = "-" + text`'
    note: The new sign stands at the front, but the rest is copied all the same.
  - piece: '`parts.append(sign)`'
    note: The list grows by one piece. The others stay where they are.
  - piece: '`count = count + 1`'
    note: There is only one number, and a new one takes its place.
  reference_answer: In a long loop, the first kind of line is the one to look for.
  difficulty: 2
- key: collect-then-join-do-2
  concept: collect-then-join
  kind: check
  dimension: application
  format: order
  prompt: '`first_letters("very long word")` returns `"VLW"`. Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def first_letters(line):'
  - '    parts = []'
  - '    for word in line.split():'
  - '        parts.append(word[0].upper())'
  - '    return "".join(parts)'
  decoys:
  - '    return parts'
  - '        parts = [word[0].upper()]'
  replies:
  - piece: '    return parts'
    note: The pieces are ready, but they are still a list. For `"very long word"` this returns `['V', 'L', 'W']`.
  - piece: '        parts = [word[0].upper()]'
    note: This begins a new list for each word. For `"very long word"` only `'W'` is left.
  reference_answer: Empty list, collect in the loop, join once after it.
  difficulty: 2
- key: collect-then-join-do-3
  concept: collect-then-join
  kind: check
  dimension: application
  format: fix
  prompt: '`price_line([3, 12, 5])` must return `"3, 12, 5"`, but it stops with a `TypeError`. Find the line and
    repair it.'
  code: true
  lines:
  - 'def price_line(prices):'
  - '    parts = []'
  - '    for price in prices:'
  - '        parts.append(price)'
  - '    return ", ".join(parts)'
  wrong: 3
  fix: '        parts.append(str(price))'
  decoys:
  - '        parts.append(str(price) + ", ")'
  - '        parts.append(str(prices))'
  replies:
  - piece: '        parts.append(str(price) + ", ")'
    note: '`join` puts the commas in already. For `[3, 12, 5]` this returns `''3, , 12, , 5, ''`.'
  - piece: '        parts.append(str(prices))'
    note: This is the whole list, three times. For `[3, 12, 5]` it returns `'[3, 12, 5], [3, 12, 5], [3, 12, 5]'`.
  reference_answer: '`join` takes only texts. So each number must become a text before it goes into the list.'
  difficulty: 2
- key: collect-then-join-solve-4
  concept: collect-then-join
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A `-` is a second of silence. `tidy("--to---be")` returns `"to-be"`: one `-` between words, and none
    at the start. The line does not end with a `-`. Complete the code.'
  code: true
  text: |-
    def tidy(line):
        parts, before = [], {{"-"}}
        for sign in line:
            if sign != "-" or before != "-":
                {{parts.append(sign)}}
            {{before = sign}}
        return "".join(parts)
  decoys:
  - '""'
  - before = before + sign
  replies:
  - piece: '""'
    gap: 1
    note: Then the first `-` of the line is kept. For `"--to---be"` this returns `'-to-be'`.
  - piece: before = before + sign
    gap: 3
    note: You need only the last sign, not all of them. For `"--to---be"` this returns `'-to---be'`.
  reference_answer: The state is the sign before this one. The list holds the pieces, and `join` runs once.
  difficulty: 2
- key: collect-then-join-solve-5
  concept: collect-then-join
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Three loops go through a long text. Each of them handles every sign. Which one is still slow?
  options:
  - text: It appends each sign to a list, and joins in each round
    correct: true
  - text: It appends each sign to a list, and joins after the loop
    note: Each sign is copied one time, at the end.
  - text: It adds 1 to a counter whenever a sign is a space
    note: No text is built at all.
  reference_answer: '`join` copies everything that is in the list. In each round, that is the old trap in a new
    coat.'
  difficulty: 3
- key: collect-then-join-solve-6
  concept: collect-then-join
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: You write a report, one page each evening. After each page, you print the whole report again from page
    1. How many pages have you printed after 20 evenings?
  answer: 210
  tolerance: 0
  unit: pages
  reference_answer: 1 + 2 + 3 and so on up to 20 is 210. If you print once at the end, it is 20 pages.
  difficulty: 3
---

## Remember only where you are {#reading-by-state}
<!-- locator: Idea 1 -->
<!-- concept: reading-by-state -->
<!-- level: beginner -->

A video is `3h20m` long. How many minutes is that? Sam reads one sign after the other and keeps two notes: the **total** in minutes, and the **number so far**.

- `3` is a digit: the number so far is 3.
- `h` says that these were hours: the total is 3 x 60 = 180. The number goes back to 0.
- `2`: the number is 2.
- `0`: the number is 2 **times 10, plus** 0. That is 20.
- `m`: the total is 180 + 20 = 200.

These two notes are the **state**: all that Sam needs to know about the signs so far. The signs themselves can be forgotten.

A cook does this too, with one finger on the line of the recipe. But for brackets inside brackets, one finger is not enough.

<!-- level: intermediate -->

How many minutes are `3h20m`? Read one sign at a time:

```python
def minutes(text):
    total = number = 0
    for sign in text:
        if sign == "h":
            total += number * 60
            number = 0
        elif sign == "m":
            total += number
            number = 0
        else:
            number *= 10
            number += int(sign)
    return total
```

After `3h2`, `total` is 180 and `number` is 2. The next digit, 0, makes 2 x 10 + 0 = 20. The letter `m` adds it: 200.

`total` and `number` are the **state**: a small note with all you need to know about the signs so far. Each letter uses up the number, so `number` goes back to 0.

It is a finger on the line of a recipe. But for brackets inside brackets, one finger is not enough. You need a stack.

<!-- level: advanced -->

To find the state, ask: "If I could not look back, what would I have to know here?" Leave out everything else.

Three places where such code breaks:

- **The state is not set back.** Then the 3 hours are still in the number when the minutes come.
- **The text ends in the middle.** In `12,5,30` no comma follows the 30. Act once more after the loop.
- **A sign that you did not expect.** A space, a capital `H`, a minus. Ask Mia what may come.

**Cost:** one look at each sign, so O(n). The memory does not grow with the text.

If the state can take only a few values, such as "inside a word" and "outside", people call the reader a **finite-state machine**.


## Thread first, tie once {#collect-then-join}
<!-- locator: Idea 2 -->
<!-- concept: collect-then-join -->
<!-- level: beginner -->

Ben wants to hide each digit of a long letter behind a star. His code begins with an empty text and says for each sign: `result = result + sign`.

That looks harmless. But Python cannot change a text. So each `+` can **copy** the whole text so far, to make a new one that is one sign longer. For 10,000 signs, that is about 50 million copied signs.

Sam **collects** the pieces in a **list**. A list can grow without starting again. At the end, Sam **joins** all pieces **once**. That copies 10,000 signs.

It is like a chain of beads: thread them all, then tie the string once. But Python sometimes avoids the copy by itself. So Ben's code may be fast on your computer. Do not count on it.

<!-- level: intermediate -->

Hide each digit of a text behind a star:

```python
def hide_digits(text):
    parts = []
    for sign in text:
        if sign.isdigit():
            parts.append("*")
        else:
            parts.append(sign)
    return "".join(parts)
```

Why not `result = result + sign`? A text in Python cannot be changed. So each `+` can copy the whole text so far. For 10,000 signs these are 1 + 2 + 3 and so on, about 50 million.

**Collect the pieces in a list, and join them once at the end.** That copies each sign once: 10,000. The text before `.join` goes between the pieces, and all pieces must be texts.

It is like beads: thread them all, then tie the string once. But Python sometimes avoids the copy by itself, so the slow way may look fast when you try it. Do not count on it.

<!-- level: advanced -->

`join` first adds up the lengths of the pieces, then makes one text and fills it. So the cost is the length of the result.

- **Something between the pieces:** `", ".join(names)` puts a comma only *between* names. That saves an `if` for the last one.
- **Texts only:** `join` stops with a `TypeError` if a piece is a number. Turn it into a text with `str` first.
- **The same trap in lists:** `items = items + [x]` copies the whole list. `items.append(x)` does not.

What about `result += sign`? It is the same trap. Some versions of Python notice that nobody else uses the old text and make it longer in place. In a round, say: "I collect and join, so I need not rely on that."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Finite-state machine](https://en.wikipedia.org/wiki/Finite-state_machine), on Wikipedia: machines that remember only which of a few states they are in.
- [What is the most efficient way to concatenate many strings together?](https://docs.python.org/3/faq/programming.html#what-is-the-most-efficient-way-to-concatenate-many-strings-together), in the Python documentation: collect the pieces, then join.
- The lessons "Nested boxes" and "Pause and go on" in [Code Patterns](/pathways/code-patterns): texts for which one note is not enough, so that you need a stack.
