---
slug: the-kernel-steps-in
title: The kernel steps in
objectives:
- Tell interrupts, system calls and faults apart
- Translate a virtual address by hand
concepts:
- processes-and-signals
- virtual-memory
exercises:
- key: processes-and-signals-recall-1
  concept: processes-and-signals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a process?
  options:
  - text: A running program with its own state
    correct: true
  - text: A program file that is stored on the disk
    note: The file is only the recipe. It can be run many times at once.
  - text: A function that takes a long time to end
    note: One process runs many functions.
  reference_answer: Start the same program twice, and you have two processes.
  difficulty: 1
- key: processes-and-signals-recall-2
  concept: processes-and-signals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program is caught in an endless loop. How does the kernel get control back?
  options:
  - text: Through a timer interrupt
    correct: true
  - text: By waiting for the loop to end
    note: Then one bad program could block a whole core.
  - text: By asking the program to pause
    note: The program would never get round to answering.
  reference_answer: The hardware clock interrupts any program, whether it cooperates or not.
  difficulty: 1
- key: processes-and-signals-apply-1
  concept: processes-and-signals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    Every call of `fork` succeeds. How many lines are printed in total?
    ```c
    fork();
    fork();
    printf("hello\n");
    ```
  answer: 4
  tolerance: 0
  unit: lines
  reference_answer: After the first call there are 2 processes. Both make the second call, so there are 4, and each
    prints once.
  difficulty: 2
- key: virtual-memory-recall-1
  concept: virtual-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a page table do?
  options:
  - text: It maps virtual pages to physical ones
    correct: true
  - text: It lists the files that a process has open
    note: The kernel keeps a separate list for that.
  - text: It sorts the pages by how often they are used
    note: Its job is to translate.
  reference_answer: It is the storekeeper's book, with one for each process.
  difficulty: 1
- key: virtual-memory-recall-2
  concept: virtual-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a page fault mean?
  options:
  - text: The kernel has to step in for this page
    correct: true
  - text: The memory chip has a defect in this place
    note: The hardware works. The page is just not ready, or not allowed.
  - text: The program contains a mistake in any case
    note: Most page faults are normal, and the program never notices.
  reference_answer: 'The kernel then decides: prepare the page and repeat, or send a signal.'
  difficulty: 1
- key: virtual-memory-apply-1
  concept: virtual-memory
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Pages have 4096 bytes. A program reads the virtual address 13000. What is the offset within the page?
  answer: 712
  tolerance: 0
  reference_answer: $13000 = 3 \times 4096 + 712$. So it is page 3, offset 712, and translation does not change
    the offset.
  difficulty: 2
- key: virtual-memory-connect-1
  concept: virtual-memory
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two processes print the same address, but they find different values there. How is that possible?
  options:
  - text: Each process has its own page table
    correct: true
  - text: One of the two must have read a wrong value
    note: Both are right. They look in different places.
  - text: The kernel exchanges the values at each switch
    note: That would mean copying all of the memory. It changes only the table in use.
  reference_answer: The same virtual address leads to different physical pages. A context switch also changes the
    book.
  difficulty: 3
- key: processes-and-signals-do-1
  concept: processes-and-signals
  kind: check
  dimension: application
  format: sort
  prompt: Why does the kernel take over?
  groups:
    Interrupt, from outside:
    - The timer runs out
    - A network packet arrives
    System call, on purpose:
    - The program asks to open a file
    - The program asks for a new process
    Fault, in an instruction:
    - The program touches a page that is not in memory
    - The program writes to a read-only page
  reference_answer: Only the system call is a request by the program.
  difficulty: 2
- key: processes-and-signals-do-2
  concept: processes-and-signals
  kind: check
  dimension: application
  format: order
  prompt: You type a command into a Unix shell. Put the events in order.
  items:
  - The shell reads the command
  - The shell makes a child process with fork
  - The child loads the new program with exec
  - The program ends with an exit status
  - The shell collects the status with wait
  reference_answer: First the copy, then the exchange of the program. So the shell itself survives.
  difficulty: 2
