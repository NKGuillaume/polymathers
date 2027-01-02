---
slug: checkpoint-school-district
title: 'Checkpoint: A school district'
objectives:
- Plan a move, set the targets and defend the plan, in a new setting
- Use the ideas of the unit where nobody has named them
concepts:
- joining-systems
- piece-by-piece
- moving-live-data
- downtime-budgets
- recovery-goals
- design-for-a-listener
- architecture-reviews
- claim-and-evidence
exercises:
- key: twelve-schools
  concept: piece-by-piece
  kind: check
  dimension: application
  format: steps
  solved:
  - What can you learn from the first one, and what would a mistake cost there?
  - Two systems, two bills. Until when?
  - 'Smaller case: try the new recipe on your family before the wedding.'
  parts:
  - kind: choice
    ask: Which school goes first?
    right:
    - A middle-sized one whose principal is keen
    wrong:
    - t: The largest one, then most of it is done
      note: And most of it is broken, if something’s wrong.
    - t: The one with four classes and no internet
      note: You’d hardly learn anything for the other eleven.
    reply: Normal enough to learn from, small enough to help in person.
  - kind: number
    ask: What does the *old one* cost during these 12 months, in dollars?
    right: 7200
    slips:
    - t: 13200
      note: That’s both of them.
    - t: 600
      note: That’s one month.
    reply: 12 × 600. That’s the price of being able to go back.
  - kind: choice
    ask: In month 3, grades go missing at one school. What now?
    right:
    - That school goes back, the others wait
    wrong:
    - t: All three go back, and the project stops
      note: The other two are fine. See what’s different there.
    - t: Carry on, or it’ll take 13 months
      note: Then you take the fault to nine more schools.
    reply: One step back for one school. That’s what the steps are for.
  prompt: 12 schools get a new system for grades. The old one costs \$600 a month, the new one \$500. One school
    a month is going to move.
  reference_answer: Slower, dearer, and no morning on which 12 schools stand still.
  difficulty: 2
- key: twelve-schools-2
  concept: piece-by-piece
  kind: check
  dimension: application
  format: steps
  solved:
  - What can you learn from the first one, and what would a mistake cost there?
  - Two systems, two bills. Until when?
  - 'Smaller case: try the new recipe on your family before the wedding.'
  parts:
  - kind: choice
    ask: Which depot goes first?
    right:
    - One with ordinary routes and a patient boss
    wrong:
    - t: The main depot with the night buses
      note: If it goes wrong, the city stands still.
    - t: The one with two buses for school trips
      note: It hardly has a plan. You wouldn’t learn much.
    reply: The first one is for learning.
  - kind: number
    ask: What do *both together* cost during these 8 months, in dollars?
    right: 5200
    slips:
    - t: 2400
      note: That’s the old one alone.
    - t: 650
      note: That’s one month.
    reply: 8 × 650.
  - kind: choice
    ask: All have moved. The old one’s still running, “just in case”. What do you do?
    right:
    - Set a date and turn it off for good
    wrong:
    - t: Leave it on, as $300 isn’t that much
      note: $3,600 a year, for something that nobody looks after.
    - t: Delete it all the same evening
      note: Keep a copy of the data. Someone will ask about last year.
    reply: Off on June 30, a copy of the data in the archive.
  prompt: A bus company with 8 depots gets a new plan for its drivers. The old one costs \$300 a month, the new
    one \$350. One depot a month is going to move.
  reference_answer: The last step is part of the plan. Give it a date, too.
  difficulty: 2
  case_of: twelve-schools
