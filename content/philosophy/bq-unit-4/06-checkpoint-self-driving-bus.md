---
slug: checkpoint-self-driving-bus
title: 'Checkpoint: A self-driving bus'
objectives:
- Judge a real-life plan by who gains, who bears it and who answers for it
- Use the ideas of the unit where nobody has named them
concepts:
- justice-as-fairness
- fairness-trade-offs
- responsibility-for-software
- owning-technology-decisions
- claim-and-evidence
exercises:
- key: which-route
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: steps
  solved:
  - Add up for the total. Look at the lowest for the worst off.
  - Would you choose it if you didn’t know where you’ll live?
  - 'Smaller case: 2 and 2, or 1 and 5?'
  parts:
  - kind: number
    ask: 'Plan 1: how many trips in all?'
    right: 36
    slips:
    - t: 30
      note: That’s only the center.
    - t: 12
      note: That’s the average.
    reply: 30 + 6 + 0.
  - kind: choice
    ask: Which argument speaks for plan 1?
    right:
    - More trips in all
    wrong:
    - t: Better for the worst off
      note: Riverside gets 0 there.
    - t: More equal among the three
      note: 30, 6, 0 is anything but equal.
    reply: 36 against 32.
  - kind: choice
    ask: You don’t know in which part of town you’ll wake up tomorrow. What speaks for plan 2?
    right:
    - You’d get to work from any of them
    wrong:
    - t: You’d have the most trips of all to choose from
      note: Plan 1 has more in all.
    - t: You’d surely live in the center
      note: That’s just what you don’t know.
    reply: Even the worst place has 8 a day.
  prompt: 'The bus can’t serve everyone. How many trips a day does each part of town get? Plan 1: center 30, hill
    6, riverside 0. Plan 2: 14, 10, 8. Riverside has hardly any cars.'
  reference_answer: The total hides the zero. The veil makes you look at it.
  difficulty: 2
- key: which-route-2
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: steps
  solved:
  - Add up for the total. Look at the lowest for the worst off.
  - Would you choose it if you didn’t know where you’ll live?
  - 'Smaller case: 2 and 2, or 1 and 5?'
  parts:
  - kind: choice
    ask: Which idea of fair is that?
    right:
    - Equal shares
    wrong:
    - t: According to need
      note: That would be plan 2.
    - t: The best for the worst off
      note: They’d have to pay 2 dollars in plan 1.
    reply: The same for all, whatever they have.
  - kind: choice
    ask: 'Someone else: “Two dollars is nothing for me, and lunch for her.” Which idea of fair is that?'
    right:
    - According to need
    wrong:
    - t: According to what they’ve done
      note: Nobody has done anything here.
    - t: The same for everybody
      note: On the contrary, they’re looking at the difference.
    reply: The same price can weigh very differently.
  - kind: choice
    ask: How could the two go on talking?
    right:
    - Ask what each would say if they were poor
    wrong:
    - t: Ask a third person to just pick a plan
      note: Then you’d have a plan, and no reason.
    - t: Ask how much the bus cost to buy last year
      note: Both plans have to pay for that.
    reply: The veil again, in simple words.
  prompt: 'The bus is paid for by the town. Plan 1: everybody pays 2 dollars a ride. Plan 2: free for those with
    little money, 3 dollars for the others. Someone says: “Only the same price for everybody is fair!”'
  reference_answer: Both said “fair”. Now they know that they mean different things.
  difficulty: 2
  case_of: which-route
