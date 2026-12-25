---
slug: words-that-help
title: Words that help the reader
objectives:
- Write comments that add what the code cannot say
- Choose names that create the right picture
concepts:
- useful-comments
- precise-names
exercises:
- key: useful-comments-recall-1
  concept: useful-comments
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should a comment add?
  options:
  - text: Something that the code does not show
    correct: true
  - text: A translation of each line into English
    note: The reader can read the code.
  - text: The date and name of every change
    note: Version control keeps these better.
  reference_answer: Reasons, units, limits and promises are good candidates.
  difficulty: 1
- key: useful-comments-recall-2
  concept: useful-comments
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What can you learn from writing the interface comment first?
  options:
  - text: Whether the interface is simple
    correct: true
  - text: How fast the function will run
    note: A comment tells you nothing about that.
  - text: Which variables the code will use
    note: Those belong to the implementation.
  reference_answer: If it is hard to describe, it will be hard to use.
  difficulty: 1
- key: useful-comments-apply-1
  concept: useful-comments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which comment helps most beside `delay = 250`?
  options:
  - text: '"Milliseconds. Below 200 the sensor drops readings."'
    correct: true
  - text: '"Set the delay to 250."'
    note: The code already says this.
  - text: '"Important! Do not change this value!"'
    note: It warns, but gives neither the unit nor the reason.
  reference_answer: It gives the unit and the reason, and neither can be seen in the code.
  difficulty: 2
- key: precise-names-recall-1
  concept: precise-names
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two marks of a good name?
  options:
  - text: Precise and consistent
    correct: true
  - text: Short and funny
    note: Short can be fine, but the picture has to be clear.
  - text: Long and full of detail
    note: Extra words can hide the ones that matter.
  reference_answer: A clear picture, and one name for one thing.
  difficulty: 1
- key: precise-names-recall-2
  concept: precise-names
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You cannot find a good name for a class. What may that tell you?
  options:
  - text: It may not have one clear purpose
    correct: true
  - text: The language has too few words
    note: The difficulty usually lies in the thing itself.
  - text: Any name will do, such as `Manager`
    note: That hides the problem and does not solve it.
  reference_answer: Trouble with naming is a hint about the design.
  difficulty: 1
- key: precise-names-apply-1
  concept: precise-names
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A function `check_user()` returns true or false, and also deletes expired sessions. What is wrong with
    its name?
  options:
  - text: It hides that something is deleted
    correct: true
  - text: It should not contain the word `user`
    note: That word is accurate.
  - text: It is too short for a function
    note: Length is not the problem.
  reference_answer: A reader would call it freely, and lose sessions. Rename it or, better, split it.
  difficulty: 2
- key: precise-names-connect-1
  concept: precise-names
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A variable is `t = 30  # seconds to wait before retry`. How could a name do part of the comment''s work?'
  options:
  - text: '`retry_delay_seconds = 30`'
    correct: true
  - text: '`t30 = 30`'
    note: The number is in the value already. The meaning is still missing.
  - text: '`the_variable_for_waiting = 30`'
    note: Longer, but it does not give the unit or the purpose.
  reference_answer: The unit and the purpose are now visible wherever the name is used.
  difficulty: 3
- key: useful-comments-do-1
  concept: useful-comments
  kind: check
  dimension: application
  format: sort
  prompt: Is the comment useful?
  groups:
    Useful:
    - 0 means no limit
    - Sorted, because the search below relies on it
    Repeats the code:
    - Add one to i
    - Loop over all the users
  reference_answer: A useful comment tells you what you could not have read in the line itself.
  difficulty: 2
- key: useful-comments-do-2
  concept: useful-comments
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the advice.
  text: An {{interface}} comment tells callers what they need. An {{implementation}} comment says what the code
    does and {{why}}. If the first one is very long, the design may be too complicated.
  decoys:
  - hidden
  - who wrote it
  reference_answer: A comment that is hard to write is an early warning.
  difficulty: 2