- key: grades-on-the-move
  concept: moving-live-data
  kind: check
  dimension: application
  format: steps
  code:
  - copy all grades
  - then start catching new ones
  - apply them
  - compare, then switch
  solved:
  - Which check would notice one missing and one double?
  - What about what’s entered during the copy?
  - 'Smaller case: 30 coats, 30 hooks. Is each one yours?'
  parts:
  - kind: line
    ask: Tap the line that has to come before the copy.
    right: 2
    miss: What happens to grades that are entered during the copy?
    reply: Those from the first two hours would be in neither pile.
  - kind: choice
    ask: “9,000 in the old one, 9,000 in the new one.” Is that enough?
    right:
    - No, one may be missing and one double
    wrong:
    - t: Yes, the same number means the same grades
      note: Ben has his twice, and Cara has none.
    - t: No, as 9,000 is too many to be counted
      note: A computer counts that in no time.
    reply: So look up each grade by student, subject and date.
  - kind: choice
    ask: It all matches. When do you delete the old one?
    right:
    - Not before report cards are out
    wrong:
    - t: Right away, or someone will enter more
      note: 'Lock it for that: read only.'
    - t: Never, as you can’t be too careful
      note: Grades aren’t kept forever. Ask how long.
    reply: Until then, every student has looked at their grades. 600 parents check better than you.
  prompt: In the evening, 9,000 grades are copied. It takes two hours. Teachers keep entering grades meanwhile.
    Look at the plan.
  reference_answer: Catch first, compare each one, keep the old one for a while.
  difficulty: 2
- key: grades-on-the-move-2
  concept: moving-live-data
  kind: check
  dimension: application
  format: steps
  code:
  - 09:00  copy starts
  - 10:15  card 2071 copied, $100
  - 10:40  card 2071 used, −$40
  - 12:00  copy finished
  solved:
  - Which check would notice one missing and one double?
  - What about what’s entered during the copy?
  - 'Smaller case: 30 coats, 30 hooks. Is each one yours?'
  parts:
  - kind: line
    ask: Tap the line that should worry you.
    right: 3
    miss: Cards were used in the meantime. Where did that go?
    isLog: true
    reply: The $40 was spent after the copy passed. The new one doesn’t know it.
  - kind: choice
    ask: 'The sum of all cards was compared at noon: a $40 difference. “That’s only 0.1%!” What do you say?'
    right:
    - “Somebody can spend those $40 twice”
    wrong:
    - t: “True, that’s well within the normal range”
      note: With money, there isn’t one.
    - t: “Then let’s round off both of the sums”
      note: Then the sums match, and the card still doesn’t.
    reply: A small difference has a cause. And the cause may well be larger.
  - kind: choice
    ask: How does the next try go?
    right:
    - Catch what’s spent before the copy starts
    wrong:
    - t: Copy faster, in one hour instead of three
      note: A shorter gap’s still a gap.
    - t: Ask customers not to use cards on Saturday
      note: Or you close for an hour at night. That’d be honest, too.
    reply: Then the $40 is in the list, and gets entered afterward.
  prompt: A store moves its gift cards while the shop’s open. 4,000 cards. Look at the log.
  reference_answer: The difference was the clue. Be glad that someone compared.
  difficulty: 2
  case_of: grades-on-the-move
- key: grades-day
  concept: downtime-budgets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Percent into minutes. Then ask: which minutes?'
  - What does an hour cost, and when?
  - 'Smaller case: a shop that’s closed on Sundays, and one that’s closed on Saturdays.'
  parts:
  - kind: number
    ask: For how many hours a month may it be down?
    right: 7.2
    slips:
    - t: 1
      note: 1 percent, not one hour.
    - t: 72
      note: That’s 10%.
    reply: 1% of 720.
  - kind: choice
    ask: The system was down for 6 hours, on the evening when report cards were due. Has the contract been broken?
    right:
    - No, 6 is less than 7.2
    wrong:
    - t: Yes, as it was the worst possible evening
      note: It was. The contract doesn’t know any evenings.
    - t: Yes, six hours are over one percent
      note: One percent is 7.2 hours.
    reply: Everything by the book, and 400 teachers up until midnight.
  - kind: fix
    ask: What do you add to the contract?
    text: at most 30 minutes {{on school days, 7 am to 10 pm}}
    tiles:
    - t: in every season of the year
      note: That leaves the evening as it was.
    - t: if at all possible
      note: Then it’s a wish.
    reply: Now it says which minutes matter.
  prompt: 'The district’s contract says: “99% per month, around the clock.” A month has 720 hours.'
  reference_answer: Same percentage, other evening. The target has to know the evening.
  difficulty: 2
