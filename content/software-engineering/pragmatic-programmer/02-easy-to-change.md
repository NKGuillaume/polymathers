---
slug: easy-to-change
title: Code that is easy to change
objectives:
- Find knowledge that has been written down twice
- Judge whether two parts are independent
concepts:
- dont-repeat-yourself
- orthogonality
exercises:
- key: dont-repeat-yourself-recall-1
  concept: dont-repeat-yourself
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should not be repeated, according to DRY?
  options:
  - text: A piece of knowledge
    correct: true
  - text: Any line of code that looks the same
    note: Two lines may look the same by chance and mean different things.
  - text: The name of a variable
    note: Names may be reused freely in different places.
  reference_answer: It is about facts and rules, not about the look of the text.
  difficulty: 1
- key: dont-repeat-yourself-recall-2
  concept: dont-repeat-yourself
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which question shows whether knowledge has been duplicated?
  options:
  - text: '"If it changes, how many places must I change?"'
    correct: true
  - text: '"How many lines does this function have?"'
    note: Length says nothing about duplication.
  - text: '"Has this line been written somewhere before?"'
    note: Equal lines may hold different facts.
  reference_answer: More than one place means that the fact has more than one home.
  difficulty: 1
- key: dont-repeat-yourself-apply-1
  concept: dont-repeat-yourself
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The tax rate is a constant in the shop, a number in the invoice template, and a sentence in the help page.
    Which plan fits DRY?
  options:
  - text: One stored rate that all three read
    correct: true
  - text: A checklist of the three places to change
    note: This manages the duplication. It does not remove it.
  - text: A comment beside each number that names the others
    note: The comments are one more thing that must be kept in step.
  reference_answer: One home, and three readers.
  difficulty: 2
- key: orthogonality-recall-1
  concept: orthogonality
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When are two parts of a system orthogonal?
  options:
  - text: When one can change without the other
    correct: true
  - text: When they were written by different people
    note: Two people can write parts that depend heavily on each other.
  - text: When they never exchange any data
    note: They may well talk, through a narrow and stable interface.
  reference_answer: Independence of change is what counts.
  difficulty: 1
- key: orthogonality-recall-2
  concept: orthogonality
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which habit most often destroys orthogonality?
  options:
  - text: Many parts sharing global data
    correct: true
  - text: Splitting a program into small modules
    note: Small modules with clear borders support it.
  - text: Giving functions long names
    note: Names have no effect on dependence.
  reference_answer: Anybody may change global data, so everybody depends on everybody.
  difficulty: 1
- key: orthogonality-apply-1
  concept: orthogonality
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Changing the colour of a button meant changing the database code. What does this tell you?
  options:
  - text: Two unrelated concerns are tied together
    correct: true
  - text: The database is too slow for the buttons
    note: Speed is not the question here.
  - text: Colours must always be kept in the database
    note: They could be. But changing one should not touch the database code.
  reference_answer: Looks and storage change for different reasons, so they should be able to change apart.
  difficulty: 2
- key: orthogonality-connect-1
  concept: orthogonality
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two services use the same 3-line date helper. To remove it, someone suggests a shared library that both
    teams must release together. What is the best view?
  options:
  - text: 'Weigh it: the copy may cost less than the tie'
    correct: true
  - text: Always share it, since DRY allows no copies
    note: DRY is about knowledge. And sharing costs independence.
  - text: Never share code between two services
    note: Sharing is sensible for rules that really have to agree.
  reference_answer: Removing a copy adds a dependency. If three stable lines are the only gain, the tie may cost
    more.
  difficulty: 3
- key: dont-repeat-yourself-do-1
  concept: dont-repeat-yourself
  kind: check
  dimension: application
  format: sort
  prompt: Is knowledge being repeated?
  groups:
    Repeated knowledge:
    - The tax rate is typed in two files
    - A format is described in the code and in a manual
    Only looks alike:
    - The minimum age is 18, and so is the size of a tour group
  reference_answer: The two 18s change for different reasons. The tax rate changes everywhere at once.
  difficulty: 2
