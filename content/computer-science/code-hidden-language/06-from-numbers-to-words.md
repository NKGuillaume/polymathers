---
slug: from-numbers-to-words
title: From numbers to words
objectives:
- Translate small programs between assembly and machine code
- Say what an operating system and a compiler add
concepts:
- machine-code-and-assembly
- systems-and-languages
exercises:
- key: machine-code-and-assembly-recall-1
  concept: machine-code-and-assembly
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an assembler do?
  options:
  - text: It turns instruction names into bits
    correct: true
  - text: It runs the program one line at a time
    note: Running it is the job of the processor.
  - text: It checks that the program solves the right problem
    note: It can find an unknown name, but it does not know what you want.
  reference_answer: It translates, mostly line by line.
  difficulty: 1
- key: machine-code-and-assembly-recall-2
  concept: machine-code-and-assembly
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a label in assembly?
  options:
  - text: A name for an address
    correct: true
  - text: A comment for human readers
    note: Comments are dropped. A label is turned into an address.
  - text: A name for an instruction, such as ADD
    note: This is a mnemonic. It stands for an opcode.
  reference_answer: You jump to a name, and the assembler fills in the number.
  difficulty: 1
- key: machine-code-and-assembly-apply-1
  concept: machine-code-and-assembly
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In our machine, ADD has the opcode 0010, and the last four bits are the cell. Which bits mean ADD 14?
  options:
  - text: 0010 1110
    correct: true
  - text: 0010 0110
    note: The operand here is 6. 14 is $8 + 4 + 2$.
  - text: 1110 0010
    note: The two halves have changed places. The opcode comes first.
  reference_answer: Opcode 0010, operand 1110.
  difficulty: 2
- key: systems-and-languages-recall-1
  concept: systems-and-languages
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a compiler do?
  options:
  - text: It translates source code
    correct: true
  - text: It carries out source code itself, line by line
    note: This describes an interpreter.
  - text: It shares the disk and the screen between programs
    note: This is the work of the operating system.
  reference_answer: It often translates into machine code, before the program runs.
  difficulty: 1
- key: systems-and-languages-recall-2
  concept: systems-and-languages
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does an ordinary program save a file?
  options:
  - text: It asks the operating system
    correct: true
  - text: It controls the parts of the disk by itself
    note: It would need to know every kind of disk. The operating system hides this.
  - text: It asks the compiler that produced it
    note: The compiler did its work earlier. It is not needed while the program runs.
  reference_answer: It makes a system call, and the kernel does the rest.
  difficulty: 1
- key: systems-and-languages-apply-1
  concept: systems-and-languages
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program in the language C runs on your laptop. Now it should run directly on a device with a different
    instruction set. What is the usual way?
  options:
  - text: Compile the source for the new device
    correct: true
  - text: Copy the machine code from the laptop to the device
    note: The device does not know these instructions.
  - text: Write the program again in the assembly of the device
    note: This is possible but needless. The compiler does this work for you.
  reference_answer: The source stays, and only the translation is new. Parts that depend on the system may need
    changes.
  difficulty: 2
- key: systems-and-languages-connect-1
  concept: systems-and-languages
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In our small machine, price is in cell 8, tax in cell 9 and total in cell 10. What could a compiler produce
    for `total = price + tax`?
  options:
  - text: LOAD 8, ADD 9, STORE 10
    correct: true
  - text: LOAD 10, ADD 8, STORE 9
    note: This adds the price to the old total, and overwrites the tax.
  - text: STORE 8, ADD 9, LOAD 10
    note: This overwrites the price, and the result is lost at the end.
  reference_answer: Get the first value, add the second, and put the result away.
  difficulty: 3
- key: machine-code-and-assembly-do-1
  concept: machine-code-and-assembly
  kind: check
  dimension: application
  format: blanks
  prompt: LOAD is 0001, ADD is 0010 and STORE is 0011. The last four bits are the cell. Complete the machine code.
  code: true
  text: |-
    LOAD 9     0001 {{1001}}
    ADD 5      {{0010}} 0101
    STORE 12   0011 {{1100}}
  decoys:
  - '0100'
  - '1010'
  reference_answer: 9 is $8 + 1$, and 12 is $8 + 4$.
  difficulty: 2
- key: machine-code-and-assembly-do-2
  concept: machine-code-and-assembly
  kind: check
  dimension: application
  format: sort
  prompt: Which form is it?
  groups:
    Machine code:
    - 0001 1010
    - 0010 1110
    Assembly:
    - ADD 14
    - JUMP again
  reference_answer: Machine code is only bits. Assembly has names, and a label such as "again".
  difficulty: 2