- key: grades-day-2
  concept: downtime-budgets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Percent into minutes. Then ask: which minutes?'
  - What does an hour cost, and when?
  - 'Smaller case: a shop that’s closed on Sundays, and one that’s closed on Saturdays.'
  parts:
  - kind: number
    ask: For about how many minutes a month may it be off the air?
    right: 43
    slips:
    - t: 4
      note: That’s 99.99%.
    - t: 432
      note: That’s 99%.
    reply: 0.1% of 43,200.
  - kind: number
    ask: About how much does that cost in lost ads, in dollars? Count 40 minutes.
    right: 400
    slips:
    - t: 600
      note: That’s a whole hour.
    - t: 24000
      note: $600 an *hour*, not a minute.
    reply: Two thirds of 600.
  - kind: choice
    ask: A plan with 99.99% costs $1,000 more a month. Worth it?
    right:
    - No, it’d save under $400
    wrong:
    - t: Yes, a station mustn’t ever go silent
      note: It mustn’t? Then say what the silence costs.
    - t: You can’t work that out at all
      note: You just did.
    reply: For the same money, they could do a lot against silence on election night.
  prompt: A radio station pays for “99.9% per month”. A month has 43,200 minutes. An hour off the air costs $600.
  reference_answer: First the minutes, then the dollars, then the decision.
  difficulty: 2
  case_of: grades-day
- key: locked-files
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  solved:
  - Which copy has a version from *before*?
  - 'Lost: backward to the last copy. Away: forward to the next class.'
  - 'Smaller case: the dog eats the homework *and* the copy beside it.'
  parts:
  - kind: choice
    ask: What do you use?
    right:
    - The copy from Monday evening
    wrong:
    - t: The mirror, as it’s the most recent
      note: It’s the most recent locked version.
    - t: Neither, so you have to pay
      note: You’ve got a clean copy. It’s just older.
    reply: The virus couldn’t get at it.
  - kind: number
    ask: Teachers work from 8 am. How many hours of work are gone?
    right: 3
    slips:
    - t: 15
      note: Since the copy, but nobody works at night.
    - t: 11
      note: Nobody works from midnight to 8.
    reply: From 8 to 11.
  - kind: choice
    ask: 'It takes until Thursday at noon to be back. The superintendent: “Is that normal?” What do you say?'
    right:
    - “We never set a limit. Let’s do that now”
    wrong:
    - t: “Yes, it always takes two days or so”
      note: Always? It depends on what you prepare.
    - t: “No, somebody has worked too slowly”
      note: Too slow for which target?
    reply: How long the schools can do without it is for her to say. Then you can build for it.
  prompt: 'Tuesday, 11 am: a virus has locked all of the district’s files. There’s a mirror that repeats each change
    at once, and a copy from Monday at 8 pm, on a disk that isn’t connected.'
  reference_answer: One number looks back, one looks ahead. Both should have been settled in a calm week.
  difficulty: 2
- key: locked-files-2
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  solved:
  - Which copy has a version from *before*?
  - 'Lost: backward to the last copy. Away: forward to the next class.'
  - 'Smaller case: the dog eats the homework *and* the copy beside it.'
  parts:
  - kind: number
    ask: How many days of changes are gone?
    right: 5
    slips:
    - t: 2
      note: That’s until the next copy.
    - t: 7
      note: That’s the worst case, just before the next copy.
    reply: From Sunday to Friday.
  - kind: choice
    ask: 'The chief: “At most one day may be lost.” What changes?'
    right:
    - A copy each evening instead of each week
    wrong:
    - t: A faster computer for the roster
      note: It’d break with the same old copy.
    - t: A second stick, also copied on Sundays
      note: Two copies, both five days old.
    reply: The gap between copies is the most you can lose.
  - kind: choice
    ask: And how do you know that the copy’s any good?
    right:
    - Bring it back onto another computer once
    wrong:
    - t: The program always says “copy finished”
      note: It says that about empty files, too.
    - t: The stick is from a good brand
      note: Good brands also get lost in drawers.
    reply: Ten minutes, and you know how long it takes, too.
  prompt: A town’s fire station keeps its duty roster on one computer. Each Sunday at 6 pm, it’s copied onto a stick.
    On Friday at 6 pm, the computer breaks.
  reference_answer: A stick in a drawer becomes a plan once somebody’s tried it.
  difficulty: 2
  case_of: locked-files
