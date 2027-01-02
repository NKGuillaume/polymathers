---
slug: moving-live-data-without-losing-any
title: Moving live data without losing any
objectives:
- Put copying, catching up, comparing and switching into an order that loses nothing
- Find out by comparing records, not totals, that nothing is missing
concepts:
- moving-live-data
exercises:
- key: order-of-the-move
  concept: moving-live-data
  kind: check
  dimension: application
  format: order
  items:
  - Begin writing down every change
  - Copy all the old bookings
  - Apply the changes written down
  - Compare both, booking by booking
  - Switch over to the new one
  decoys:
  - Delete the old database
  replies:
  - piece: Delete the old database
    note: Not today. It’s your way back, and your proof.
  - piece: Copy all the old bookings
    before: Begin writing down every change
    note: Whatever is booked while it’s copying would be in neither pile.
  prompt: The bookings move into the new database while patients keep booking. Bring the steps into order.
  reference_answer: First catch the changes. Otherwise, those made during the copy are lost.
  difficulty: 2
- key: order-of-the-move-2
  concept: moving-live-data
  kind: check
  dimension: application
  format: order
  items:
  - Ask all to call out what they change
  - Copy the board
  - Add what was called out
  - Go through line by line together
  - Everyone writes on the new one
  decoys:
  - Wipe the old board
  replies:
  - piece: Wipe the old board
    note: Wait until tomorrow. Someone’s sure to ask.
  - piece: Copy the board
    before: Ask all to call out what they change
    note: Then you’ll miss what changes at the top while you’re copying the bottom.
  prompt: You’re copying a whiteboard onto a new one while the others keep writing. Bring the steps into order.
  reference_answer: It’s the same move, only with chalk.
  difficulty: 2
  case_of: order-of-the-move
- key: same-count
  concept: moving-live-data
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - '#101  Kim    Mon 9:00'
  - '#102  Osei   Mon 9:30'
  - '#102  Osei   Mon 9:30'
  - '#104  Lopez  Mon 10:30'
  solved:
  - What could go wrong so that the total still fits?
  - Compare the ones, not the sum.
  - 'Smaller case: ten socks in, ten socks out. And still no pair?'
  parts:
  - kind: line
    ask: Tap the booking that shows something’s wrong.
    right: 3
    miss: Which one exists twice?
    reply: It was copied twice.
  - kind: choice
    ask: And still the total is right. How come?
    right:
    - One’s missing, and one’s there twice
    wrong:
    - t: The program has miscounted somewhere
      note: 'It counted right: 40,000 rows.'
    - t: A double one doesn’t count
      note: It counts like any other.
    reply: One too many, one too few. Together that’s zero.
  - kind: choice
    ask: How do you find the missing one?
    right:
    - Look up each number from the old one in the new one
    wrong:
    - t: Count again at night, when it’s quiet
      note: You’d get 40,000 again.
    - t: Ask all of the patients whether they have a booking
      note: 40,000 calls? There’s an easier way.
    reply: Does each one appear exactly once, and with the same time? The computer does it in a minute.
  prompt: 'After the copy: 40,000 bookings in the old one, 40,000 in the new one. “It matches!” Then you look at
    four of them.'
  reference_answer: 'The total says: “something *could* be right.” Only record by record tells you that it is.'
  difficulty: 2
- key: same-count-2
  concept: moving-live-data
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - '       old  new'
  - Ada     95   95
  - Ben     80   90
  - Cara    88   78
  solved:
  - What could go wrong so that the total still fits?
  - Compare the ones, not the sum.
  - 'Smaller case: ten socks in, ten socks out. And still no pair?'
  parts:
  - kind: line
    ask: Tap the grade that shows something’s wrong.
    right: 3
    miss: Compare the two columns in each line.
    reply: Ben’s gone from 80 to 90.
  - kind: choice
    ask: And still the sum is right. How come?
    right:
    - Another student has lost ten points
    wrong:
    - t: The sum is only checked once a year
      note: It was checked today.
    - t: Ten points don’t matter with so many
      note: The sum would show a single one.
    reply: 'Up by ten here, down by ten there: look at Cara.'
  - kind: choice
    ask: What would have shown it at once?
    right:
    - Comparing each student’s grade, old and new
    wrong:
    - t: Comparing the average of the whole school
      note: Same sum, same average.
    - t: Comparing how many students there are
      note: The same number, just with the wrong grades.
    reply: Line by line. That’s work for a machine, so let it do it.
  prompt: A school moves its grades. In the old one, all grades add up to 8,412, and in the new one as well. “It
    matches!” Then you look at four of them.
  reference_answer: Two mistakes can cancel each other out in the sum. Not in the lines.
  difficulty: 2
  case_of: same-count
