---
slug: from-files-to-a-fast-program
title: From files to a fast program
objectives:
- Tell compiler errors from linker errors, and find the cause
- Spot the dependencies that hold a processor up
concepts:
- symbol-linking
- instruction-pipelining
exercises:
- key: symbol-linking-recall-1
  concept: symbol-linking
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "undefined reference to `area`" mean?
  options:
  - text: No file given to the linker defines `area`
    correct: true
  - text: The function `area` returned nothing
    note: The program has not even been started yet.
  - text: The header with `area` was not found
    note: The compiler would complain about that, at an earlier stage.
  reference_answer: The name is used somewhere, and the linker found no definition.
  difficulty: 1
- key: symbol-linking-recall-2
  concept: symbol-linking
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a declaration in a header tell the compiler?
  options:
  - text: What the name looks like
    correct: true
  - text: At which address the function is
    note: Only the linker or loader knows that.
  - text: How the function does its work
    note: That is the definition, in a source file.
  reference_answer: Its type is enough to compile a call. The rest is filled in later.
  difficulty: 1
- key: symbol-linking-apply-1
  concept: symbol-linking
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A header contains the line `int counter = 0;`. Two source files include it, and both are linked into one
    program. What happens?
  options:
  - text: The linker reports two definitions
    correct: true
  - text: Each file quietly gets a counter of its own
    note: That would happen with `static` in front.
  - text: The compiler notices, and keeps one of them
    note: The compiler sees only one source file at a time.
  reference_answer: Including a header is like pasting its text. Put `extern int counter;` in the header, and define
    it in one file.
  difficulty: 2
- key: instruction-pipelining-recall-1
  concept: instruction-pipelining
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a pipeline improve?
  options:
  - text: How many instructions finish per second
    correct: true
  - text: How long a single instruction takes to finish
    note: That time stays the same or even grows a little.
  - text: How many instructions a program contains
    note: The program is the same.
  reference_answer: Throughput grows, because the stages work on different instructions at the same time.
  difficulty: 1
- key: instruction-pipelining-recall-2
  concept: instruction-pipelining
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a wrongly predicted branch cost?
  options:
  - text: Work already begun is thrown away
    correct: true
  - text: The program continues with a wrong result
    note: The processor discards the wrong work, so results stay right.
  - text: The program has to be compiled again
    note: The processor deals with it by itself, in nanoseconds.
  reference_answer: The pipeline has to be filled again from the right place.
  difficulty: 1
- key: instruction-pipelining-apply-1
  concept: instruction-pipelining
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A pipeline has 5 stages, and each takes 1 cycle. There are no hold-ups. How many cycles do 100 instructions
    take?
  answer: 104
  tolerance: 0
  unit: cycles
  reference_answer: The first needs 5 cycles, and each of the other 99 finishes one cycle later.
  difficulty: 2
- key: instruction-pipelining-connect-1
  concept: instruction-pipelining
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A tiny function is called in a hot loop. It lies in another source file, compiled separately. Why can
    this be slower than having it in the same file?
  options:
  - text: The compiler cannot see its body, so it cannot inline it
    correct: true
  - text: The linker makes a new copy of it for each of the calls
    note: There is one copy, and every call jumps to it.
  - text: The processor cannot predict calls into another object file
    note: After linking, the processor knows nothing of files.
  reference_answer: Separate compilation hides the body. Without the call, its work could be mixed with the loop.
    Link-time optimisation can win this back.
  difficulty: 3
- key: symbol-linking-do-1
  concept: symbol-linking
  kind: check
  dimension: application
  format: order
  prompt: From C source text to a running program. Put the steps in order.
  items:
  - The preprocessor inserts the headers
  - The compiler turns C into assembly code
  - The assembler makes an object file
  - The linker joins the object files into a program
  - The loader puts the program into memory
  reference_answer: Linking comes after compiling. That is why a linker error can appear even if each file compiles
    well.
  difficulty: 2
- key: symbol-linking-do-2
  concept: symbol-linking
  kind: check
  dimension: application
  format: sort
  prompt: The file main.c defines main and a global variable limit. In main it calls area, which is in shapes.c,
    and printf, from the library. What does main.o say about each symbol?
  groups:
    Defined here:
    - main
    - limit
    Needed from elsewhere:
    - area
    - printf
  reference_answer: The linker has to find a definition for each name on the second list.
  difficulty: 2