- key: ten-minute-board
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: steps
  code:
  - We looked at four systems.
  - Both run in parallel for a year.
  - We need your yes to $6,000.
  solved:
  - What do they have to decide? Start there.
  - Which risk would change their minds if they knew?
  - 'Smaller case: “Can I have $20?” comes before the story.'
  parts:
  - kind: line
    ask: Tap the line that should come first.
    right: 3
    miss: What do they have to do at the end of the ten minutes?
    reply: They only find out in the third minute what it’s about.
  - kind: fix
    ask: How do you put the second line so that they understand it?
    text: For a year, {{we can go back at any time}}
    tiles:
    - t: we run a phased rollout
      note: Two board members nod. Nobody asks.
    - t: we’ve got a hybrid setup
      note: Like the car?
    reply: That’s what matters to them. How it’s done matters to you.
  - kind: choice
    ask: 'You know: in the old system, some grades from before 2015 are broken. What about that?'
    right:
    - Say so, and what you plan to do about it
    wrong:
    - t: Say it only if someone asks about 2015
      note: Nobody will. How could they know?
    - t: Leave it out, as it was like that before
      note: Then it’ll look as if you broke them.
    reply: One sentence now saves you a whole meeting in March.
  prompt: You’ve got ten minutes with the school board. They have to decide on $6,000 for the move. Look at your
    draft.
  reference_answer: The decision, what they get, what can go wrong. The rest if they ask.
  difficulty: 2
- key: ten-minute-board-2
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: steps
  code:
  - The weather will be great.
  - Everyone else may go.
  - It costs $80.
  - May I go on Friday?
  solved:
  - What do they have to decide? Start there.
  - Which risk would change their minds if they knew?
  - 'Smaller case: “Can I have $20?” comes before the story.'
  parts:
  - kind: line
    ask: Tap the line that should come first.
    right: 4
    miss: What do they have to decide?
    reply: Until then, they’re wondering what you’ve done.
  - kind: choice
    ask: 'Your father: “And what if the car breaks down?” You had that planned for the end. What do you do?'
    right:
    - 'Answer it now: who you’d call, and how'
    wrong:
    - t: Ask him to wait until you get to that
      note: He won’t hear a word of it until then.
    - t: Say that it’s never happened before
      note: That doesn’t answer his question.
    reply: His question is the one that his yes hangs on.
  - kind: choice
    ask: You know that Leo only got his license last month. What about that?
    right:
    - Say it yourself, and who’ll be driving
    wrong:
    - t: Wait and see if either of them asks about it
      note: They’ll find out. From Leo’s mother.
    - t: Say that he’s a very good driver
      note: That’s hiding it, only with more words.
    reply: What you say yourself is half as bad.
  prompt: You want your parents to let you travel to the sea with friends. Look at your draft.
  reference_answer: Same order as with the board. It works on parents, too.
  difficulty: 2
  case_of: ten-minute-board
- key: bad-day-for-buses
  concept: architecture-reviews
  kind: check
  dimension: application
  format: steps
  code:
  - 4:00  the list is put together
  - 5:00  drivers arrive
  - 5:30  each tablet loads the list
  - 6:00  buses leave
  solved:
  - 'Go line by line: what if that one’s missing?'
  - What would happen, and to whom?
  - 'Smaller case: one key for the whole gym, and the coach is ill.'
  parts:
  - kind: line
    ask: Tap the line where the day stops.
    right: 3
    miss: Which step can’t be done without the internet?
    reply: No list, and 40 drivers at the gate.
  - kind: fix
    ask: What’s the smallest change?
    text: 'at 8 pm: {{send tomorrow’s list ahead}}'
    tiles:
    - t: 'at 5:30: try it ten times'
      note: There’s no internet. Ten times.
    - t: 'without a list: don’t drive'
      note: 900 children at the bus stop.
    reply: Then there’s one from yesterday in any case. Good enough for one Monday.
  - kind: choice
    ask: Which sentence goes into your report?
    right:
    - '“No internet at 5:30: 40 buses without a list”'
    wrong:
    - t: “The design relies too much on technology”
      note: On which, and what happens then?
    - t: “I’d have solved it with an app, myself”
      note: Which would also need the internet.
    reply: When, what, to whom.
  prompt: 'A colleague’s design: each morning, the bus drivers get a list of who rides along. You send a day through
    it: *Monday, 5:30 am, the internet is down.*'
  reference_answer: You don’t need to know better. You only need to get up at 5:30, in your head.
  difficulty: 2