- key: the-brake
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  solved:
  - How many people who weren’t going to cross made it brake? Out of how many?
  - The same number can be a lot or a little. Divide.
  - 'Smaller case: 5 of 50, or 5 of 500.'
  parts:
  - kind: number
    ask: 'School: of 100 who only stood there, 30 made it brake. How many percent?'
    right: 30
    slips:
    - t: 70
      note: That’s the share that didn’t.
    - t: 10
      note: That’s the share of brakings that weren’t justified.
    reply: 30 of 100.
  - kind: number
    ask: 'Park: of 600 who only stood there, 30 made it brake. How many percent?'
    right: 5
    slips:
    - t: 30
      note: That’s the number. Out of 600.
    - t: 20
      note: 'Divide the other way around: 30 ÷ 600.'
    reply: 30 of 600.
  - kind: choice
    ask: 'The maker: “9 out of 10 are justified, at both stops.” Why are the children still stopping it more often
      for nothing?'
    right:
    - Fewer of them just stand there
    wrong:
    - t: The brakes are weaker at the school
      note: Nothing in the case says so.
    - t: The maker counted wrongly
      note: Both numbers can be right.
    reply: At the school, most do cross. So the false alarms fall on few.
  prompt: The bus brakes when it thinks that someone is about to cross. At two stops, 9 out of 10 brakings are justified.
    Look at who was only standing there.
  reference_answer: Two right numbers. One is about brakings, one is about people.
  difficulty: 2
- key: the-brake-2
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  solved:
  - How many people who weren’t going to cross made it brake? Out of how many?
  - The same number can be a lot or a little. Divide.
  - 'Smaller case: 5 of 50, or 5 of 500.'
  parts:
  - kind: choice
    ask: What does the average hide?
    right:
    - Who the mistakes happen to
    wrong:
    - t: How many mistakes there are in all
      note: That’s the one thing it does show.
    - t: How fast the door opens
      note: Nobody was asking.
    reply: Eight times as often, for the same valid ticket.
  - kind: choice
    ask: Must it be like that, since the groups differ?
    right:
    - No, both kinds of ticket are equally valid
    wrong:
    - t: Yes, that’s the trade-off from the lesson
      note: That was about groups that differ in what’s being predicted. Here they don’t.
    - t: Yes, cameras can’t do any better than that
      note: Someone trained and tested it that way.
    reply: Here it isn’t a dilemma, just poor work. It can be improved.
  - kind: choice
    ask: What’s a good step until then?
    right:
    - Let people in with a card as well
    wrong:
    - t: Turn away more people with light skin
      note: Then it’s equally bad for all. Who’d gain?
    - t: Tell people to look at it more nicely
      note: It’s not them who have to change.
    reply: The mistake no longer costs anyone the ride.
  prompt: 'The bus lets you in by face. It makes mistakes: with dark skin, it turns away 8 of 100 ticket holders,
    with light skin 1 of 100. The maker: “On average, it’s 98% right!”'
  reference_answer: Not every unfairness is a trade-off. Ask first whether it can simply be mended.
  difficulty: 2
  case_of: the-brake
- key: hard-stop
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  solved:
  - Helped to cause it? Could have known? Could have acted differently?
  - Who had the clearest chance?
  - 'Smaller case: a loose step. The visitor trips. Who knew about it?'
  parts:
  - kind: choice
    ask: Who had the clearest chance to prevent it?
    right:
    - 'The maker and the town: both knew'
    wrong:
    - t: 'Jo: a steward has to see everything'
      note: Jo was doing the job, and couldn’t brake or not brake.
    - t: 'Mr. Yilmaz: there was a sign'
      note: A sign doesn’t hold up an 80-year-old.
    reply: A month to limit the speed, or to warn people properly.
  - kind: choice
    ask: 'The town: “We’ve passed it on. So we’re out of it.” What’s wrong?'
    right:
    - It still let the bus drive every day
    wrong:
    - t: Nothing, whoever passes it on is free
      note: Then a phone call would get you out of anything.
    - t: It should have passed it on in writing
      note: Then there’d be a letter, and the arm would be broken.
    reply: It could have stopped the bus. So it kept a part of it.
  prompt: 'The bus brakes hard because of a plastic bag. Mr. Yilmaz falls and breaks his arm. The maker had known
    about “bags” for a month. The town had been told and hung up a sign: “Please hold on.” Steward Jo was helping
    a lady with a stroller.'
  reference_answer: 'Knowing and being able to: whoever has both can’t hand it over completely.'
  difficulty: 2