- key: dont-repeat-yourself-do-2
  concept: dont-repeat-yourself
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the test for duplication.
  text: 'Ask: if this {{changes}}, in how many {{places}} must I change it? The answer should be {{one}}.'
  decoys:
  - compiles
  - languages
  - none
  reference_answer: One home for each fact.
  difficulty: 2
- key: dont-repeat-yourself-solve-3
  concept: dont-repeat-yourself
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The price with tax is worked out in one place, except for one line. Find it and fix it.
  code: true
  lines:
  - RATE = 0.2
  - 'def with_tax(price): return price * (1 + RATE)'
  - total = with_tax(100)
  - invoice = 100 * 1.2
  wrong: 3
  fix: invoice = with_tax(100)
  decoys:
  - invoice = 100 * (1 + 0.2)
  - invoice = 120
  reference_answer: When the rate changes, the old line would silently keep the old one.
  difficulty: 2
- key: orthogonality-do-1
  concept: orthogonality
  kind: check
  dimension: application
  format: sort
  prompt: What happens when you change one thing?
  groups:
    Orthogonal:
    - A new button colour changes one style file
    - A new database changes one storage module
    Tied together:
    - A new report format changes the login code
  reference_answer: In an orthogonal design, a change stays where its reason is.
  difficulty: 2
- key: orthogonality-do-2
  concept: orthogonality
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the picture.
  text: 'In a good shower you can change the heat, and the {{flow}} stays the same. In code: you can change one
    module, and the {{others}} need no change. {{Global data}} often breaks this.'
  decoys:
  - colour
  - tests
  - A comment
  reference_answer: Anything that everybody can change ties everybody together.
  difficulty: 2
- key: orthogonality-solve-3
  concept: orthogonality
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A design for customer records. Find the choice that ties it to something outside its control.
  lines:
  - Each customer has a name.
  - Customers are identified by their phone number.
  - Orders refer to the customer's identifier.
  - A customer may have several addresses.
  wrong: 1
  fix: Customers are identified by a number that we create.
  decoys:
  - Customers are identified by their surname.
  - Customers are identified by their e-mail address.
  reference_answer: Phone numbers, names and e-mail addresses change for reasons that have nothing to do with your
    system.
  difficulty: 2
- key: dont-repeat-yourself-distinguish-1
  concept: dont-repeat-yourself
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: Rooms hold 8 people and passwords need 8 characters. The room size will change again, and the password
    rule will not follow it. Fix the line that repeats a fact.
  code: true
  lines:
  - SEATS = 8
  - 'def fits(n): return n <= 8'
  - 'def strong(pw): return len(pw) >= 8'
  wrong: 1
  fix: 'def fits(n): return n <= SEATS'
  decoys:
  - 'def fits(n): return n <= 10'
  - 'def strong(pw): return len(pw) >= SEATS'
  replies:
  - piece: 'def fits(n): return n <= 10'
    note: The room size still has two homes, and they now disagree.
  - piece: 'def strong(pw): return len(pw) >= SEATS'
    note: This joins two facts that only happen to share a number.
  reference_answer: The two uses of the room size are one fact. The password length is another.
  difficulty: 3
- key: dont-repeat-yourself-transfer-1
  concept: dont-repeat-yourself
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A board game will try other board sizes by editing only the first line. Fill the gaps.
  code: true
  text: |-
    SIDE = 8
    SQUARES = {{SIDE * SIDE}}
    LAST_INDEX = {{SQUARES - 1}}
  decoys:
  - '64'
  - '63'
  - SIDE + SIDE
  replies:
  - piece: '64'
    note: Right for a side of 8 only. The fact is written a second time.
  - piece: '63'
    note: This stays 63 when the side changes.
  - piece: SIDE + SIDE
    note: That is 16 for a side of 8, not the number of squares.
  reference_answer: Each value is worked out from the one fact it depends on.
  difficulty: 3
