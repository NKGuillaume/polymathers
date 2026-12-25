---
slug: memory-meets-machine
title: Memory meets machine
objectives:
- Tell an address from the data that is stored there
- Follow a small program through the processor
concepts:
- memory-addressing
- fetch-execute-cycle
exercises:
- key: memory-addressing-recall-1
  concept: memory-addressing
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many different addresses can you form with 16 address lines?
  answer: 65536
  tolerance: 0
  unit: addresses
  reference_answer: $2^{16} = 65536$.
  difficulty: 1
- key: memory-addressing-recall-2
  concept: memory-addressing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The processor reads a memory cell. What happens to the content of the cell?
  options:
  - text: It stays as it was
    correct: true
  - text: It moves out, and the cell is left empty
    note: Reading makes a copy. A cell is never empty, as its bits are always 0 or 1.
  - text: It is set to 0 until something new is written
    note: Only a write changes the content.
  reference_answer: Reading copies, and writing replaces.
  difficulty: 1
- key: memory-addressing-apply-1
  concept: memory-addressing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A memory chip has 4096 cells of 8 bits each. How many address lines does it need?
  answer: 12
  tolerance: 0
  unit: lines
  reference_answer: $2^{12} = 4096$. The 8 bits per cell concern the data lines.
  difficulty: 2
- key: fetch-execute-cycle-recall-1
  concept: fetch-execute-cycle
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the program counter hold?
  options:
  - text: The address of the next instruction
    correct: true
  - text: The number of instructions done so far
    note: Despite its name it does not count work. A jump can set it back.
  - text: The result of the last calculation
    note: That is in the accumulator.
  reference_answer: It is the finger that points to the next card.
  difficulty: 1
- key: fetch-execute-cycle-recall-2
  concept: fetch-execute-cycle
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a jump instruction change?
  options:
  - text: The program counter
    correct: true
  - text: The order of the instructions in memory
    note: The instructions stay where they are. Only the next address changes.
  - text: The speed of the clock
    note: The beat stays the same.
  reference_answer: The next fetch then takes place at the new address.
  difficulty: 1
- key: fetch-execute-cycle-apply-1
  concept: fetch-execute-cycle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Cell 10 holds 6, and cell 11 holds 4. The program is: LOAD 10, ADD 11, ADD 11, STORE 10, HALT. What does
    cell 10 hold at the end?'
  answer: 14
  tolerance: 0
  reference_answer: The accumulator goes 6, 10, 14. STORE then replaces the old 6.
  difficulty: 2
- key: fetch-execute-cycle-connect-1
  concept: fetch-execute-cycle
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: By mistake, a jump leads to a cell that was meant to hold data, the number 37. What does our simple processor
    do?
  options:
  - text: It treats 37 as an instruction
    correct: true
  - text: It sees that this is data, and skips the cell
    note: A memory cell holds only bits. Nothing marks them as data.
  - text: It adds 37 to the accumulator, and goes on
    note: Only an ADD instruction does this, with the address of the cell.
  reference_answer: Whatever is fetched counts as an instruction. The use decides the meaning, and not the cell.
  difficulty: 3
- key: memory-addressing-do-1
  concept: memory-addressing
  kind: check
  dimension: application
  format: blanks
  prompt: A Python list as a small memory. The first cell has the address 0. Complete the results.
  code: true
  text: |-
    memory = [7, 2, 9, 4]
    memory[2]  gives  {{9}}
    memory[3] = 5
    memory  is now  {{[7, 2, 9, 5]}}
  decoys:
  - '2'
  - '[7, 2, 5, 4]'
  - '[7, 2, 9, 4, 5]'
  reference_answer: The address is not the content. Writing replaces the old value.
  difficulty: 2
- key: memory-addressing-do-2
  concept: memory-addressing
  kind: check
  dimension: application
  format: order
  prompt: The processor reads cell 6. Put the steps in order.
  items:
  - The processor sends the address 6
  - The decoder selects one cell
  - The selected cell puts its content on the data lines
  - The processor copies the content into a register
  reference_answer: First where, then what.
  difficulty: 2
