---
slug: hcw-link-errors
title: When linking fails
objectives:
- Tell from a message which file is missing or there twice
- Say what a declaration promises and what a definition delivers
concepts:
- hcw-symbols
exercises:
- key: which-step-complains
  concept: hcw-symbols
  kind: check
  dimension: application
  format: sort
  groups:
    Compiling:
    - A missing semicolon
    - Text given to `int area(int w, int h);`
    Linking:
    - '`area` is called, but no file contains it'
    - Two files both contain a function `area`
    Neither:
    - '`area` adds instead of multiplying'
  replies:
  - piece: '`area` is called, but no file contains it'
    note: Inside its own file, the call looks fine. Only the linker sees that nobody has it.
  - piece: '`area` adds instead of multiplying'
    note: A correct program for the wrong task. Only a test finds that.
  - piece: A missing semicolon
    note: One look at this one file is enough.
  prompt: Three files are compiled one by one and then linked. Which step notices each mistake?
  reference_answer: The compiler sees one file. The linker sees only names. Nobody knows what you meant.
  difficulty: 2
- key: which-step-complains-2
  concept: hcw-symbols
  kind: check
  dimension: application
  format: sort
  groups:
    Compiling:
    - A bracket is never closed
    - A variable is used that nobody announced
    Linking:
    - The file with `save` was forgotten
    - '`save` is spelled `Save` where it is written'
    Neither:
    - '`save` writes to the wrong folder'
  replies:
  - piece: '`save` is spelled `Save` where it is written'
    note: To the linker, those are two different names, and one of them is missing.
  - piece: '`save` writes to the wrong folder'
    note: Names and grammar are fine. Only a test finds that.
  prompt: Two files are compiled one by one and then linked. Which step notices each mistake?
  reference_answer: The compiler sees one file. The linker sees only names. Nobody knows what you meant.
  difficulty: 2
  case_of: which-step-complains
- key: undefined-reference
  concept: hcw-symbols
  kind: check
  dimension: application
  format: steps
  solved:
  - '“undefined reference” means: somebody needs this name, and nobody has it.'
  - A header only announces a function. Which file has its body?
  - 'Smaller case: a cookbook says “see page 90”, and page 90 is missing.'
  parts:
  - kind: choice
    ask: What does `shape.h` contain?
    right:
    - Only an announcement of `area`
    wrong:
    - t: The whole function `area`
      note: Then nothing would be missing.
    - t: The compiled `shape.c`
      note: A header is plain text for the compiler.
    reply: '`int area(int w, int h);` says what it looks like, and not what it does.'
  - kind: fix
    ask: Repair the command.
    text: gcc main.c {{shape.c}} -o app
    tiles:
    - t: shape.h
      note: It’s in there already, through `#include`. It has no body of the function.
    - t: area
      note: That’s a name inside a file, and not a file.
    reply: Now one of the pieces contains `area`.
  - kind: choice
    ask: A colleague copies the whole function into `shape.h` instead, and two files include it. What does the linker
      say?
    right:
    - '`area` is there twice'
    wrong:
    - t: Nothing, since both copies are the same
      note: It doesn’t compare them. Which one should it take?
    - t: '`area` is missing'
      note: Now there’s one too many.
    reply: “multiple definition of `area`”. Each file that includes the header brings its own copy.
  prompt: 'You run `gcc main.c -o app` and get: “undefined reference to `area`”. `main.c` contains `#include "shape.h"`
    and calls `area(3, 4)`. The function itself is in `shape.c`.'
  reference_answer: Announce it in the header, write it once in one file, and give that file to the linker.
  difficulty: 2