- key: symbol-linking-solve-3
  concept: symbol-linking
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: All files should share one counter, but the linker reports two definitions. Find the line in the header
    and fix it.
  code: true
  lines:
  - '/* shapes.c has the line: int calls = 0; */'
  - '/* shapes.h, included by main.c and shapes.c: */'
  - int area(int width, int height);
  - int calls;
  wrong: 3
  fix: extern int calls;
  decoys:
  - extern int calls = 0;
  - static int calls;
  reference_answer: Without extern, every file that includes the header gets a definition of its own. With extern
    and no value, the line only declares. With a value it is a definition again, and static would make the name
    private to one file.
  difficulty: 2
- key: instruction-pipelining-do-1
  concept: instruction-pipelining
  kind: check
  dimension: application
  format: blanks
  prompt: Four people stand in a row, and each step takes 1 minute. There are 20 plates, and each needs all 4 steps.
  text: One person alone would need {{80}} minutes. In the row, the first plate is ready after {{4}} minutes, and
    then one more every minute. All 20 are ready after {{23}} minutes.
  decoys:
  - '20'
  - '24'
  - '5'
  reference_answer: $20 \times 4 = 80$, and $4 + 19 = 23$.
  difficulty: 2
- key: instruction-pipelining-do-2
  concept: instruction-pipelining
  kind: check
  dimension: application
  format: sort
  prompt: Can the second calculation start before the first one is finished?
  code: true
  groups:
    Yes, they can overlap:
    - a = x * 2; b = y * 3
    - p = q + 1; r = q + 2
    No, it has to wait:
    - a = x * 2; b = a + 1
    - n = n + 1; m = n * 4
  reference_answer: Two calculations may read the same value at the same time. A result has to exist before it is
    used.
  difficulty: 2