- key: memory-addressing-solve-3
  concept: memory-addressing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a memory of 1000 cells, each with its own address. Find the wrong line and fix it.
  lines:
  - Each cell holds one byte, so there are 8 data lines.
  - There are 9 address lines, enough for 1000 cells.
  - A write signal says whether a cell is read or changed.
  wrong: 1
  fix: There are 10 address lines, enough for 1000 cells.
  decoys:
  - There are 8 address lines, enough for 1000 cells.
  - There are 7 address lines, enough for 1000 cells.
  reference_answer: $2^9$ is only 512, while $2^{10}$ is 1024.
  difficulty: 2
- key: fetch-execute-cycle-do-1
  concept: fetch-execute-cycle
  kind: check
  dimension: application
  format: order
  prompt: The processor is about to handle an ADD instruction. Put the steps in order.
  items:
  - The address in the program counter goes to memory
  - The instruction arrives in the instruction register
  - The control circuits work out that it asks for an addition
  - The adder adds the value to the accumulator
  reference_answer: Fetch, decode, execute.
  difficulty: 2
- key: fetch-execute-cycle-do-2
  concept: fetch-execute-cycle
  kind: check
  dimension: application
  format: blanks
  prompt: 'Cell 20 holds 5, and cell 21 holds 3. The program starts at address 0: LOAD 20, ADD 21, STORE 22, HALT.'
  text: After LOAD the accumulator holds {{5}}. After ADD it holds {{8}}. The STORE is at address 2, so after it
    the program counter points to address {{3}}.
  decoys:
  - '20'
  - '41'
  - '22'
  reference_answer: LOAD 20 gets the content of cell 20, not the number 20.
  difficulty: 2
- key: fetch-execute-cycle-solve-3
  concept: fetch-execute-cycle
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Cell 10 holds 3, and cell 11 holds 1. SUB subtracts a cell. JUMPNZ jumps if the accumulator is not 0.
    The program should count cell 10 down to 0 and then stop. Find the wrong line and fix it.
  code: true
  lines:
  - 0  LOAD 10
  - 1  SUB 11
  - 2  STORE 10
  - 3  JUMPNZ 2
  - 4  HALT
  wrong: 3
  fix: 3  JUMPNZ 0
  decoys:
  - 3  JUMPNZ 4
  - 3  JUMPNZ 3
  reference_answer: A jump to 2 stores the same value for ever, without subtracting again.
  difficulty: 2
- key: memory-addressing-distinguish-1
  concept: memory-addressing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A memory has 8 address lines and 16 data lines. Fill the gaps.
  text: |-
    Number of cells: {{256}}
    Bits in each cell: {{16}}
    Bytes in the whole memory: {{512}}
  decoys:
  - "8"
  - "128"
  - "65536"
  replies:
  - piece: "8"
    note: 8 counts the address lines. Together they can name far more than 8 cells.
  - piece: "128"
    note: This is $8 \times 16$. Each address line doubles the number of cells.
  - piece: "65536"
    note: This is $2^{16}$. The 16 lines carry data and do not choose cells.
  reference_answer: $2^8 = 256$ cells of 16 bits, which is 2 bytes each.
  difficulty: 3
- key: memory-addressing-transfer-1
  concept: memory-addressing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A badge has a display of 32 by 16 dots. Each dot is one memory cell with its own address. What is the
    smallest number of address lines?
  answer: 9
  tolerance: 0
  unit: lines
  reference_answer: There are $32 \times 16 = 512$ dots, and $2^9 = 512$.
  difficulty: 3
- key: fetch-execute-cycle-distinguish-1
  concept: fetch-execute-cycle
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The program is `0 LOAD 20`, `1 ADD 21`, and cell 20 holds 5. LOAD is done and ADD has just been fetched,
    not yet executed. What do the registers hold?
  text: |-
    Program counter: {{2}}
    Instruction register: {{ADD 21}}
    Accumulator: {{5}}
  decoys:
  - "1"
  - LOAD 20
  - "21"
  replies:
  - piece: "1"
    note: The counter moves on as the instruction is fetched, so it already points past ADD.
  - piece: "21"
    note: 21 is the address inside the instruction, not a value that has been calculated.
  - piece: LOAD 20
    note: That instruction is finished. The new one has replaced it.
  reference_answer: The counter says what comes next, the instruction register what is being done, and the
    accumulator the value so far.
  difficulty: 3