- key: undefined-reference-2
  concept: hcw-symbols
  kind: check
  dimension: application
  format: steps
  solved:
  - '“undefined reference” means: somebody needs this name, and nobody has it.'
  - A header only announces a function. Which file has its body?
  - 'Smaller case: a cookbook says “see page 90”, and page 90 is missing.'
  parts:
  - kind: choice
    ask: The compiler accepted the call `roll(6)`. Why?
    right:
    - The header says that `roll` takes a number
    wrong:
    - t: It looked into `dice.c`
      note: It sees only `game.c` and what that includes.
    - t: It doesn’t check calls at all
      note: 'It does: `roll("six")` would get at least a warning.'
    reply: An announcement is enough for the compiler.
  - kind: fix
    ask: Repair the command.
    text: gcc game.c {{dice.c}} -o game
    tiles:
    - t: dice.h
      note: It’s in there already, through `#include`. It has no body of the function.
    - t: roll
      note: That’s a name inside a file, and not a file.
    reply: Now one of the pieces contains `roll`.
  - kind: choice
    ask: Both files define a helper called `check`. What does the linker say?
    right:
    - '`check` is there twice'
    wrong:
    - t: Nothing, since each file uses its own
      note: That’s so only if one of them is marked `static`.
    - t: '`check` is missing'
      note: There’s one too many.
    reply: “multiple definition of `check`”. With `static` in front, a name stays private to its file.
  prompt: 'You run `gcc game.c -o game` and get: “undefined reference to `roll`”. `game.c` contains `#include "dice.h"`
    and calls `roll(6)`. The function itself is in `dice.c`.'
  reference_answer: Announce it in the header, write it once in one file, and give that file to the linker.
  difficulty: 2
  case_of: undefined-reference
- key: a-copy-or-a-reference
  concept: hcw-symbols
  kind: check
  dimension: application
  format: steps
  solved:
  - A static library is copied into the program. A shared one is looked up at each start.
  - Who has the faulty code inside them after the repair?
  - 'Smaller case: a recipe copied into ten notebooks, or one on the wall.'
  parts:
  - kind: number
    ask: All 30 use it as a **shared** library. How many files do you have to replace?
    right: 1
    slips:
    - t: 30
      note: They only refer to it. Nothing was copied.
    reply: At their next start, all 30 find the new one.
  - kind: number
    ask: All 30 have it **statically** inside them. How many programs have to be built again?
    right: 30
    slips:
    - t: 1
      note: Each has its own copy, with the hole in it.
    reply: Each copy has the hole.
  - kind: number
    ask: How many MB does the library take up in all, in the static case?
    right: 60
    slips:
    - t: 2
      note: There are 30 copies.
    reply: 30 × 2.
  prompt: 30 programs on a computer use a library for pictures. It has a security hole. The library takes 2 MB.
  reference_answer: 'Shared: one repair for all. Static: each program stands alone.'
  difficulty: 2
- key: a-copy-or-a-reference-2
  concept: hcw-symbols
  kind: check
  dimension: application
  format: steps
  solved:
  - A static library is copied into the program. A shared one is looked up at each start.
  - Who has the faulty code inside them after the repair?
  - 'Smaller case: a recipe copied into ten notebooks, or one on the wall.'
  parts:
  - kind: number
    ask: All 12 use it as a **shared** library. How many files do you have to replace?
    right: 1
    slips:
    - t: 12
      note: They only refer to it. Nothing was copied.
    reply: At their next start, all 12 find the new one.
  - kind: number
    ask: All 12 have it **statically** inside them. How many programs have to be built again?
    right: 12
    slips:
    - t: 1
      note: Each has its own copy, with the bug in it.
    reply: Each copy has the bug.
  - kind: choice
    ask: You copy one of the programs to a computer that doesn’t have the library. Which kind starts?
    right:
    - The one with the static copy
    wrong:
    - t: The one with the shared library
      note: It looks for the library at the start, and finds nothing.
    - t: Both, since a program is complete
      note: Only one of them has everything inside.
    reply: It brings everything along.
  prompt: 12 programs on a computer use a library for sounds. It has a bug. The library takes 5 MB.
  reference_answer: 'Shared: one repair for all. Static: each program stands alone.'
  difficulty: 2
  case_of: a-copy-or-a-reference
- key: sym-recall-1
  concept: hcw-symbols
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Not missing, and not twice.
  difficulty: 1
  text: The compiler sees one {{file}} at a time. A header {{announces}} a function. The linker has to find each
    name exactly {{once}}.
  decoys:
  - name
  - runs
  - twice
- key: sym-recall-2
  concept: hcw-symbols
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: '`main.c` calls `a`, `b` and `c`. `one.c` contains `a` and `b`, `two.c` contains `b` and `d`. All three
    files are linked. How many names does the linker complain about?'
  reference_answer: '`c` is missing, and `b` is there twice.'
  difficulty: 1
  answer: 2
  tolerance: 0
  unit: names