- key: processes-and-signals-solve-3
  concept: processes-and-signals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The child should run ls while the parent waits for it. Here the wrong one runs ls. Find the line and fix
    it.
  code: true
  lines:
  - pid_t pid = fork();
  - if (pid < 0) return 1;
  - if (pid > 0) { execlp("ls", "ls", (char *)NULL); _exit(127); }
  - waitpid(pid, NULL, 0);
  wrong: 2
  fix: if (pid == 0) { execlp("ls", "ls", (char *)NULL); _exit(127); }
  decoys:
  - if (pid == 1) { execlp("ls", "ls", (char *)NULL); _exit(127); }
  - if (pid != 0) { execlp("ls", "ls", (char *)NULL); _exit(127); }
  reference_answer: fork returns 0 in the child. In the parent it returns the number of the child, which is above
    0.
  difficulty: 2
- key: virtual-memory-do-1
  concept: virtual-memory
  kind: check
  dimension: application
  format: blanks
  prompt: Pages have 4096 bytes. Translate the virtual address 8200. The page table maps its page to physical page
    5.
  text: The address lies in virtual page {{2}} at offset {{8}}. The physical address is 5 times 4096 plus the offset,
    which gives {{20488}}.
  decoys:
  - '1'
  - '4104'
  - '20480'
  reference_answer: $8200 = 2 \times 4096 + 8$. The page changes, and the offset stays.
  difficulty: 2
- key: virtual-memory-do-2
  concept: virtual-memory
  kind: check
  dimension: application
  format: order
  prompt: A program reads from a page that has been moved to the disk. Put the events in order.
  items:
  - The program reads an address in the page
  - The hardware raises a page fault
  - The kernel loads the page into memory
  - The kernel enters the page in the page table
  - The same instruction runs again, and succeeds
  reference_answer: The program does not notice any of this, apart from the delay.
  difficulty: 2
- key: virtual-memory-solve-3
  concept: virtual-memory
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Each of these causes a page fault. What does the kernel normally do?
  groups:
    Prepares the page, and goes on:
    - The page was moved out to the disk
    - A new heap page is used for the first time
    Sends the signal SIGSEGV:
    - The program writes to its read-only code
    - The program reads through a null pointer
  reference_answer: 'A fault is a question to the kernel: is this access allowed, and just not prepared yet?'
  difficulty: 2
- key: processes-and-signals-distinguish-1
  concept: processes-and-signals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it `fork` or `exec`?
  groups:
    fork:
    - Makes a second process
    - Returns in both the parent and the child
    exec:
    - Swaps in another program
    - On success, never returns to the old code
  replies:
  - piece: Makes a second process
    note: Only `fork` adds a process.
  - piece: Returns in both the parent and the child
    note: After `fork`, two processes go on from the same line.
  - piece: Swaps in another program
    note: The process stays, and its program changes.
  - piece: On success, never returns to the old code
    note: The old program is gone, so there is nothing to return to.
  reference_answer: '`fork` copies the process. `exec` keeps the process and replaces the program in it.'
  difficulty: 3
- key: processes-and-signals-transfer-1
  concept: processes-and-signals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A web server should save its data before it stops. Put a safe clean stop in order. Two steps are not needed.
  items:
  - The server installs a handler
  - '`SIGTERM` arrives'
  - The handler sets a flag
  - The main loop sees the flag
  - The server saves its data and exits
  decoys:
  - The handler saves all the data itself
  - '`SIGKILL` arrives, and the handler runs'
  replies:
  - piece: The handler saves all the data itself
    note: A handler can interrupt almost anything, even a half finished write. It should only take note.
  - piece: '`SIGKILL` arrives, and the handler runs'
    note: '`SIGKILL` cannot be caught, so no handler runs.'
  reference_answer: The handler does very little. The real work happens in the normal flow of the program.
  difficulty: 3
- key: virtual-memory-distinguish-1
  concept: virtual-memory
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Which of these causes a page fault, and not just a cache miss?
  options:
  - text: Reading a page that was moved to disk
    correct: true
  - text: Reading data that is in RAM but not cached
    note: The hardware fetches the line by itself. The page is ready.
  - text: Reading a line that another line pushed out
    note: That is a conflict miss inside the cache. The page is still in memory.
  - text: Reading the next line of a mapped page
    note: The page is already mapped, so at most a line is fetched.
  reference_answer: A cache miss is handled by the hardware. A page fault calls in the kernel, because the page
    is not ready.
  difficulty: 3