- key: fetch-execute-cycle-transfer-1
  concept: fetch-execute-cycle
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: "A doorbell: cell 40 is 0 until the button is pressed, then 1. Storing 1 in cell 41 rings the bell. JUMPZ
    jumps if the accumulator is 0. It should wait for a press, ring once and halt. Fix the line."
  code: true
  lines:
  - 0  LOAD 40
  - 1  JUMPZ 2
  - 2  STORE 41
  - 3  HALT
  wrong: 1
  fix: 1  JUMPZ 0
  decoys:
  - 1  JUMPNZ 0
  - 1  JUMPZ 3
  replies:
  - piece: 1  JUMPNZ 0
    note: This waits while the button is pressed, and rings the bell with a 0 when it is not.
  - piece: 1  JUMPZ 3
    note: With no press yet, the program halts and never looks again.
  reference_answer: While cell 40 is 0, jump back and read it again. Once it is 1, go on and ring.
  difficulty: 3
---

## A wall of lockers {#memory-addressing}
<!-- locator: Idea 1 -->
<!-- concept: memory-addressing -->
<!-- level: beginner -->

A station has a wall of 8 lockers, numbered 0 to 7. You type a number, and that one door opens.

Computer memory works in this way. Each locker holds one small number, usually a byte. The number on the door is the **address**. What lies inside is the **data**.

These are two different things. Locker 5 may hold the number 200.

You can do two things with a locker:

- **Read** it: look at what is inside. It stays there.
- **Write** it: put something new in. The old content is gone.

Three bits are enough to choose one of 8 lockers.

<!-- level: intermediate -->

Memory of this kind is called **RAM**, random access memory: you can reach any cell directly, without passing the others.

- With $n$ **address lines** you can choose among $2^n$ cells.
- A **decoder** turns the address into one active line, which selects one cell.
- The **data lines** carry the content, for example 8 bits at a time.
- A **write signal** says whether the selected cell should be read or changed.

With 10 address lines and 8 data lines you have 1024 cells of one byte. Each extra address line doubles the number of cells. An extra data line makes each cell one bit wider.

<!-- level: advanced -->

There are two common ways to build a cell. **Static RAM** uses a loop of transistors much like a latch, usually six per bit. **Dynamic RAM** stores a tiny charge on a capacitor with a single transistor. It is far denser and cheaper, but the charge leaks away, so each cell has to be refreshed many times per second. The main memory of most computers is dynamic.

"Any cell directly" does not quite mean "any cell in the same time". The cells lie in a grid of rows and columns, and a second read from an open row is quicker than a read from a new one. The simple picture is right about what memory does, and only roughly right about how fast.


## One card after another {#fetch-execute-cycle}
<!-- locator: Idea 2 -->
<!-- concept: fetch-execute-cycle -->
<!-- level: beginner -->

A cook works from numbered cards in a box. One finger points to the number of the next card.

- Take the card that the finger points to.
- Move the finger on by one.
- Do what the card says. Then start again.

A card might say: "Take what lies in box 20." Or: "Add what lies in box 21."

One kind of card is special: "Go to card 3." It moves the finger. With it, a few cards can keep the cook busy for hours.

A processor does just this, and nothing else. It does it billions of times per second.

<!-- level: intermediate -->

A simple processor holds a few values in registers:

- the **program counter**: the address of the next instruction
- the **instruction register**: the instruction being worked on
- the **accumulator**: the value being calculated

The cycle: **fetch** the instruction at the program counter and move the counter on by one, **decode** it, **execute** it. For example, starting at address 0:

```text
0  LOAD 20    accumulator = cell 20
1  ADD 21     accumulator = accumulator + cell 21
2  STORE 22   cell 22 = accumulator
3  HALT       stop
```

A **jump** puts a new address into the program counter. A **conditional jump** does so only if, say, the accumulator is 0. This is how loops and decisions are made.

<!-- level: advanced -->

Here the program lies in the same memory as its data. This **stored-program** design is often named after John von Neumann, who described it in a report of 1945. The credit is disputed, since the report drew on work with J. Presper Eckert, John Mauchly and others, whose names it left out.

In a **Harvard** design, instructions and data have separate memories. Many small chips in household devices work like that.

The simple cycle describes what a program can rely on, and not what happens inside a modern chip. There, many instructions are in progress at once, and some are done out of order. The hardware takes care that the results are the same as if they had been done one by one.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Code, chapter 19 on memory, chapter 22 on registers, and chapter 24 on loops and jumps.
- [Dive into Systems: the processor's execution of instructions](https://diveintosystems.org/book/C5-Arch/instrexec.html), a free online textbook.