- key: hard-stop-2
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  solved:
  - Helped to cause it? Could have known? Could have acted differently?
  - Who had the clearest chance?
  - 'Smaller case: a loose step. The visitor trips. Who knew about it?'
  parts:
  - kind: choice
    ask: What’s wrong with that?
    right:
    - Jo had no real chance to step in
    wrong:
    - t: Jo should have trained for it more often
      note: Nobody gets from 2 seconds to half of one.
    - t: Jo wasn’t on the bus that day
      note: The maker says so, and it’s true.
    reply: On paper a safeguard, in fact someone to blame.
  - kind: choice
    ask: What would be an honest role for Jo?
    right:
    - Help people, and report what’s odd
    wrong:
    - t: Keep a finger on the button all day
      note: And in the half second?
    - t: Sign each evening that all went well
      note: Then Jo would answer for something that Jo can’t control.
    reply: Something a person can really do.
  prompt: 'In an emergency, steward Jo can press a red button. It takes 2 seconds to react, and the bus decides
    in half a second. After an accident, the maker says: “There was a human on board who could have stepped in.”'
  reference_answer: 'Ask of each “human in the loop”: with what facts, in what time, with what power?'
  difficulty: 2
  case_of: hard-stop
- key: who-decided-that
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn “the bus does” into “somebody decided”.
  - Who bears it and wasn’t asked?
  - 'Smaller case: the bus plays music. Who picked it?'
  parts:
  - kind: choice
    ask: What’s the decision here?
    right:
    - 20 seconds have to be enough for everyone
    wrong:
    - t: The bus has software on board
      note: That’s what it was set in. 35 would work as well.
    - t: Ms. Aydin needs a walker
      note: That’s not a decision.
    reply: Someone typed a number.
  - kind: choice
    ask: Who has probably not been asked?
    right:
    - People who take longer than most
    wrong:
    - t: The people who sell the bus
      note: They were surely at the table.
    - t: The drivers of the other buses in town
      note: Maybe. But they aren’t the ones left standing.
    reply: One test ride with Ms. Aydin would have shown it.
  - kind: choice
    ask: What’s a good step?
    right:
    - Wait until the door is clear, then go
    wrong:
    - t: Set it to 20 minutes, to be safe
      note: Then nobody gets anywhere.
    - t: 'Put up a sign: “20 seconds”'
      note: Now she knows why she can’t get in.
    reply: Then it isn’t a number at all. It’s the person who counts.
  prompt: “The bus waits for 20 seconds at each stop. It’s in the software.” Ms. Aydin uses a walker and needs 35.
  reference_answer: A small number in the code can be a closed door.
  difficulty: 2
- key: who-decided-that-2
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn “the bus does” into “somebody decided”.
  - Who bears it and wasn’t asked?
  - 'Smaller case: the bus plays music. Who picked it?'
  parts:
  - kind: choice
    ask: Which step can’t be undone easily?
    right:
    - Selling the old buses in May
    wrong:
    - t: Painting new stop signs
      note: You can paint over them.
    - t: Training people in June
      note: It doesn’t hurt anyone.
    reply: If something goes wrong in June, there’s nothing to drive with.
  - kind: choice
    ask: What’s a good way to begin?
    right:
    - One line, with the old bus on call
    wrong:
    - t: All the lines, so that no one’s left out
      note: Then, if it goes wrong, nobody gets to work.
    - t: The 4 am line, since few people ride it
      note: And those few are needed at the hospital.
    reply: You learn on a line where a breakdown isn’t dangerous.
  - kind: choice
    ask: What has to be settled before the first trip?
    right:
    - Who may stop it, and how you reach them
    wrong:
    - t: What the bus is going to be called
      note: Nice for the opening.
    - t: How many people will ride it in ten years
      note: Nobody knows. And at 4 am it’s no help.
    reply: On a bad day, nobody wants to start looking.
  prompt: The town wants to replace all its buses in June and sell the old ones in May. “Otherwise it’s not worth
    it.” The night shift at the hospital depends on the 4 am bus.
  reference_answer: Start small, keep a way back, name somebody who can stop it.
  difficulty: 2
  case_of: who-decided-that
