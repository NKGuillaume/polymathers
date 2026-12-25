---
slug: inside-a-function-call
title: Inside a function call
objectives:
- Say what lies in registers and what lies in a stack frame
- Explain why an unchecked array is a security problem, and what prevents it
concepts:
- registers-and-stack-frames
- buffer-overflows
exercises:
- key: registers-and-stack-frames-recall-1
  concept: registers-and-stack-frames
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a return address tell the processor?
  options:
  - text: Where to go on after the call
    correct: true
  - text: Where the result of the function lies
    note: The result usually comes back in a register.
  - text: Which file the function was written in
    note: Files play no part while the program runs.
  reference_answer: Without it, the function could not find its way back to the caller.
  difficulty: 1
- key: registers-and-stack-frames-recall-2
  concept: registers-and-stack-frames
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a compiler like to keep local variables in registers?
  options:
  - text: Registers are the fastest storage
    correct: true
  - text: Registers have room for whole arrays
    note: There are only a few of them, and each holds a single small value.
  - text: Registers survive the end of a program
    note: They are reused all the time.
  reference_answer: A value in a register needs no trip to memory.
  difficulty: 1
- key: registers-and-stack-frames-apply-1
  concept: registers-and-stack-frames
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each call of a recursive function uses 80 bytes of stack. The stack has 8000000 bytes. About how many
    calls can be open at once?
  answer: 100000
  tolerance: 0
  reference_answer: $8000000 / 80 = 100000$. One missing base case uses this up in a moment.
  difficulty: 2
- key: buffer-overflows-recall-1
  concept: buffer-overflows
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can a C program write past the end of an array?
  options:
  - text: C does not check the index
    correct: true
  - text: C arrays grow when they are full
    note: Their size is fixed. The write lands on something else.
  - text: C stores arrays without any order
    note: The items lie neatly side by side.
  reference_answer: The language trusts the programmer, and the neighbours pay for a mistake.
  difficulty: 1
- key: buffer-overflows-recall-2
  concept: buffer-overflows
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a stack canary do?
  options:
  - text: It reveals damage before the function returns
    correct: true
  - text: It keeps the extra bytes from being written
    note: That is the work of a bounds check.
  - text: It makes the array larger when it is needed
    note: The size of the array stays the same.
  reference_answer: If the secret value has changed, the program stops instead of using a damaged return address.
  difficulty: 1
- key: buffer-overflows-apply-1
  concept: buffer-overflows
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A server copies a name from the network into an array of 32 bytes. Which change repairs the cause?
  options:
  - text: Check the length before the copy
    correct: true
  - text: Make the array ten times as large
    note: Somebody can send a name that is longer still.
  - text: Turn on stack canaries and leave it
    note: Good to have, but the overflow would still happen.
  reference_answer: Never trust a length that comes from outside.
  difficulty: 2
- key: buffer-overflows-connect-1
  concept: buffer-overflows
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why can overflowing a local array change where a function returns to?
  options:
  - text: Both the array and the return address may lie in the frame
    correct: true
  - text: The return address is worked out from the array's length
    note: It is stored by the call, whatever arrays there are.
  - text: The array is kept in the register for return values
    note: An array does not fit in a register.
  reference_answer: Data and the note for the way back are neighbours. That is why languages, compilers and systems
    all try to keep them apart.
  difficulty: 3
- key: registers-and-stack-frames-do-1
  concept: registers-and-stack-frames
  kind: check
  dimension: application
  format: order
  prompt: In x86-64 code, x is in edi and k is in esi. Put the lines in order, so that x * k + 7 is returned in
    eax.
  code: true
  items:
  - mov  eax, edi
  - imul eax, esi
  - add  eax, 7
  - ret
  reference_answer: Copy x, multiply by k, add 7, and go back to the caller. With the addition first, it would be
    (x + 7) * k.
  difficulty: 2
- key: registers-and-stack-frames-do-2
  concept: registers-and-stack-frames
  kind: check
  dimension: application
  format: sort
  prompt: A normal function call on x86-64 Linux. Where does it lie while the function runs?
  groups:
    In the stack frame:
    - The return address
    - A local array of 200 numbers
    In a register:
    - The first integer argument, as it arrives
    - The integer result, as it is handed back
  reference_answer: Small values that are needed at once travel in registers. Large data and the way back are in
    memory.
  difficulty: 2
- key: registers-and-stack-frames-solve-3
  concept: registers-and-stack-frames
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The function main calls load, and load calls parse. At this moment, parse is running.
  text: The newest frame belongs to {{parse}}. The return address in it leads into {{load}}. The frame that will
    stay the longest belongs to {{main}}.
  decoys:
  - printf
  - the kernel
  reference_answer: The last call to start is the first to end. Each return address points into the direct caller.
  difficulty: 2