- key: bad-day-for-buses-2
  concept: architecture-reviews
  kind: check
  dimension: application
  format: steps
  code:
  - 7:00  food is delivered
  - 8:00  the cook checks allergies
  - 11:00  lunch is cooked
  - 12:00  lunch is handed out
  solved:
  - 'Go line by line: what if that one’s missing?'
  - What would happen, and to whom?
  - 'Smaller case: one key for the whole gym, and the coach is ill.'
  parts:
  - kind: line
    ask: Tap the line where the day stops.
    right: 2
    miss: Which step needs just this one person?
    reply: The list with the allergies is in her head and on her phone.
  - kind: fix
    ask: What’s the smallest change?
    text: 'allergies: {{a list on the kitchen wall}}'
    tiles:
    - t: the cook may not be ill
      note: She’d be glad.
    - t: no lunch on Thursdays
      note: 300 hungry children.
    reply: Whoever steps in can read it. Ask first who may see it.
  - kind: choice
    ask: 'Your colleague: “And I don’t like the color of the trays.” What about that?'
    right:
    - That’s taste, so it stays out
    wrong:
    - t: It goes in, every note is welcome
      note: Then the allergies are note 2 of 7.
    - t: It goes in as the first one, as it’s easy
      note: And Thursday comes second?
    reply: What would happen with green trays? Nothing.
  prompt: 'A design for a school kitchen. You send a day through it: *Thursday, the cook is ill.*'
  reference_answer: A person can also be the one thing that everything hangs on.
  difficulty: 2
  case_of: bad-day-for-buses
- key: district-join-1
  concept: joining-systems
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: The bus company’s program calls students “pax” and schools “stop 7”. It wants your grading program to
    use the same words. What do you do?
  reference_answer: Their words stay with them, and yours with you.
  difficulty: 3
  options:
  - text: Translate in one place, where data comes in
    correct: true
  - text: Use their words everywhere, to avoid mix-ups
    note: In two years, nobody at the school knows what stop 7 was.
  - text: Ask them to change all of theirs
    note: They have 30 other customers.
- key: district-join-2
  concept: joining-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The program for the cafeteria asks the grading program each time whether a child is enrolled, and waits.
    Now the grading program is down. What should happen at the counter?
  reference_answer: If it’s wrong, it costs $3. If the child goes hungry, more.
  difficulty: 3
  options:
  - text: Hand out the lunch, and check it later
    correct: true
  - text: Wait until the grading program answers
    note: With 300 children in line?
  - text: Send the child away without lunch
    note: Because a computer has a headache?
- key: district-piece-1
  concept: piece-by-piece
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: One school’s chess club has a list with 15 names. Someone plans to move it in five steps with a switch.
    What do you say?
  reference_answer: The effort should fit what could go wrong.
  difficulty: 3
  options:
  - text: Copy it by hand, it takes ten minutes
    correct: true
  - text: Good, every move needs a way back
    note: 'You have one: the old list.'
  - text: Better leave it where it is for good
    note: Why? It’s ten minutes.
- key: district-data-1
  concept: moving-live-data
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You’re moving your contacts to a new phone. 212 on the old one, 212 on the new one. What else would you
    look at?
  reference_answer: Look where it would be most likely to go wrong, not where it’s easy.
  difficulty: 3
  options:
  - text: One that you added during the copy
    correct: true
  - text: The first one in the list
    note: It was surely copied.
  - text: How much memory there’s still free
    note: That won’t tell you who’s missing.