- key: safer-than-people
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - bus       2 per 100,000 miles
  - people    4 per 100,000 miles
  - 'when      bus: dry days only'
  - people    rain, snow, night
  solved:
  - Claim, evidence, what would prove you wrong.
  - Did both drive in the same conditions?
  - 'Smaller case: one student takes the easy test, the other the hard one.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s behind it?'
    right:
    - The bus drove only when it was easy
    wrong:
    - t: The bus drives twice as well as people do
      note: Maybe. But look at where and when.
    - t: The maker has hidden some accidents
      note: Nothing in the log says so.
    reply: On a clear day, people have fewer accidents, too.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line makes the comparison unfair?
    isLog: true
    reply: Sun against all weathers.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - In the same conditions, it’s still half
    wrong:
    - t: The bus has driven another 1,000 miles
      note: In the sun again?
    - t: Passengers say that they feel quite safe
      note: That’s about how they feel.
    reply: Then it really would be safer.
  prompt: “Our bus has half as many accidents per mile as human drivers,” says the maker. Look at the log.
  reference_answer: Compare like with like. Otherwise you’re measuring the weather.
  difficulty: 4
- key: safer-than-people-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - complaints  April 60, May 30
  - hotline     switched off May 1
  - complain by app only
  - riders      about the same
  solved:
  - Claim, evidence, what would prove you wrong.
  - Did both drive in the same conditions?
  - 'Smaller case: one student takes the easy test, the other the hard one.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s behind it?'
    right:
    - People found no way to complain
    wrong:
    - t: They’re twice as happy as before
      note: Then the calls wouldn’t be going nowhere.
    - t: They’ve got used to it
      note: Possible. The log shows something simpler.
    reply: Fewer complaints have arrived. That isn’t fewer complaints.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line explains the fall?
    isLog: true
    reply: The phone line is gone, there’s just the app.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the phone back on, calls stay low
    wrong:
    - t: The app gets a much prettier start page
      note: The ones without a phone won’t see it.
    - t: Next month there are even fewer
      note: The line is still dead.
    reply: Then people really would have less to complain about.
  prompt: 'After the first month: “Complaints have gone down by half. People love the bus!” Look at the log.'
  reference_answer: Who can’t be heard doesn’t show up in the numbers.
  difficulty: 4
  case_of: safer-than-people
- key: bus-justice-1
  concept: justice-as-fairness
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '“Riverside gets no bus. They voted for it: 70 to 30.” Riverside is the 30. Is the matter settled?'
  reference_answer: Counting votes is a way to decide. It doesn’t prove that the result is fair.
  difficulty: 3
  options:
  - text: No, a vote can leave the same ones out
    correct: true
  - text: Yes, a majority is always fair
    note: Would you say so if you lived there?
  - text: Yes, since they were all allowed to vote
    note: They were. And they’re still without a bus.
- key: bus-justice-2
  concept: justice-as-fairness
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: The bus is full. Who gets the last seat? Say which idea of fair is behind it.
  reference_answer: If you can’t divide it, you can at least give each one the same chance.
  difficulty: 3
  groups:
    Need:
    - “He’s on crutches”
    What they did:
    - “I’ve been in line for an hour”
    Equal chance:
    - “Let’s flip a coin”
- key: bus-fair-1
  concept: fairness-trade-offs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The bus skips stops where “hardly anybody gets on”. Since it skips them, even fewer do. What’s happening
    there?
  reference_answer: A prediction can make itself come true. Then it’s “right”, and nothing’s better for it.
  difficulty: 3
  options:
  - text: The rule produces the numbers it’s based on
    correct: true
  - text: The rule is working, as the numbers show that it’s right
    note: They show what it did itself.
  - text: The people there have bought cars, as you can see
    note: You see only that they don’t get on.
- key: bus-fair-2
  concept: fairness-trade-offs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two complaints. “The bus brakes for *me* more often than for others who only stand there.” “When it brakes,
    it’s wrong more often in my street than in yours.” What’s the difference?
  reference_answer: Ask what each of them divides by.
  difficulty: 3
  options:
  - text: One starts from people, one from brakings
    correct: true
  - text: One is about today, the other is about last year
    note: Neither of them mentions a time.
  - text: One is true, so the other one has to be false
    note: Both could be true at once.