- key: gap-in-the-move
  concept: moving-live-data
  kind: check
  dimension: application
  format: steps
  code:
  - 09:00  old one is in use
  - 10:00  copy starts
  - 12:00  begin to catch changes
  - 13:00  copy finished
  - 14:00  switched over
  solved:
  - When does catching begin, when does the copy end?
  - What happens in between?
  - 'Smaller case: you leave the house at 8, the mail’s forwarded from 9.'
  parts:
  - kind: line
    ask: Tap the line that comes too late.
    right: 3
    miss: What should have been there before the copy began?
    isLog: true
    reply: Changes are only caught from noon.
  - kind: number
    ask: How many bookings might be missing?
    right: 24
    slips:
    - t: 12
      note: That’s one hour. The copy started at 10.
    - t: 36
      note: From 10 to 12 it’s two hours.
    reply: 2 hours × 12.
  - kind: choice
    ask: Where do you get them back from?
    right:
    - From the old database, which is still there
    wrong:
    - t: From the backup of the night before
      note: They hadn’t been made yet.
    - t: From the patients, as soon as they call
      note: They’ll call when they’re standing at the door.
    reply: Look for everything entered between 10 and 12 and add it. That’s why the old one stays.
  prompt: Saturday. Look at the log of the move. About 12 bookings an hour come in.
  reference_answer: It wasn’t the copy that lost them. It was the two hours in which nobody wrote anything down.
  difficulty: 3
- key: gap-in-the-move-2
  concept: moving-live-data
  kind: check
  dimension: application
  format: steps
  code:
  - 10:00  begin to catch changes
  - 11:00  copy starts
  - 14:00  copy finished
  - 15:00  stop catching changes
  - 16:00  switched over
  solved:
  - When does catching begin, when does the copy end?
  - What happens in between?
  - 'Smaller case: you leave the house at 8, the mail’s forwarded from 9.'
  parts:
  - kind: line
    ask: Tap the line that comes too early.
    right: 4
    miss: What should only be done once the new one’s in use?
    isLog: true
    reply: From here on, changes are no longer caught. But the switch comes an hour later.
  - kind: number
    ask: How many orders might be missing?
    right: 30
    slips:
    - t: 60
      note: From 15:00 to 16:00 it’s one hour.
    - t: 15
      note: 30 an hour, and it’s a full hour.
    reply: 1 hour × 30.
  - kind: choice
    ask: How would you plan it next time?
    right:
    - Catch until after the switch
    wrong:
    - t: Catch only while the copy runs
      note: That’s what they did.
    - t: Switch over at a full hour
      note: The time on the clock isn’t the trouble.
    reply: Overlap on both sides. If something’s caught twice, that’s no harm, so long as the same number only counts
      once.
  prompt: A store moves its orders. Look at the log. About 30 orders an hour come in.
  reference_answer: Start catching *before* the copy, and stop *after* the switch.
  difficulty: 3
  case_of: gap-in-the-move
- key: live-recall-1
  concept: moving-live-data
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Four words for a move without loss. Finish it.
  reference_answer: Delete isn’t among them. That comes weeks later, if at all.
  difficulty: 1
  text: First {{catch}} the changes, then {{copy}}, then {{compare}} one by one, then {{switch}}.
  decoys:
  - guess
  - delete
- key: live-recall-2
  concept: moving-live-data
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Why does catching the changes come *before* the copy? Finish it.
  reference_answer: A little overlap costs nothing. A little gap costs bookings.
  difficulty: 2
  text: Then whatever changes {{during}} the copy is in at least one of the two piles. What’s {{double}} can be
    sorted out. What’s {{missing}} leaves no trace.
  decoys:
  - after
  - faster
- key: live-recall-3
  concept: moving-live-data
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Does it prove that the bookings are all there?
  reference_answer: “No errors” only means that the program didn’t stumble.
  difficulty: 2
  groups:
    Proves it:
    - Each number exists once in both, same content
    Isn’t enough:
    - Both have 40,000 rows
    - The copy reported no errors
  replies:
  - piece: Both have 40,000 rows
    note: One missing and one double give 40,000 as well.
