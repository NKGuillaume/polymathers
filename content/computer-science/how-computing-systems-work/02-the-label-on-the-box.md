---
slug: the-label-on-the-box
title: The label on the box
objectives:
- Read one byte as a number and as a letter
- Explain why text can look wrong although no byte has changed
- Say where the label of some data is kept
concepts:
- character-encoding
exercises:
- key: character-encoding-do-1
  concept: character-encoding
  kind: check
  dimension: comprehension
  format: choice
  prompt: Another box has the number 12, and its label says "room". What does the helper do with it?
  options:
  - text: Look at line 12 of the packing list
    note: The label "list" would ask for that.
  - text: Count 12 things in the box
    note: The label "count" would mean that.
  - text: Carry it to room 12
    correct: true
  reference_answer: The number alone would allow all three. The label decides which reading is right.
  difficulty: 1
- key: character-encoding-do-2
  concept: character-encoding
  kind: check
  dimension: application
  format: blanks
  prompt: 'In the shared list, the capital letters follow each other: A is 65, B is 66, C is 67. The places of a byte
    are worth 128, 64, 32, 16, 8, 4, 2 and 1.'
  text: 'As a number, the byte 01000100 is {{68}}.


    As text, it is the letter {{D}}.


    The next letter in the alphabet is stored as the byte {{01000101}}.'
  decoys:
  - '4'
  - C
  - '01001000'
  replies:
  - piece: '4'
    gap: 1
    note: The 1 on the left side counts too. It is in the place 64.
  - piece: C
    gap: 2
    note: C is 67 in the list.
  - piece: '01001000'
    gap: 3
    note: This is 64 + 8 = 72. You need the number that comes right after 68.
  reference_answer: 64 + 4 = 68, and three steps after A comes D. The letter E is 69, which is 64 + 4 + 1.
  difficulty: 2
- key: character-encoding-do-3
  concept: character-encoding
  kind: check
  dimension: application
  format: order
  prompt: Ana sends the letter H to Ben. In the shared list, H is number 72. Put the steps in order. One piece does
    not belong.
  items:
  - Ana's phone looks up H in the list and finds 72.
  - It writes 72 as the byte 01001000.
  - The byte travels to Ben's phone.
  - Ben's phone reads the byte as the number 72.
  - It looks up 72 in the list and draws an H.
  decoys:
  - Ana's phone sends a small picture of the letter.
  replies:
  - piece: Ana's phone sends a small picture of the letter.
    note: Only the byte travels. Ben's phone draws the H itself, perhaps in another shape than Ana's.
  reference_answer: Both phones use the same list. That is why a number is enough.
  difficulty: 2
- key: character-encoding-do-4
  concept: character-encoding
  kind: check
  dimension: application
  format: choice
  prompt: You open a text file. Wherever é should be, you see Ã©. What do you try first?
  options:
  - text: Replace each Ã© by é and save the file
    note: That changes the stored bytes. If the file was fine, you damage it, and other letters such as ü still look
      wrong.
  - text: Open it again with another encoding
    correct: true
  - text: Ask for the file again, as it was damaged on the way
    note: You would get the same bytes and see the same two characters.
  reference_answer: The two bytes of é have been read as two characters. The bytes are fine, and the reader used the
    wrong label.
  difficulty: 2
- key: character-encoding-recall-1
  concept: character-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: A computer stores each character as a {{number}}. The agreement on how characters become numbers and bytes
    is called an {{encoding}}.
  typed: true
  accept:
  - - Number
    - code
    - numeric code
    - integer
  - - Encoding
    - character encoding
    - encoding scheme
  reference_answer: Memory holds only numbers. The encoding, for example UTF-8, says which character a number stands
    for and how it is written in bytes.
  difficulty: 1
- key: character-encoding-apply-1
  concept: character-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program stores the age of a customer, 72, in one byte. Another program reads this byte as text. In the
    list, A is 65, and the capital letters follow in order. What does the second program show?
  options:
  - text: '72'
    note: It would show 72 if it read the byte as a number.
  - text: H
    correct: true
  - text: An error message
    note: 72 is a normal line of the list. The program has no reason to complain.
  reference_answer: 72 is 7 steps after 65, and 7 steps after A comes H. The byte is right, but the program reads
    it with the wrong label.
  difficulty: 2
- key: character-encoding-apply-2
  concept: character-encoding
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: fix
  prompt: Visitors of a web page see MÃ¼nchen in place of München. The list follows the page from the database to
    the screen. Find the place that has to change, and repair it.
  lines:
  - The database holds the city name as UTF-8 bytes.
  - The server sends these bytes without a change.
  - 'The server adds the note: charset=iso-8859-1.'
  - The browser reads the bytes as the note says.
  fix: 'The server adds the note: charset=utf-8.'
  decoys:
  - 'The server adds the note: charset=ascii.'
  - 'The server adds the note: language=de.'
  replies:
  - piece: 'The server adds the note: charset=ascii.'
    note: ASCII has only 128 characters, and ü is not one of them.
  - piece: 'The server adds the note: language=de.'
    note: The language does not say how the bytes become characters. The browser still has the wrong label.
  reference_answer: The bytes are UTF-8, but the note says iso-8859-1, another name for Latin-1. So each of the two
    bytes of ü is shown as a character of its own.
  difficulty: 3
  wrong: 2