- key: bus-who-1
  concept: responsibility-for-software
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A boy writes “STOP” on a shirt and makes the bus brake for fun. The maker had never thought of it. Is
    the maker responsible from now on?
  reference_answer: “We couldn’t have known” works only once.
  difficulty: 3
  options:
  - text: Yes, now they know about it
    correct: true
  - text: No, since it was the boy’s idea
    note: He answers for his prank. And next week’s?
  - text: No, since nobody could foresee it
    note: Yesterday that was true.
- key: bus-who-2
  concept: responsibility-for-software
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: The bus drove through a puddle and soaked a child. What did they have?
  reference_answer: Being there isn’t enough.
  difficulty: 3
  groups:
    Could know and act:
    - The firm that mapped the puddle
    - The town that was told about the drain
    No chance:
    - The passenger in row 3
    - The child’s teacher at school
- key: bus-decision-1
  concept: owning-technology-decisions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “The bus is for everyone, we’ve left nobody out.” How do you check that before the first trip?
  reference_answer: They’ll notice in a minute what a team doesn’t notice in a year.
  difficulty: 3
  options:
  - text: Ride along with those who find it hardest
    correct: true
  - text: Ask the team whether they’ve forgotten anybody
    note: Whoever they’ve forgotten won’t come to their minds now, either.
  - text: Wait to see who writes in to complain
    note: If you can’t get on, you may not write in.
- key: bus-decision-2
  concept: owning-technology-decisions
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: One line of the press release hides something. Fix it.
  reference_answer: “Are dropping out” sounds like rain. It was a decision.
  difficulty: 3
  lines:
  - We want to save money
  - So night trips are dropping out
  - A nurse now walks for an hour
  wrong: 1
  fix: So we decided to cut the night trips
  decoys:
  - So nobody needs night trips
  - So the night is getting shorter
  replies:
  - piece: So nobody needs night trips
    note: Line 3 knows somebody.
  - piece: So the night is getting shorter
    note: A nice idea. She’ll still be walking.
- key: bus-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “100,000 miles without an accident!” On which question does that tell you least?
  reference_answer: You know this from day 301.
  difficulty: 3
  options:
  - text: How it handles what it’s never met
    correct: true
  - text: How it does on its usual route
    note: That’s just what it tells you about.
  - text: Whether it can follow a lane on a dry road
    note: Without that, it wouldn’t have got there.
- key: bus-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: “Since the bus came, more people use the library.” Which news supports it, which shakes it?
  reference_answer: What else was new? And what happened where it wasn’t?
  difficulty: 3
  groups:
    Supports it:
    - Most of the new visitors came by bus
    Shakes it:
    - The library reopened in the same week
    - Towns without the bus had the same rise
---

## Line 7 {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: justice-as-fairness -->
<!-- short -->

The town has bought a bus that drives itself. You’re on the council for a day. Five problems, and nobody tells you which idea fits. Miss one, and it comes back as a new case.

<!-- task: which-route -->

<!-- task: the-brake -->

<!-- task: hard-stop -->

<!-- task: who-decided-that -->

<!-- task: safer-than-people -->

### Unit done
You can say what somebody means by “fair”, who answers for it, and who wasn’t asked.

One thing is left: take a **position** of your own, and hold it against the strongest objection.

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Justice:** equal shares, need, what people did, the largest total, the best for the worst off. Test a rule by not knowing which place will be yours.
- **Two meanings of fair:** does a mark mean the same for everyone? Do innocent people get hit equally often? If groups differ and the system makes mistakes, you have to choose. But check first whether it can simply be mended.
- **Responsibility:** helped to cause it, could have known, could have acted differently. If the person in front had no chance, go one step back.
- **Decisions:** what was decided, by whom, who bears it without having been asked? Start small, keep a way back, and say who may stop it.

The numbers in this checkpoint are made up. But it’s a well-documented fact that face recognition has made more mistakes with some groups of people than with others.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Original Position](https://plato.stanford.edu/entries/original-position/) for the first idea.
- [Algorithmic Fairness](https://plato.stanford.edu/entries/algorithmic-fairness/) for the second.
- [Computing and Moral Responsibility](https://plato.stanford.edu/entries/computing-responsibility/) for the third.
- [Face Recognition Vendor Test, Part 3](https://doi.org/10.6028/NIST.IR.8280) a large US study of how errors differ between groups.