- key: machine-code-and-assembly-solve-3
  concept: machine-code-and-assembly
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This program should add cells 13 and 14 and store the sum in cell 15. LOAD is 0001, ADD is 0010, STORE
    is 0011 and HALT is 0000. Find the wrong line and fix it.
  code: true
  lines:
  - 0001 1101
  - 0010 1110
  - 0011 1110
  - 0000 0000
  wrong: 2
  fix: 0011 1111
  decoys:
  - 0001 1111
  - 0011 1101
  reference_answer: 15 is 1111. The old line would overwrite cell 14.
  difficulty: 2
- key: systems-and-languages-do-1
  concept: systems-and-languages
  kind: check
  dimension: application
  format: order
  prompt: Order these layers from the bottom to the top. Each one is built from the one before, or runs on it.
  items:
  - Transistors
  - Logic gates
  - Adders and registers
  - The processor
  - The operating system
  - An app
  reference_answer: Each layer uses the one below, and hides its details.
  difficulty: 2
- key: systems-and-languages-do-2
  concept: systems-and-languages
  kind: check
  dimension: application
  format: sort
  prompt: Whose job is it?
  groups:
    Operating system:
    - Decide which program may use the printer now
    - Keep track of the files on the disk
    Compiler:
    - Turn a loop into jump instructions
    - Report a line that breaks the grammar of the language
  reference_answer: The compiler works on source code. The operating system works while programs run.
  difficulty: 2
- key: systems-and-languages-solve-3
  concept: systems-and-languages
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The source says: if x is 0, then y becomes 5. Cell 8 holds x, cell 9 holds the number 5, and y is cell
    10. JUMPZ jumps if the accumulator is 0, and JUMPNZ jumps if it is not 0. Find the wrong line of the translation
    and fix it.'
  code: true
  lines:
  - 0  LOAD 8
  - 1  JUMPZ 4
  - 2  LOAD 9
  - 3  STORE 10
  - 4  HALT
  wrong: 1
  fix: 1  JUMPNZ 4
  decoys:
  - 1  JUMPNZ 2
  - 1  JUMPZ 2
  reference_answer: The two middle steps have to be skipped when x is not 0.
  difficulty: 2
- key: machine-code-and-assembly-distinguish-1
  concept: machine-code-and-assembly
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: In our machine, LOAD is 0001, ADD is 0010 and STORE is 0011. Take the instruction 0011 0010 apart.
  text: |-
    The opcode means {{STORE}}.
    The operand is cell {{2}}.
    In hexadecimal the whole instruction is {{32}}.
  decoys:
  - ADD
  - "3"
  - "50"
  replies:
  - piece: "3"
    note: 3 is the opcode, 0011. The operand is the last four bits.
  - piece: "50"
    note: 50 is the value in decimal. In hexadecimal each half is one digit.
  - piece: ADD
    note: ADD is 0010. Here that is the second half, which is the operand.
  reference_answer: The first four bits say what to do, the last four with which cell.
  difficulty: 3
- key: machine-code-and-assembly-transfer-1
  concept: machine-code-and-assembly
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: "A toy robot has 8-bit instructions: 3 bits for the opcode, then 5 for the operand. What are its limits?"
  text: |-
    Kinds of instruction, at most: {{8}}
    Cells it can name: {{32}}
  decoys:
  - "3"
  - "5"
  - "256"
  replies:
  - piece: "3"
    note: 3 is the number of opcode bits. They give $2^3$ patterns.
  - piece: "5"
    note: 5 is the number of operand bits. They give $2^5$ patterns.
  - piece: "256"
    note: 256 counts all 8 bits together, but they are split between two parts.
  reference_answer: $2^3 = 8$ opcodes and $2^5 = 32$ cells.
  difficulty: 3
- key: systems-and-languages-distinguish-1
  concept: systems-and-languages
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Who does each job?
  groups:
    Compiler:
    - Translates the source before it runs
    Interpreter:
    - Reads source code and carries it out
    Operating system:
    - Shares the screen between programs
    - Answers a system call to open a file
  replies:
  - piece: Translates the source before it runs
    note: Its result is a program in other instructions, to be run later.
  - piece: Reads source code and carries it out
    note: It is itself the program that does what your code says.
  - piece: Shares the screen between programs
    note: This goes on while programs run, whatever language they were written in.
  - piece: Answers a system call to open a file
    note: The kernel serves running programs.
  reference_answer: A compiler translates, an interpreter carries out source code, and the operating system serves running programs.
  difficulty: 3