- key: character-encoding-distinguish-1
  concept: character-encoding
  kind: end_check
  stage: distinguish
  setting: review
  dimension: analysis
  format: choice
  prompt: 'A colleague writes: "Our notes about customers are safe from readers. We save them as UTF-8 bytes, not
    as letters." What do you answer?'
  options:
  - text: Any text editor can turn the bytes back.
    correct: true
  - text: That is true for é, but not for A.
    note: Both can be read. UTF-8 is a public list for all characters.
  - text: That is true if nobody knows the file name.
    note: A hidden name does not change what is in the file. Whoever finds it can read it.
  reference_answer: 'An encoding is public, and everybody is meant to undo it. Encryption is different: it needs a
    secret key to get the text back.'
  difficulty: 3
- key: character-encoding-transfer-1
  concept: character-encoding
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A weather station sends the number 30 to an app. Last week, a new station was added that measures in Fahrenheit.
    The app cannot tell the two apart. Which change solves this?
  options:
  - text: Send each number twice
    note: Then the app gets 30 and 30. It still does not know which 30 it is.
  - text: Send one more digit, as in 30.0
    note: The number is more exact now, but its meaning is still open.
  - text: Send the unit with each number
    correct: true
  reference_answer: 30 degrees Celsius is a hot day, and 30 degrees Fahrenheit is just below freezing. As with a byte,
    the number does not say how to read it, so a label has to travel with it.
  difficulty: 3
- key: character-encoding-transfer-2
  concept: character-encoding
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: In printed music, a sign called a clef stands at the start of each line. A dot on the middle line is the
    note B with a treble clef, and the note D with a bass clef. Compare this with a text file. What does the clef
    correspond to?
  options:
  - text: To the bytes of the file
    note: The bytes are like the dots on the lines. They stay the same.
  - text: To the encoding of the file
    correct: true
  - text: To the letters on the screen
    note: The letters are what the reader gets in the end, like the notes that are played.
  reference_answer: The dots do not change, but the clef says how to read them. With the wrong clef, a pianist plays
    wrong notes from a perfect sheet.
  difficulty: 4
- key: character-encoding-connect-1
  concept: character-encoding
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: The byte 01001010 lies in memory. The places are worth 128, 64, 32, 16, 8, 4, 2 and 1. In the list for text,
    A is 65, and the capital letters follow in order.
  text: 'A program that expects a number shows {{74}}.


    A program that expects text shows {{J}}.


    A list that uses exactly one byte for each character has room for {{256}} characters. That is far too few for
    all the scripts of the world.'
  decoys:
  - '42'
  - K
  - '255'
  replies:
  - piece: '42'
    gap: 1
    note: '42 is 32 + 8 + 2. Look again at the second bit from the left: which place is it in?'
  - piece: K
    gap: 2
    note: K is one letter too far. Count from A, which is 65.
  - piece: '255'
    gap: 3
    note: 255 is the largest number in a byte. The pattern for zero counts too.
  reference_answer: 64 + 8 + 2 = 74, and 9 steps after A comes J. 8 bits have 256 patterns. That is why UTF-8 uses
    more than one byte for most characters.
  difficulty: 3
---

## A number on a box, and a label {#character-encoding}
<!-- locator: Idea 1 -->
<!-- concept: character-encoding -->
<!-- level: beginner -->

Two friends move house. They write a number on each box, and next to it a label that says how to read the number.

A helper picks up a box with the number 65:

- If the label says "count", there are 65 things in the box.
- If the label says "list", the helper looks at line 65 of the packing list. It says "desk lamp".

The 65 looks the same both times. Only the label is different.

A computer stores letters like this. In memory, there are only numbers. For text, there is a shared list, and on line 65 of that list is the letter A.

<!-- level: intermediate -->

The byte **01000001** lies in memory. The places 64 and 1 are used, so as a number it is 65.

A program that expects *text* goes one step further. It looks up 65 in the shared list:

| number | character |
|---|---|
| 65 | A |
| 66 | B |
| 97 | a |

So the screen shows A. The byte has not changed.

The label is not in the byte. It is in the program, or in a note that travels with the data. A web server, for example, can send the note `charset=utf-8` before the page.

The agreement on how characters become numbers and bytes is an **encoding**. The writer and the reader must use the same one.

<!-- level: advanced -->

**One character, several bytes.** The encoding UTF-8 uses one byte for each of the first 128 characters, and two to four bytes for all others. The letter é becomes two bytes, 195 and 169. The older encoding Latin-1 has one byte for each character, so it reads the same two bytes as Ã and ©.

**A label is needed.** The same bytes are often allowed in several encodings. Without a label, a program can only guess.

**Where the picture breaks down:** a helper would notice that 65 desk lamps do not fit into one box. A program does not notice. It shows nonsense, often without an error.

The idea returns in the pathway **Designing Data-Intensive Applications**, where old and new programs have to read the same stored bytes.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The pathway [How Computers Work](/pathways/how-computers-work) goes on from here with letters, bytes and the way from switches to words. For data that programs store and send to each other, go on to [Designing Data-Intensive Applications](/pathways/data-intensive-applications).

- [Character encodings for beginners](https://www.w3.org/International/questions/qa-what-is-encoding), a short page by the World Wide Web Consortium.
- [Unicode guide](https://docs.python.org/3/howto/unicode.html) in the Python documentation, with small examples to try.