- key: sym-apply-1
  concept: hcw-symbols
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This build stops with “undefined reference to `tax`”. The function is in `tax.c`. Find the faulty line
    and repair it.
  reference_answer: It was compiled, but never handed to the linker.
  difficulty: 2
  code: true
  lines:
  - gcc -c shop.c
  - gcc -c tax.c
  - gcc shop.o -o shop
  - ./shop
  wrong: 2
  fix: gcc shop.o tax.o -o shop
  decoys:
  - gcc shop.o tax.h -o shop
  - gcc tax.o -o shop
  replies:
  - piece: gcc shop.o tax.h -o shop
    note: The header only announces it.
  - piece: gcc tax.o -o shop
    note: Now `main` is missing, which is in `shop`.
- key: sym-apply-2
  concept: hcw-symbols
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A program works on your computer. On your friend’s, it stops at once: “cannot open shared object file”.
    What’s the reason?'
  reference_answer: Shared libraries are looked up at the start, on the computer where it starts.
  difficulty: 2
  options:
  - text: A library isn’t installed there
    correct: true
  - text: The program was compiled wrongly
    note: Then it wouldn’t work on yours either.
  - text: Two files define the same name
    note: The linker would have complained on your computer.
- key: sym-distinguish-1
  concept: hcw-symbols
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Message 1: “`save` undeclared”. Message 2: “undefined reference to `save`”. A beginner adds the line
    `#include "save.h"`. Which message can that remove?'
  reference_answer: The compiler wanted an announcement. The linker wants the function.
  difficulty: 3
  options:
  - text: The first, from the compiler
    correct: true
  - text: The second, from the linker
    note: The linker needs the function itself, and a header doesn’t have it.
  - text: Both, since both are about `save`
    note: They come from two steps. What does each one need?
- key: sym-transfer-1
  concept: hcw-symbols
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: Three authors write chapters of a book. Each may write “see the chapter on cheese”. At the end, an editor
    puts it all together. Who notices what?
  reference_answer: Whether a reference leads somewhere shows only when all the chapters are on the table.
  difficulty: 3
  groups:
    Each author:
    - A sentence without a verb
    - A word that is spelled wrongly
    Only the editor:
    - Nobody wrote the chapter on cheese
    - Two authors wrote one on cheese
  replies:
  - piece: Nobody wrote the chapter on cheese
    note: Each author thinks one of the others is doing it.
---

## Who has it? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-symbols -->
<!-- short -->

<!-- figure: 1 -->

### Play the linker
<!-- figure: 2 -->

### Announced isn’t there
<!-- figure: 3 -->

<!-- task: which-step-complains -->

<!-- task: undefined-reference -->

## Inside or outside {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-symbols -->
<!-- short -->

### One hole, 40 programs
<!-- figure: 4 -->

<!-- task: a-copy-or-a-reference -->

### Tell a friend
A header is the table of contents. It’s no use if the chapter was never printed.

Next puzzle: the program runs, and one function calls another. Where does it remember the way back?

## What the linker does {#full-1}
<!-- locator: Full text -->

The compiler turns each source file into an object file. Next to the machine code, it holds two lists: names this file **contains**, and names it only **needs**.

The linker puts the object files together. It matches each needed name with one that is there. Then it decides where everything goes in memory and fills in the addresses.

Two messages come up again and again:

- *undefined reference to `area`* (on a Mac: *undefined symbol*): needed, but nowhere. Often a file was forgotten, or a name is spelled differently.
- *multiple definition of `area`* (*duplicate symbol*): there more than once. Often a function was written in a header.

A header usually has only announcements. They tell the compiler how a call must look.

## Libraries {#full-2}
<!-- locator: Full text -->

A library is a collection of compiled pieces.

**Static**: the pieces you need are copied into your program. It then runs without the library.

**Shared**: your program only notes the name of the library. It’s looked up at each start. Many programs use one copy, and a repair reaches them all. If it’s missing, or a new version has changed a function, the program doesn’t start, or it goes wrong.

With `static` in front of a C function, the name stays private to its file. Then two files can each have a `check` of their own.

Python and JavaScript have no linker of this kind. There, a missing name shows up only when the line runs.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Linker](https://en.wikipedia.org/wiki/Linker_(computing)) on Wikipedia.
- [Beginner’s Guide to Linkers](https://www.lurklurk.org/linkers/linkers.html) goes through the messages with small C files.