- key: useful-comments-solve-3
  concept: useful-comments
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One comment here is of no use. Find it and replace it with one that helps.
  code: true
  lines:
  - '# Prices in cents, to avoid rounding errors'
  - price = 1999
  - '# Multiply price by 3'
  - total = price * 3
  wrong: 2
  fix: '# Three months are paid in advance'
  decoys:
  - '# Multiply price by three'
  - '# Calculate total'
  reference_answer: The code shows the multiplication. Only the comment can say where the 3 comes from.
  difficulty: 2
- key: precise-names-do-1
  concept: precise-names
  kind: check
  dimension: application
  format: sort
  prompt: Does the name create a clear picture?
  groups:
    Clear:
    - unpaid_invoices
    - is_visible
    - disk_block
    Vague:
    - data2
    - do_stuff
    - the_info
  reference_answer: Could someone guess the meaning without seeing the code around it?
  difficulty: 2
- key: precise-names-do-2
  concept: precise-names
  kind: check
  dimension: application
  format: order
  prompt: Order these names for the same value from the vaguest to the most precise.
  items:
  - x
  - delay
  - retry_delay
  - retry_delay_seconds
  reference_answer: Each one adds something that the reader would otherwise have to look for.
  difficulty: 2
- key: precise-names-solve-3
  concept: precise-names
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One name tells a lie. Find it and fix it.
  code: true
  lines:
  - users = load_users()
  - first_user = users[-1]
  - count = len(users)
  wrong: 1
  fix: last_user = users[-1]
  decoys:
  - a_user = users[-1]
  - first = users[-1]
  reference_answer: In Python the index -1 is the last item. A name that lies is worse than a vague one.
  difficulty: 2
- key: useful-comments-distinguish-1
  concept: useful-comments
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '`unique_emails(list)` removes repeats. Callers do not read its body. Which kind of comment is each note?'
  groups:
    Interface comment:
    - Capitals are ignored when comparing
    - The first spelling of each address is kept
    Implementation comment:
    - A set avoids a second loop over the list
    - Lower-casing once here keeps the loop fast
  replies:
  - piece: Capitals are ignored when comparing
    note: A caller must know this to predict the result.
  - piece: The first spelling of each address is kept
    note: It tells the caller what comes back.
  - piece: A set avoids a second loop over the list
    note: It explains a choice inside the body.
  - piece: Lower-casing once here keeps the loop fast
    note: Only someone changing the body needs this.
  reference_answer: An interface comment serves the caller. An implementation comment serves whoever edits the body.
  difficulty: 3
- key: useful-comments-transfer-1
  concept: useful-comments
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A report loops over `rows[:-1]`, so it skips the last row. The last row of the sheet holds the column
    totals. Which comment helps the next reader most?
  options:
  - text: The last row holds totals, not a sale
    correct: true
  - text: Loop over all rows except the last one
    note: The code already says this.
  - text: 'Careful: think hard before you edit this'
    note: It warns, but does not say what the danger is.
  reference_answer: Without the reason, the next reader may take the slice for a mistake and remove it.
  difficulty: 3
- key: precise-names-distinguish-1
  concept: precise-names
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each item is a name, then what it really holds or does. Judge the name.
  groups:
    Precise:
    - '`max_retries`: the retry limit'
    - '`size_bytes`: a size in bytes'
    Vague:
    - '`flag`: whether an order is paid'
    - '`data`: last week''s sales'
    Misleading:
    - '`user_count`: a list of users'
    - '`get_total()`: also empties the cart'
  replies:
  - piece: '`max_retries`: the retry limit'
    note: It says both what is counted and that it is a limit.
  - piece: '`size_bytes`: a size in bytes'
    note: The unit cannot be mistaken.
  - piece: '`flag`: whether an order is paid'
    note: Nothing is wrong in it, but it says nothing about paying.
  - piece: '`data`: last week''s sales'
    note: Almost anything could be called data.
  - piece: '`user_count`: a list of users'
    note: A reader expects a number.
  - piece: '`get_total()`: also empties the cart'
    note: A name starting with get promises that nothing changes.
  reference_answer: A vague name tells too little. A misleading name tells something false, which is worse.
  difficulty: 3