- key: virtual-memory-transfer-1
  concept: virtual-memory
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A database uses 1000 pages of memory. It calls `fork`, so that the child can write a backup. While the
    child only reads, the parent changes data in 30 different pages. How many physical pages do the two now use
    together?
  answer: 1030
  tolerance: 0
  unit: pages
  reference_answer: 'After `fork` they share all pages. Only a page that is written gets copied: $1000 + 30$.'
  difficulty: 3
---

## One player, twenty boards {#processes-and-signals}
<!-- locator: Idea 1 -->
<!-- concept: processes-and-signals -->
<!-- level: beginner -->

A chess master plays against twenty people at once. The master makes a move, walks on, and makes the next move at another table.

Each board stays as it was. So each guest has the feeling of a game of their own.

A clock tells the master when to move on. Otherwise one slow guest could keep the master for ever.

A computer runs many programs in this way. Each running program is a **process**. The **kernel**, the core of the operating system, decides who is next.

<!-- level: intermediate -->

A **process** is a program in execution, with its own memory, registers and open files. Swapping one for another is a **context switch**.

The kernel takes over in three typical cases:

- **Interrupt**: a signal from outside, such as the timer or the network card.
- **System call**: the program asks for a service, such as opening a file.
- **Fault**: an instruction cannot be completed.

On Unix systems, `fork` makes a copy of the process, the **child**. It returns 0 in the child, and the child's number in the parent. `exec` replaces the program in a process with another one.

A **signal** is a short message to a process: `SIGINT` after Ctrl+C, `SIGSEGV` after a forbidden memory access.

<!-- level: advanced -->

These exceptions are not the ones of `try` and `except`, which a language handles without the kernel. The two can meet: Python turns `SIGINT` into a `KeyboardInterrupt`.

A program may install a **handler** for most signals, but `SIGKILL` and `SIGSTOP` cannot be caught. A handler can interrupt the program almost anywhere, even in the middle of `printf`, so it should do very little, such as setting a flag. Signals of the ordinary kind do not queue: if three children end at nearly the same time, there may be one `SIGCHLD`.

A child that has ended stays in the process table as a **zombie** until its parent collects its status with `wait`. Windows has no direct `fork`: a new process is started with its program in one step.


## The storekeeper's book {#virtual-memory}
<!-- locator: Idea 2 -->
<!-- concept: virtual-memory -->
<!-- level: beginner -->

Many people rent space in one storehouse. Each of them numbers their own boxes: 1, 2, 3.

"Bring me my box 2." The storekeeper looks in the book for *this* customer: box 2 is on shelf 71. For another customer, box 2 is on shelf 8.

Nobody can ask for a stranger's box, since it is not in their book. And if the shelves are full, boxes that are rarely used go to a cellar. The customer notices only that it takes longer.

Memory works this way. Each process has its own book.

<!-- level: intermediate -->

A program uses **virtual addresses**. Memory is divided into **pages**, often of 4096 bytes. The **page table** of the process says which physical page belongs to which virtual one.

To translate, split the address. With 4096 bytes per page, 10000 is page 2, offset 1808, since $2 \times 4096 + 1808 = 10000$. The page is replaced, and the offset stays.

A small cache of recent translations, the **TLB**, makes this fast.

If a page is not ready, the hardware raises a **page fault**, and the kernel steps in. It may load the page and repeat the instruction. If the access is not allowed, the process gets a `SIGSEGV`, the "segmentation fault".

<!-- level: advanced -->

The same trick serves several purposes. Processes are **isolated**. A page can be **read-only** or closed to execution. A shared library lies in physical memory once and appears in many processes. And after `fork`, parent and child share pages until one of them writes (**copy on write**), so the copy is cheap.

One table for all addresses would be huge, so page tables are trees with several levels, of which only the used branches exist.

A large virtual size does not mean that much memory is in use, as untouched pages may have no physical page yet. If the pages in active use exceed the memory, the system spends its time moving them (**thrashing**). Page sizes vary: Apple's own chips use 16 KB on macOS.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Computer Systems: A Programmer's Perspective, chapters 8 and 9, on exceptional control flow and on virtual memory. [The book's page](https://csapp.cs.cmu.edu/3e/home.html).
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) by Remzi and Andrea Arpaci-Dusseau, a free online book.