- key: live-apply-1
  concept: moving-live-data
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The copy takes 3 hours. In that time, 12 bookings an hour are made and 5 are changed. How many changes
    have to be caught?
  reference_answer: '3 × 17. Changed ones count, too: the copy may already have taken the old time.'
  difficulty: 3
  answer: 51
  tolerance: 0
  unit: changes
- key: live-apply-2
  concept: moving-live-data
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: While catching up, the connection fails after 20 of 51 changes. You’re not sure about number 21. What
    makes it safe to start over from 1?
  reference_answer: Apply it twice, same result. Then you can repeat as often as you like.
  difficulty: 3
  options:
  - text: Each change has a number and only counts once
    correct: true
  - text: There were only 51 of them, so it’s quick
    note: Quick, and then there are 20 doubles.
  - text: The connection hardly ever fails twice
    note: And the first 20 are already in there.
- key: live-distinguish-1
  concept: moving-live-data
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The clinic could also close the booking page from Sunday 2 am to 4 am, and copy in peace. In what case
    is that the better plan?
  reference_answer: 'Nobody writes, so nothing has to be caught. Ask how many bookings come in at that time: on
    most nights, none.'
  difficulty: 3
  options:
  - text: If nobody minds those two hours
    correct: true
  - text: If there are especially many bookings
    note: Then two hours might not be enough.
  - text: If the data is especially important
    note: Important data can be moved in peace, too. What matters is the break.
- key: live-transfer-1
  concept: moving-live-data
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You’re moving. The mail is forwarded from the 1st, but you leave the old place on the 28th. What’s the
    problem?
  reference_answer: Start the forwarding *before* you leave. Overlap beats a gap.
  difficulty: 3
  options:
  - text: Some days, mail goes to an empty place
    correct: true
  - text: The mail is going to arrive twice
    note: That’d be the smaller problem.
  - text: The mail carrier doesn’t know you yet
    note: From the 1st on, it finds you.
- key: live-connect-1
  concept: moving-live-data
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan can lose bookings. Fix it.
  reference_answer: Overlap on both sides, no gap.
  difficulty: 3
  lines:
  - Copy all the old bookings
  - Then begin to catch changes
  - Compare, then switch
  wrong: 1
  fix: Changes caught since before the copy
  decoys:
  - Then count the bookings once
  - Then wait for one hour
  replies:
  - piece: Then count the bookings once
    note: The number may fit by chance.
  - piece: Then wait for one hour
    note: In which 12 more come in.
---

## A copy takes time {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: moving-live-data -->
<!-- short -->

40,000 bookings have to go into the new database. The copy takes three hours. The clinic doesn’t stop for three hours, and neither do its patients.

<!-- figure: 1 -->

### When does the catching begin?
<!-- figure: 2 -->

### Better double than missing
<!-- figure: 3 -->

<!-- task: order-of-the-move -->

<!-- task: gap-in-the-move -->

## “The numbers match” {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: moving-live-data -->
<!-- short -->

### Delete the old one?
<!-- figure: 4 -->

<!-- task: same-count -->

### Tell a friend
**Catch, copy, catch up, compare, switch.** Overlap on both sides. Compare *record by record*, and keep the old one for a while.

Next puzzle: the new system’s running. The provider promises 99.9%. “That’s almost 100!” says Dr. Osei. **How many minutes are missing?**

## How a payment company does it {#full-1}
<!-- locator: Full text -->

Stripe moved hundreds of millions of subscriptions while payments kept running. They described it in four steps:

1. **Write to both,** the old table and the new one, and fill in the older entries.
2. **Read from the new one,** and for a while compare each answer with the old one.
3. **Write to the new one first,** and then to the old one.
4. **Remove the old one.**

It’s the same idea as here, only even more careful: they switch *reading* and *writing* one after the other. In between, a comparison keeps running that raises the alarm at the first difference.

When writing to both, one of the two can fail. Then they differ. So you need something that notices it and puts it right.

## How to compare 40,000 bookings {#full-2}
<!-- locator: Full text -->

You don’t do it by hand. Three checks, from cheap to thorough:

- **Count:** the same number in both? Takes a second, finds the crude mistakes.
- **Numbers:** does each booking number from the old one appear exactly once in the new one, and the other way around? That finds missing and double ones.
- **Content:** do name, day and time match? For that, the computer boils each row down to a short fingerprint and compares those.

Then look at a few odd cases yourself: a booking on February 29, a name with an accent, a canceled visit, one booked while the copy was running. That last one is the one it’s all about.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Online migrations at scale](https://stripe.com/en-gb/blog/online-migrations) Stripe’s four steps, in detail.
- [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) for the move as a whole.