- key: precise-names-transfer-1
  concept: precise-names
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: The values are right and must stay. Each name should give the true unit, and one does not. Fix that line.
  code: true
  lines:
  - song_ms = 215000
  - song_minutes = song_ms / 1000
  - pause_ms = 2000
  wrong: 1
  fix: song_seconds = song_ms / 1000
  decoys:
  - song_minutes = song_ms / 60000
  - song_length = song_ms / 1000
  - song_ms = song_ms / 1000
  replies:
  - piece: song_minutes = song_ms / 60000
    note: This changes the value, and the values were already right.
  - piece: song_length = song_ms / 1000
    note: No longer false, but it drops the unit the other names give.
  - piece: song_ms = song_ms / 1000
    note: The value is in seconds, and the name now says milliseconds.
  reference_answer: Milliseconds divided by 1000 are seconds.
  difficulty: 3
---

## Say what the code cannot {#useful-comments}
<!-- locator: Idea 1 -->
<!-- concept: useful-comments -->
<!-- level: beginner -->

A sign on a door says "Door". Useless. You can see that it is a door.

Another sign says: "Do not lock. Fire exit for the second floor." *That* you could not have known.

Comments are the same. Do not repeat the code. Say what a reader cannot see: *why* it is so, what it promises, what to look out for.

<!-- level: intermediate -->

A poor comment:

`count = count + 1  # add one to count`

A good comment works at another level than the code:

- **Lower, more exact**: "Timeout in milliseconds. 0 means no limit."
- **Higher, the idea**: "Merge requests that arrive close together, to spare the server."

An **interface comment** says what a caller must know. An **implementation comment** says what the code does and why, not how line by line.

If you need a long comment to explain an interface, the design may be at fault. Writing the comment *first* shows this early.

<!-- level: advanced -->

Some say that good code needs no comments. Ousterhout disagrees: code cannot express reasons, the meaning of a value at its limits, or a promise that holds for future versions. If users must read the implementation, there is no abstraction.

The strongest argument against comments is that they go out of date. What helps is keeping them close to the code, not repeating the same thing in two places, and checking them in review. A commit message is a poor place for something that the next reader of the code needs, for hardly anyone will look for it there.


## A name is a tiny comment {#precise-names}
<!-- locator: Idea 2 -->
<!-- concept: precise-names -->
<!-- level: beginner -->

"Bring me the thing from the place." Your friend has no idea what you want.

"Bring me the red cup from the kitchen." Now they can see it.

A name in code should create a picture. `data`, `info` and `tmp2` create none. `unpaid_invoices` does.

And use one name for one thing. If "the cup" sometimes means the glass, someone will get wet.

<!-- level: intermediate -->

A good name is **precise** and **consistent**.

Precise: `block` in a file system may mean a block on the disk or a block in a file. The book tells of a bug that took months to find because of exactly this. `disk_block` and `file_block` would have prevented it.

Consistent: always use the same name for the same purpose, and never for another.

If no good name comes to mind, take it as a hint: perhaps the thing has no clear purpose, or has two.

<!-- level: advanced -->

How long should a name be? A guide is the distance between its definition and its last use. `i` is fine in a three-line loop, and poor in a function of 200 lines. The style of the Go language takes this further than Ousterhout likes, and he says so in the book.

Extra words can also harm. `user_object` and `name_string` add nothing. Booleans should read as statements: `is_visible` and not `visibility_flag`. A name that lies is worse than a vague one: `get_user()` that also creates a user will mislead even careful readers.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- A Philosophy of Software Design, the chapters on comments and on choosing names.
- [The book's page](https://web.stanford.edu/~ouster/cgi-bin/book.php) by John Ousterhout.