- key: orthogonality-distinguish-1
  concept: orthogonality
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which principle does each case break?
  groups:
    DRY:
    - The VAT rate is typed into two services
    - The age rule is written in the app and in SQL
    Orthogonality:
    - One global `mode` steers both billing and search
    - One function saves a user and draws the page
  replies:
  - piece: The VAT rate is typed into two services
    note: One fact has two homes.
  - piece: The age rule is written in the app and in SQL
    note: The same knowledge must be changed twice.
  - piece: One global `mode` steers both billing and search
    note: Two unrelated things share one switch, so changing one moves the other.
  - piece: One function saves a user and draws the page
    note: A change to the page puts the saving at risk.
  reference_answer: 'DRY: one fact, one home. Orthogonality: different facts do not share one.'
  difficulty: 3
- key: orthogonality-transfer-1
  concept: orthogonality
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Prices will soon be rounded to whole numbers. Map positions must be rounded to 5 decimals, whatever happens
    to prices. Fix the line.
  code: true
  lines:
  - PLACES = 2
  - 'def price(x): return round(x, PLACES)'
  - 'def position(x): return round(x, PLACES)'
  wrong: 2
  fix: 'def position(x): return round(x, 5)'
  decoys:
  - 'def price(x): return round(x, 0)'
  - 'def position(x): return round(x, PLACES + 3)'
  replies:
  - piece: 'def price(x): return round(x, 0)'
    note: Positions are still rounded to 2 decimals, and follow the shared setting.
  - piece: 'def position(x): return round(x, PLACES + 3)'
    note: It gives 5 decimals today, but 3 once prices drop to 0.
  reference_answer: Positions now have their own rule, so a change to prices leaves them alone.
  difficulty: 3
---

## One home for each fact {#dont-repeat-yourself}
<!-- locator: Idea 1 -->
<!-- concept: dont-repeat-yourself -->
<!-- level: beginner -->

The opening hours of a shop are painted on the door, printed on a flyer, and typed on the website. The hours change. The owner repaints the door and forgets the rest. Now customers come at the wrong time.

The trouble began long before the change: one fact was living in three places.

In code, give every fact **one home**. Everyone else asks there. Then a change is made once, and is right everywhere.

<!-- level: intermediate -->

**DRY** means "don't repeat yourself". What must not be repeated is *knowledge*: a rule, a format, a price, a decision.

Test: "If this changes, in how many places must I change it?" If the answer is more than one, the knowledge is duplicated, even if the lines look different.

It works the other way round as well. Two functions may contain the same line *by chance*:

- the smallest age for an account is 18
- the largest group on a tour is 18

They look alike, but change for different reasons. Joining them would be a mistake.

<!-- level: advanced -->

Removing duplication always creates a dependency. Two teams that share a library must now agree on its changes. Between services, some duplication is often cheaper than such a tie.

Early abstraction is a risk of its own. Sandi Metz put it as: duplication is far cheaper than the wrong abstraction. The usual signs of a wrong one are flags and special cases that pile up in the shared code. A rule of thumb is to wait for the third occurrence, unless the copies clearly hold the same rule.


## Knobs that do one thing {#orthogonality}
<!-- locator: Idea 2 -->
<!-- concept: orthogonality -->
<!-- level: beginner -->

In a good shower one knob sets the heat and another the flow. Turn one, and the other stays as it was.

In a bad shower, more water also means colder water. Each change needs a second change, which needs a third.

Two parts of a program are **orthogonal** if they are like the good shower: you can change one and the other does not notice.

<!-- level: intermediate -->

Ask: "If I change the needs behind one function, how many modules must change?" In an orthogonal design the answer is one.

Benefits:

- Changes stay local.
- Parts can be tested on their own.
- Errors stay near their cause.

Common ways to lose it: global data, functions that do two jobs, and code that copies the shape of an outside service. A phone number used as a customer's key ties your data to something that you do not control.

<!-- level: advanced -->

Orthogonality and DRY support each other but are not the same. DRY says that one fact has one home. Orthogonality says that different facts do not share one. A single "settings" module can satisfy the first and break the second.

Full independence does not exist: parts that never affect each other cannot form a system. The aim is that a dependency is visible, narrow and points at something stable. Commits give a cheap measure: if the same two files keep changing together, they are coupled, whatever the diagram says.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- The Pragmatic Programmer, chapter 2: A Pragmatic Approach.
- [Tips from the book](https://pragprog.com/tips/), listed by the publisher.