- key: instruction-pipelining-solve-3
  concept: instruction-pipelining
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This C loop should build two independent sums, so that the additions can overlap. One line spoils it.
    Find it and fix it.
  code: true
  lines:
  - double s0 = 0, s1 = 0;
  - for (int i = 0; i < 1000; i += 2) {
  - '    s0 += x[i];'
  - '    s0 += x[i + 1];'
  - '}'
  - double total = s0 + s1;
  wrong: 3
  fix: '    s1 += x[i + 1];'
  decoys:
  - '    s1 += x[i];'
  - '    s1 = x[i + 1];'
  reference_answer: As it was, each addition had to wait for the one before. Now there are two chains, and all the
    values are still counted once.
  difficulty: 2
- key: symbol-linking-distinguish-1
  concept: symbol-linking
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Who reports the mistake in this C program?
  groups:
    Compiler:
    - A closing bracket is missing
    - A variable is used but never declared
    Linker:
    - '`ping` is declared and called, never defined'
    - Two files define `int total = 0;`
  replies:
  - piece: A closing bracket is missing
    note: The file alone is not valid C.
  - piece: A variable is used but never declared
    note: While reading the file, the compiler does not know what the name is.
  - piece: '`ping` is declared and called, never defined'
    note: The declaration satisfies the compiler. No file supplies the function.
  - piece: Two files define `int total = 0;`
    note: Each file is fine alone. The clash appears when they are joined.
  reference_answer: The compiler checks one file at a time. What only shows when the files are put together is left
    to the linker.
  difficulty: 3
- key: symbol-linking-transfer-1
  concept: symbol-linking
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Two teammates each write a helper `clamp` in their own C file. Each is used only in its own file, and
    they differ. The build says "multiple definition of `clamp`". What is the best repair?
  options:
  - text: Put `static` before both helpers
    correct: true
  - text: Put `extern` before both helpers
    note: Both still define a name that the whole program sees.
  - text: Move one body into a shared header
    note: Each file that includes it gets one more public definition.
  - text: Compile the two files one at a time
    note: They already are. The clash is found when they are linked.
  reference_answer: '`static` keeps a function''s name private to its file, so the linker sees no clash.'
  difficulty: 3
- key: instruction-pipelining-distinguish-1
  concept: instruction-pipelining
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A pipeline has 5 stages of 2 ns each, with no hold-ups. Fill the gaps.
  text: |-
    One instruction takes {{10}} ns from start to end.
    Once full, one finishes every {{2}} ns.
    That is {{500}} million per second.
  decoys:
  - '5'
  - '100'
  replies:
  - piece: '5'
    note: 5 is the number of stages. Each of them takes 2 ns.
  - piece: '100'
    note: 100 million would mean one every 10 ns, as if each waited for the one before to leave.
  reference_answer: Latency is the whole way of one instruction. Throughput depends on how often one comes out of
    the end.
  difficulty: 3
- key: instruction-pipelining-transfer-1
  concept: instruction-pipelining
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A spam filter's loop checks 1000 messages. A round takes 4 cycles. The processor guesses the branch wrong
    in 10% of rounds, and each wrong guess adds 15 cycles. How many cycles does the loop take?
  answer: 5500
  tolerance: 0
  unit: cycles
  reference_answer: $1000 \times 4 = 4000$, plus 100 wrong guesses at 15 cycles each, which is 1500.
  difficulty: 3
---

## The missing page {#symbol-linking}
<!-- locator: Idea 1 -->
<!-- concept: symbol-linking -->
<!-- level: beginner -->

Four people write a guidebook. Each writes one chapter alone. In chapter 1 it says: "for the map, see page ___". The writer cannot know the page yet.

At the end, an editor puts the chapters together. Now every page has a number, and the editor fills in the gaps.

Two things can go wrong. Nobody drew the map. Or two people drew one, and the editor does not know which is meant.

Programs are made in the same way. The editor is called the **linker**.

<!-- level: intermediate -->

The compiler works on one source file at a time and produces an **object file**. It lists **symbols**: names that this file **defines**, and names that it only **uses**.

The linker then does two jobs:

1. **Symbol resolution**: match each use with exactly one definition.
2. **Relocation**: give everything its final place, and fill in the addresses.

Typical messages:

- *undefined reference to `area`*: no file defines it.
- *multiple definition of `area`*: more than one file does.

A **header** usually contains only **declarations**, such as `int area(int w, int h);`. They tell the compiler what a name looks like, not where it is.

<!-- level: advanced -->

A **static** library is copied into the program. A **shared** (dynamic) library is found when the program starts or even later, so many programs can use one copy, and a security fix reaches them all. The price: the program depends on what is installed, and a library that changed its interface can break it.

`static` in front of a C function keeps its name private to one file. That is information hiding at the level of the linker. Many linkers read libraries from left to right, so with `gcc` the libraries usually come after the files that need them. C++ encodes the parameter types in the symbol names, which is why its linker errors are hard to read.


## Three people at the sink {#instruction-pipelining}
<!-- locator: Idea 2 -->
<!-- concept: instruction-pipelining -->
<!-- level: beginner -->

A plate must be washed, rinsed and dried. Each step takes one minute.

Alone, you need 3 minutes per plate. Ten plates: 30 minutes.

Now three people stand in a row. While the first plate is rinsed, the second is already being washed. The first plate still takes 3 minutes. But after that, one plate is finished *every* minute. Ten plates: 12 minutes.

A processor works like this row. This is a **pipeline**. It stands still when somebody has to wait for a plate that is not ready.

<!-- level: intermediate -->

Without hold-ups, $n$ instructions in a pipeline of $k$ stages take $n + k - 1$ cycles instead of $n \times k$. The time for one instruction (**latency**) does not shrink. The number finished per second (**throughput**) grows.

What causes hold-ups, or **hazards**:

- **Data dependence**: `b = a + 1` has to wait for `a = x * 2`.
- **Branches**: which instruction comes next? The processor guesses (**branch prediction**). After a wrong guess, the work already begun is thrown away.

So two loops with equally many operations can differ in speed. A sum in one variable is one long chain, as each addition waits for the last. With two sums side by side, additions can overlap.

<!-- level: advanced -->

Modern processors go further. They start several instructions per cycle and execute them **out of order**, as soon as their inputs are ready, while the visible result stays as if they had run in order. So counting instructions says little about time. Measure.

A wrong guess costs perhaps 10 to 20 cycles, depending on the processor. Predictable branches cost almost nothing, so rewriting them brings little.

Splitting a sum of floats into two changes the order of rounding, so a compiler does it only if you permit it. And choose a good algorithm first: no pipeline rescues a slow one. Guessing also had an unexpected price: the Spectre attacks, published in 2018, used traces left by wrongly guessed work.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Computer Systems: A Programmer's Perspective, chapters 4, 5 and 7, on processors, on optimisation and on linking. [The book's page](https://csapp.cs.cmu.edu/3e/home.html).
- [Performance Engineering of Software Systems](https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/), an open course from MIT.