- key: buffer-overflows-do-1
  concept: buffer-overflows
  kind: check
  dimension: application
  format: sort
  prompt: Which of these C calls is told how large the target is?
  code: true
  groups:
    Is told the size:
    - fgets(line, sizeof line, stdin)
    - snprintf(out, sizeof out, "%s", name)
    Is not told:
    - gets(line)
    - strcpy(out, name)
  reference_answer: A call that does not know the size cannot stop at the edge. gets was so dangerous that it was
    removed from the C standard in 2011.
  difficulty: 2
- key: buffer-overflows-do-2
  concept: buffer-overflows
  kind: check
  dimension: application
  format: blanks
  prompt: A text in C ends with a byte of value zero. Complete the sizes.
  text: An array of 8 characters has room for a text of at most {{7}} letters, because the {{zero byte}} needs a
    place too. A text of 8 letters needs {{9}} places.
  decoys:
  - '8'
  - line break
  reference_answer: Forgetting this last byte is one of the most common ways to write one place too far.
  difficulty: 2
- key: buffer-overflows-solve-3
  concept: buffer-overflows
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This C loop writes past the end of the array. Find the line and fix it, so that all five marks are set.
  code: true
  lines:
  - int marks[5];
  - for (int i = 0; i <= 5; i++)
  - '    marks[i] = 0;'
  - print_marks(marks, 5);
  wrong: 1
  fix: for (int i = 0; i < 5; i++)
  decoys:
  - for (int i = 1; i <= 5; i++)
  - for (int i = 0; i <= 6; i++)
  reference_answer: Five places have the numbers 0 to 4. There is no marks[5].
  difficulty: 2
- key: registers-and-stack-frames-distinguish-1
  concept: registers-and-stack-frames
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: '`main` calls `square(6)` on x86-64. One statement is wrong. Fix it.'
  lines:
  - '`main` calls `square` with 6.'
  - '`call` stores where `main` goes on.'
  - '`square` leaves 36 as its return address.'
  - '`ret` jumps back into `main`.'
  wrong: 2
  fix: '`square` leaves 36 in `eax` as its result.'
  decoys:
  - '`square` stores 36 over its return address.'
  - '`square` leaves 36 as the place to jump to.'
  replies:
  - piece: '`square` stores 36 over its return address.'
    note: Then `ret` would jump to address 36 and not back into `main`.
  - piece: '`square` leaves 36 as the place to jump to.'
    note: The place to jump to is in `main`. 36 is the answer, not a place.
  reference_answer: The return address says where to go on. The return value is the result, and comes back in a
    register.
  difficulty: 3
- key: registers-and-stack-frames-transfer-1
  concept: registers-and-stack-frames
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: '`main` has `x` only in register `ecx`, and needs it after calling `scale`, which is free to overwrite
    `ecx`. Put the events in order. Two are not needed.'
  items:
  - '`main` stores `x` in its own frame'
  - '`call` starts `scale`'
  - '`scale` overwrites `ecx`'
  - '`ret` goes back to `main`'
  - '`main` loads `x` from its frame'
  decoys:
  - '`main` reads `x` straight from `ecx`'
  - '`scale` keeps `x` in its own frame'
  replies:
  - piece: '`main` reads `x` straight from `ecx`'
    note: '`scale` has written over that register.'
  - piece: '`scale` keeps `x` in its own frame'
    note: '`scale` was not given `x`, and its frame is gone after `ret`.'
  reference_answer: A register is shared by everyone. What must survive a call is put in the caller's own frame
    first.
  difficulty: 3
- key: buffer-overflows-distinguish-1
  concept: buffer-overflows
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each happens in a C program with an 8 MB stack. Is it a buffer overflow or a stack overflow?
  groups:
    Buffer overflow:
    - '`strcpy` puts 40 letters in `char a[8]`'
    - A loop writes `a[10]` in `int a[10]`
    Stack overflow:
    - A recursion has no base case
    - A local array of 100 million numbers
  replies:
  - piece: '`strcpy` puts 40 letters in `char a[8]`'
    note: The array is too small for what is written into it.
  - piece: A loop writes `a[10]` in `int a[10]`
    note: The last place is `a[9]`, so this write is outside the array.
  - piece: A recursion has no base case
    note: Frame after frame is added until the stack is full.
  - piece: A local array of 100 million numbers
    note: One frame alone is larger than the whole stack.
  reference_answer: A buffer overflow writes outside one array. A stack overflow uses up the whole space for frames.
  difficulty: 3