- key: systems-and-languages-transfer-1
  concept: systems-and-languages
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A camera app takes a photo. Put the events in order. Two are not needed.
  items:
  - The app asks for a photo with a system call
  - The kernel checks that the app may do this
  - The kernel has the camera take a picture
  - The picture is handed to the app
  - The app adds a frame to the picture
  decoys:
  - The app drives the camera chip itself
  - The compiler checks that the app may do this
  replies:
  - piece: The app drives the camera chip itself
    note: An ordinary program asks the operating system, which knows the hardware.
  - piece: The compiler checks that the app may do this
    note: The compiler did its work before the app ran.
  reference_answer: The app asks, the kernel decides and acts, and then the app works on the result.
  difficulty: 3
---

## Names instead of numbers {#machine-code-and-assembly}
<!-- locator: Idea 1 -->
<!-- concept: machine-code-and-assembly -->
<!-- level: beginner -->

You tap a friend's name on your phone. The phone dials a number. You remember names, and the machine needs numbers.

Programs have the same problem. The processor knows only bits. In a small imaginary machine, the first four bits say what to do:

- 0001: LOAD
- 0010: ADD
- 0011: STORE

The last four bits say which memory cell. So **0001 1010** means "LOAD cell 10".

Nobody likes to read that. So people write LOAD 10, and a program looks up the bits. The names are called **assembly**. The program is called an **assembler**. The bits are **machine code**.

<!-- level: intermediate -->

An instruction has an **opcode**, which says what to do, and often an **operand**, which says what to do it with. In our machine, 0001 1010 has the opcode 0001 and the operand 1010, which is 10. In hexadecimal it is 1A.

An **assembler** turns each line of assembly into the matching instruction. It also lets you use **labels**: you write JUMP again, and it fills in the address of the line that is called "again". If you insert a line, the addresses are worked out afresh.

The set of instructions that a processor knows is its **instruction set**. Machine code for one instruction set does not run directly on another.

<!-- level: advanced -->

Our imaginary machine shows a real trade-off. With 4 bits for the address it can reach only 16 cells, and with 4 bits for the opcode it can have only 16 kinds of instruction. Wider instructions lift both limits but take up more memory. Some real instruction sets use one fixed length. Others mix short and long instructions, which saves space and makes decoding harder.

"One line, one instruction" is a good first rule, but not a strict one. Many assemblers offer handy lines that become two or more instructions. The way back is harder too: a **disassembler** recovers the instructions, but usually not the labels and comments.


## Help from above {#systems-and-languages}
<!-- locator: Idea 2 -->
<!-- concept: systems-and-languages -->
<!-- level: beginner -->

You arrive at a hotel. You do not look for a free room, make the bed and repair the heating. You ask at the desk.

For programs, the **operating system** is the desk. It starts other programs. It looks after the disk, the screen and the network. A program only says: "Please save this file."

And how do people write programs? They write a line like this:

`total = price * 3`

A **compiler** turns such a line into the small steps that the processor knows. One line may become many instructions. You think about prices, and not about memory cells.

<!-- level: intermediate -->

The core of an operating system is the **kernel**. A program asks it for a service through a **system call**, for example to open a file. The program does not need to know which disk is built in. The kernel also decides who may use a device at a given time.

A **higher-level language** hides opcodes and addresses. There are two basic ways to run it:

- A **compiler** translates the source code, often into machine code, before the program runs.
- An **interpreter** is a program that reads the source code and carries it out itself.

The same source can be compiled for several instruction sets. This makes it **portable**.

<!-- level: advanced -->

The line between the two ways is blurred. The usual version of Python first compiles your code to simpler instructions called bytecode, and then interprets these. Many JavaScript engines compile the busiest parts to machine code while the program runs.

An operating system is itself only a program made of instructions. To stop other programs from taking over, it needs help from the hardware, which reserves some instructions for the kernel.

The layers add no new power in principle: all that Python can compute, our gates could compute too, given enough memory. What they add is reach. They make it possible for people to build and understand large programs, at some cost in speed and control.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Code, chapter 26 on the operating system, and chapter 27 on coding.
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/), a free book by Remzi and Andrea Arpaci-Dusseau.