- key: district-uptime-1
  concept: downtime-budgets
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of the target can’t be checked. Fix it.
  reference_answer: With a number, both sides know where they stand.
  difficulty: 3
  lines:
  - School days, 7 am to 10 pm
  - Practically never down
  - Measured from a school
  wrong: 1
  fix: Down for at most 30 minutes a month
  decoys:
  - Down as little as possible
  - Down only when it has to be
  replies:
  - piece: Down as little as possible
    note: Is 3 hours little?
  - piece: Down only when it has to be
    note: Who decides that?
- key: district-recovery-1
  concept: recovery-goals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The superintendent’s decision, or yours?
  reference_answer: She knows what it means for the schools. You know how to get there, and what it costs.
  difficulty: 3
  groups:
    Hers:
    - How many days schools can do without
    - Whether a day of grades may be lost
    Yours:
    - Where the copies are kept
    - How often the restore is practiced
- key: district-explain-1
  concept: design-for-a-listener
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A teacher asks: “What’s changing for me?” You have one sentence.'
  reference_answer: What she does differently, and from when.
  difficulty: 3
  options:
  - text: “From Monday, grades go in on the new page”
    correct: true
  - text: “We’re moving the data to a new platform”
    note: Is that something she has to do?
  - text: “The district is going digital step by step”
    note: Good to know. And on Monday?
- key: district-review-1
  concept: architecture-reviews
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You check a friend’s packing list for a hike. Which sentence helps the most?
  reference_answer: When this happens, that happens. They can do something with that.
  difficulty: 3
  options:
  - text: “If it rains, your sleeping bag gets wet”
    correct: true
  - text: “I’ve always used a different backpack”
    note: And did it keep the sleeping bag dry?
  - text: “All in all, it looks rather good to me”
    note: Nice to hear. And at 2 am, in the rain?
- key: district-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “The new system is slow,” three teachers report. Each of them works at Lincoln School. What do you check
    first?
  reference_answer: What do the three have in common? Perhaps it’s Lincoln’s internet.
  difficulty: 3
  options:
  - text: Whether it’s also slow at other schools
    correct: true
  - text: Whether the server needs more memory
    note: Then it’d be slow for everybody.
  - text: Whether these teachers like computers
    note: That’s about them, not about the page.
- key: district-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: “The grades got lost in the move.” Which finding supports it, and which shakes it?
  reference_answer: When were they made, and where are they still?
  difficulty: 3
  groups:
    Supports it:
    - They’re in the old one, not in the new one
    Shakes it:
    - They were entered after the move
    - They’re missing in the old one as well
---

## 12 schools, one plan {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: joining-systems -->
<!-- short -->

A school district is moving 12 schools to a new system for grades. You’re the architect. Six problems, and nobody tells you which idea fits. Miss one, and it comes back as a new case.

<!-- task: twelve-schools -->

<!-- task: grades-on-the-move -->

<!-- task: grades-day -->

<!-- task: locked-files -->

<!-- task: ten-minute-board -->

<!-- task: bad-day-for-buses -->

### Unit done
You can replace something without stopping it, prove that nothing is missing, say what an hour costs, and defend it all in plain words.

There’s one more left. **A client, a budget, a deadline, and two people who’ll want to take your plan apart.**

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Joining:** how fresh does it have to be? One translator at the border. Decide what happens without an answer.
- **Piece by piece:** a switch in front, one job at a time, a way back. And a date when the old one’s turned off.
- **Live data:** catch, copy, catch up, compare each one, switch. The old one stays, read only.
- **Uptime:** percent into minutes, minutes into money. Say which minutes count.
- **Disaster:** how much may be lost, how long may we be away? The client decides. A mirror doesn’t help against mistakes.
- **Explaining:** start with what they have to decide. Say the risk yourself.
- **Reviewing:** send bad days through it. Findings, not taste.

The district and its numbers are made up. That viruses lock up whole school districts is not.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Planning for recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_planning_for_recovery_disaster_recovery.html) for the virus.
- [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) for the 12 schools.