- key: buffer-overflows-transfer-1
  concept: buffer-overflows
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A door lock receives a code by radio. `memcpy` copies `n` raw bytes, and all 16 places may be used. A
    long message can still overflow `pin`. Fix the line.
  code: true
  lines:
  - char pin[16];
  - size_t n = packet_length(p);
  - if (n > 64) return;
  - memcpy(pin, packet_data(p), n);
  wrong: 2
  fix: if (n > sizeof pin) return;
  decoys:
  - if (n > 17) return;
  - if (n < sizeof pin) return;
  replies:
  - piece: if (n > 17) return;
    note: 17 bytes would still get through, one more than fits.
  - piece: if (n < sizeof pin) return;
    note: 'This turns the test round: short codes are refused, and long ones get through.'
  reference_answer: The limit of the check has to be the size of the array that is written to.
  difficulty: 3
---

## A small desk and a pile of trays {#registers-and-stack-frames}
<!-- locator: Idea 1 -->
<!-- concept: registers-and-stack-frames -->
<!-- level: beginner -->

A clerk has a tiny desk. Only 16 papers fit on it. Everything on the desk is at hand at once.

Now an urgent job comes in. The clerk puts the papers of the old job on a tray, adds a note that says "go on at line 12", and puts the tray on a pile.

The new job is done. The clerk takes the top tray, reads the note, and goes on.

The desk is the set of **registers** in the processor. A tray is a **stack frame**. The note is the **return address**.

<!-- level: intermediate -->

A processor calculates mainly in **registers**. The widespread x86-64 design has 16 general ones, of 64 bits each. A compiler might turn `return x * k + 7;` into this:

```text
mov  eax, edi    ; copy x
imul eax, esi    ; times k
add  eax, 7
ret
```

A **calling convention** fixes who puts what where. On x86-64 Linux, the first six integer arguments travel in registers, and the result comes back in `rax` (`eax` is its lower half).

You know the call stack as a list of unfinished calls. In memory, each call may have a **frame**: the return address, saved registers, and local data that does not fit in registers. The instruction `call` stores the return address, and `ret` jumps to it.

<!-- level: advanced -->

Frames are as small as the compiler can make them. A simple function may need nothing but the return address, and an **inlined** function has no call at all. This is why debuggers sometimes say that a variable was "optimised out".

Conventions differ. Windows passes only the first four integer arguments in registers. Arm's 64-bit design has 31 general registers, and stores the return address in one of them first.

The stack has a limit, often 8 MB for the main thread on Linux. Deep recursion or a huge local array can use it up. On most systems the stack grows towards *lower* addresses, while an array is filled towards *higher* ones. That detail matters for the next idea.


## Writing over the edge {#buffer-overflows}
<!-- locator: Idea 2 -->
<!-- concept: buffer-overflows -->
<!-- level: beginner -->

A form has eight small boxes for a name. Someone with a longer name keeps writing. The letters run into the next field, where it says "Amount to pay".

The paper does not object. But now the amount is wrong.

An array in memory is such a row of boxes. Some languages check every write, and stop you at the edge. The language C does not. The extra letters land on whatever lies next to the array.

This is a **buffer overflow**. It can crash a program, or let a stranger's input change what it does.

<!-- level: intermediate -->

In C, `a[i]` just means "go `i` places from the start". Nobody asks whether `i` is in range. For an array in a stack frame, the neighbours may include other variables and the **return address**.

Prevention comes first:

- Check the length before copying. Use calls that take the size, such as `fgets` and `snprintf`.
- Use a language with **bounds checks**: Python, Java and safe Rust all refuse a bad index.

A second line of defence limits the damage:

- A **stack canary**: a secret value between the arrays and the return address, checked before the function returns.
- Memory for data that cannot be executed.
- Random addresses at each start.

<!-- level: advanced -->

The second line only makes attacks harder. A canary notices damage *after* the write, and only if the canary itself was changed. It says nothing about a neighbouring variable or about memory on the heap. And ending the program is safer than going on, but it is still a failure.

Bounds checks cost some time, though compilers can remove many that are provably unnecessary. The Chromium project reports that around 70% of its serious security bugs are errors of memory safety, a group that includes overflows and the use of freed memory. This is a main argument for writing new code in memory-safe languages. For existing C, tools such as AddressSanitizer find many overflows during testing.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Computer Systems: A Programmer's Perspective, chapter 3, on the machine-level form of programs. [The book's page](https://csapp.cs.cmu.edu/3e/home.html).
- [CWE-121: Stack-based buffer overflow](https://cwe.mitre.org/data/definitions/121.html), a public catalogue entry with causes and defences.
