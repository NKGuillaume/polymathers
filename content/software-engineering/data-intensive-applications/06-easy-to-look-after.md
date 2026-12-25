---
slug: easy-to-look-after
title: Easy to look after
objectives:
- Say what makes a system easy to run
- Tell the difficulty of a problem from difficulty that was added
- Plan a large change in small steps that can be undone
concepts:
- operability
- accidental-complexity
- evolvability
exercises:
- key: operability-do-1
  concept: operability
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'At night the heating of a house stops. A display shows at once: "Pump 2 does not run." But pump 2 is behind
    a welded steel plate, and nobody can get to it. What is missing in this house?'
  options:
  - text: A way to see that something is wrong
    note: The display showed the problem at once.
  - text: A way to repair the broken part
    correct: true
  - text: A way to find the broken part
    note: 'The display names it: pump 2. Nobody has to search.'
  reference_answer: 'A system needs all three: see, find and repair. Here the first two are there, and the house stays
    cold all the same.'
  difficulty: 1
- key: operability-do-2
  concept: operability
  kind: check
  dimension: application
  format: blanks
  prompt: A release breaks a page. The team needs 40 minutes to notice it, 60 to find the cause and 20 to fix it.
    Then it adds an alarm that rings after 2 minutes. Finish the calculation.
  text: |-
    Before, the page was broken for {{120}} minutes.
    With the alarm, the same problem takes {{82}} minutes.
    The longest part is now to {{find the cause}}.
  decoys:
  - '80'
  - notice it
  - '60'
  replies:
  - piece: '80'
    gap: 2
    note: That leaves out noticing. It is short now, but it still takes 2 minutes.
  - piece: notice it
    gap: 3
    note: That was slow before. Now the alarm does it in 2 minutes.
  - piece: '60'
    gap: 1
    note: That is only the search. Add noticing and fixing.
  reference_answer: 40 + 60 + 20 = 120, and 2 + 60 + 20 = 82. The next tool should shorten the search, for example
    graphs for each part.
  difficulty: 2
- key: operability-do-3
  concept: operability
  kind: check
  dimension: application
  format: sort
  prompt: Which of these make a system easier to run, and which make it harder?
  groups:
    Easier to run:
    - Each part shows its queue length on one page
    - Any server can be restarted without a break
    - One command brings back the last version
    Harder to run:
    - Only Ben knows in which order to start the parts
    - Settings are typed by hand on each machine
    - An alarm rings 200 times a day
  replies:
  - piece: Each part shows its queue length on one page
    note: People see where the trouble is without guessing.
  - piece: Any server can be restarted without a break
    note: Then a restart is routine and needs no night shift.
  - piece: One command brings back the last version
    note: After a bad release, users are safe within minutes.
  - piece: Only Ben knows in which order to start the parts
    note: When Ben is on holiday, nobody can start the system.
  - piece: Settings are typed by hand on each machine
    note: Sooner or later one machine is different, and nobody knows why.
  - piece: An alarm rings 200 times a day
    note: After a week nobody looks any more, not even when it matters.
  reference_answer: Ask who has to know what at three in the morning. The less it is, the better.
  difficulty: 2
- key: operability-do-4
  concept: operability
  kind: check
  dimension: comprehension
  format: choice
  prompt: A script restarts a server each time it gets slow. The service stays up, and for months nobody looks at
    it. What is the danger?
  options:
  - text: The cause stays hidden and may get worse
    correct: true
  - text: The restarts wear out the server
    note: A restart does no harm to the hardware. Look at why it is needed.
  - text: There is none, since the users notice nothing
    note: Today one restart a day is enough. If the leak grows, it is one per hour, and nobody knows why.
  reference_answer: Automation is good for routine. But it should write down what it did, and somebody should ask
    why it was necessary.
  difficulty: 2
- key: accidental-complexity-do-1
  concept: accidental-complexity
  kind: check
  dimension: comprehension
  format: choice
  prompt: A cake needs 40 minutes in the oven. In your kitchen, the oven works only while the washing machine is off,
    because of an old mistake in the wires. Which of these difficulties can a better built kitchen remove?
  options:
  - text: The 40 minutes in the oven
    note: Any oven needs time to bake this cake. That belongs to the problem.
  - text: Both of them, if the kitchen is good enough
    note: Even in the best kitchen this cake bakes for 40 minutes. Only one of the two comes from the way it was built.
  - text: The link to the washing machine
    correct: true
  reference_answer: The baking time belongs to the cake. The link between oven and washing machine belongs to the
    way the kitchen was built, so it is accidental.
  difficulty: 1
- key: accidental-complexity-do-2
  concept: accidental-complexity
  kind: check
  dimension: application
  format: blanks
  prompt: In a program, each part may use each other part directly. Two parts make one link. Finish the calculation.
  text: |-
    With 5 parts there are {{10}} possible links.
    A sixth part adds {{5}} new ones, so there are 15.
    Now all six parts talk only through one shared interface. Then there are {{6}} links.
  decoys:
  - '25'
  - '1'
  - '30'
  replies:
  - piece: '25'
    gap: 1
    note: 5 × 5 counts each pair twice, and also each part with itself.
  - piece: '1'
    gap: 2
    note: The new part may use each of the five that are there already.
  - piece: '30'
    gap: 3
    note: Each part now needs only one link, the one to the interface.
  reference_answer: 5 × 4 ÷ 2 = 10. Links between all parts grow much faster than the parts. Through one interface
    they grow at the same pace.
  difficulty: 2
- key: accidental-complexity-do-3
  concept: accidental-complexity
  kind: check
  dimension: application
  format: sort
  prompt: A company compares prices from three countries. Which difficulties belong to the problem, and which to the
    way the program was built?
  groups:
    Belongs to the problem:
    - The three countries use different currencies
    - Markets close at different times
    Comes from the way it is built:
    - The same rule is copied into five scripts
    - Dates are stored in four different formats
    - Two jobs work only if started in a secret order
  replies:
  - piece: The three countries use different currencies
    note: Every program for this job has to deal with it.
  - piece: Markets close at different times
    note: That is how the world is. You cannot write it away.
  - piece: The same rule is copied into five scripts
    note: One shared function would do. The five copies were a choice.
  - piece: Dates are stored in four different formats
    note: The program could use one format everywhere.
  - piece: Two jobs work only if started in a secret order
    note: The order could be written into the program, or the link removed.
  reference_answer: 'Ask: would a perfect program for this job still have the difficulty? If not, it can be removed.'
  difficulty: 2
- key: accidental-complexity-do-4
  concept: accidental-complexity
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program has two rules for discounts. A developer wants to build a general rule engine, so that any future
    rule can be set up without code. What do you say?
  options:
  - text: Yes, because general solutions are always simpler
    note: This one brings a language of its own, a screen for settings, and tests for cases that nobody has.
  - text: No, it adds parts that two rules do not need
    correct: true
  - text: No, because rules must never be put in one place
    note: One place for the two rules is a good idea. Two small functions are enough for that.
  reference_answer: Complexity for a need that may never come is accidental too. Build it when the tenth rule arrives
    and you can see what the rules share.
  difficulty: 2
- key: evolvability-do-1
  concept: evolvability
  kind: check
  dimension: comprehension
  format: choice
  prompt: You want to paint all six rooms of your flat in a dark colour that you have never tried. How do you begin?
  options:
  - text: Paint all six rooms on one weekend, so that they match
    note: If you do not like the colour, you have six rooms to paint again.
  - text: Think about it for another month, and then paint all six
    note: After a month you still have not seen the colour on a wall. And then six rooms are at risk at once.
  - text: Paint one room, look at it for a week, and then go on
    correct: true
  reference_answer: 'A small step shows you whether you are right, and the way back is short: one room. Changes to
    software are made in the same way.'
  difficulty: 1
- key: evolvability-do-2
  concept: evolvability
  kind: check
  dimension: application
  format: blanks
  prompt: A platform has 10,000 readers. It sends 5% of them to a new price feed, and the others stay on the old one.
    Finish the story.
  text: |-
    {{500}} readers get the new feed.
    One of its prices is wrong. The team sets the share of the new feed to {{0%}}.
    {{9,500}} readers never saw a wrong price.
  decoys:
  - '50'
  - 100%
  - 10,000
  replies:
  - piece: '50'
    gap: 1
    note: That would be half a percent. 5% of 10,000 is 5 for each hundred.
  - piece: 100%
    gap: 2
    note: Then everybody would see the wrong price. First go back, then repair.
  - piece: 10,000
    gap: 3
    note: 'Some readers did see it: those who had the new feed.'
  reference_answer: A small step limits the damage, and the old feed is the way back. That only works while it is
    still running.
  difficulty: 2
- key: evolvability-do-3
  concept: evolvability
  kind: check
  dimension: application
  format: order
  prompt: A platform replaces its old price feed by a new one, without a break. Put the steps in order. One piece
    is a mistake. Leave it out.
  items:
  - Put an adapter between the platform and the old feed
  - Run the new feed beside it and compare the prices
  - Send 5% of the readers to the new feed
  - Send all readers to the new feed
  - Remove the old feed
  decoys:
  - Switch off the old feed and see who complains
  replies:
  - piece: Switch off the old feed and see who complains
    note: Then all readers are without prices, and there is nothing to go back to.
  - piece: Remove the old feed
    before: Send all readers to the new feed
    note: Some readers still use the old feed, and the way back would be gone.
  - piece: Send all readers to the new feed
    before: Send 5% of the readers to the new feed
    note: Then a mistake hits all 10,000 readers at once.
  - piece: Send 5% of the readers to the new feed
    before: Run the new feed beside it and compare the prices
    note: The first readers would find mistakes that a comparison would have shown.
  - piece: Run the new feed beside it and compare the prices
    before: Put an adapter between the platform and the old feed
    note: The adapter is the place where both feeds meet. Without it, every program would need two versions.
  reference_answer: Create a boundary, compare, start small, grow, and clean up last. Until the last step you can
    go back.
  difficulty: 3
- key: evolvability-do-4
  concept: evolvability
  kind: check
  dimension: comprehension
  format: choice
  prompt: When is it wrong to prepare a system for a possible change?
  options:
  - text: When nobody expects it and adding it later is cheap
    correct: true
  - text: When the change will certainly come next month
    note: Then it is not a guess any more, and preparing for it makes sense.
  - text: When the step can never be undone afterwards
    note: That is when care pays off most, for example before raw data is deleted.
  reference_answer: Preparation costs work today and adds parts. Keep things simple, and prepare for what is likely
    or cannot be undone.
  difficulty: 2
- key: operability-recall-1
  concept: operability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does operability describe?
  options:
  - text: How many requests a system can handle per second
    note: That is throughput. A quick system can still be very hard to run.
  - text: How easily people can keep a system running well
    correct: true
  - text: How many functions a system offers to its users
    note: More functions often make a system harder to run.
  reference_answer: It is about the people who watch, repair and update the system.
  difficulty: 1
- key: operability-recall-2
  concept: operability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is a good example of toil?
  options:
  - text: Designing a new way to store prices
    note: That is demanding work with a lasting result.
  - text: Searching for the cause of a new kind of crash
    note: That is hard, but it needs thinking, and a script could not do it.
  - text: Copying the same file to 40 servers every week
    correct: true
  reference_answer: Toil is manual, repeated, could be automated, and grows with the number of servers.
  difficulty: 1
- key: operability-solve-1
  concept: operability
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A team runs 40 servers. Each release takes 6 minutes of work by hand on each server. There are 5 releases
    per month. How many hours per month does this take?
  answer: 20
  tolerance: 0.01
  unit: hours
  reference_answer: 40 × 6 × 5 = 1,200 minutes = 20 hours. With 80 servers it would be 40. A script takes the same
    effort for 40 or 400.
  difficulty: 2
- key: operability-solve-2
  concept: operability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop with 3 orders per second wants to replace PostgreSQL with a storage engine that Chidi has written.
    It is twice as fast in tests. There is no backup tool and there are no measurements, and only Chidi understands
    it. What is the best objection?
  options:
  - text: A storage engine written by one person cannot be fast
    note: The tests say that it is. Speed is not what is missing here.
  - text: Twice as fast is not enough, it should be ten times
    note: More speed would change nothing. 3 orders per second are a small load for PostgreSQL.
  - text: The speed is not needed, and nobody else can repair it
    correct: true
  reference_answer: The shop would give up backups, tools and the knowledge of many people, and get speed that no
    customer notices.
  difficulty: 3
- key: operability-solve-3
  concept: operability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A billing system has not failed for three years. It runs on one old machine. Nobody knows how to restart
    it or where its settings are. How do you describe it?
  options:
  - text: Reliable so far, but with poor operability
    correct: true
  - text: Reliable, and so it has good operability
    note: The two are different. It has worked, but what happens on the day it stops?
  - text: Not reliable, because nobody understands it
    note: It did its job for three years. What is poor is the chance to repair it.
  reference_answer: Reliability asks whether it does its job. Operability asks whether people can keep it that way.
    The second protects the first in the long run.
  difficulty: 2
- key: accidental-complexity-recall-1
  concept: accidental-complexity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is accidental complexity?
  options:
  - text: Mistakes that happen by accident while typing
    note: Typing mistakes are bugs. The term is about difficulty that is built in.
  - text: The part of the difficulty that the users ask for
    note: That is the difficulty of the problem itself. Every solution has to deal with it.
  - text: Difficulty from the way a system is built
    correct: true
  reference_answer: The difficulty of the problem stays. The difficulty that we added ourselves can be removed.
  difficulty: 1
- key: accidental-complexity-recall-2
  concept: accidental-complexity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a good abstraction make a system easier to change?
  options:
  - text: It hides a decision, so that others do not depend on it
    correct: true
  - text: It makes the program shorter, so that there is less to read
    note: Sometimes it makes it longer. What counts is who has to know what.
  - text: It makes the program quicker, so that changes are cheap
    note: Speed is another subject. An extra layer can even cost a little time.
  reference_answer: If only one function knows how prices are stored, only that function changes when the storage
    changes.
  difficulty: 1
- key: accidental-complexity-solve-1
  concept: accidental-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A platform has 8 services. Each may call each other one directly. How many pairs of services may be linked?
  answer: 28
  tolerance: 0
  unit: pairs
  reference_answer: 8 × 7 ÷ 2 = 28. With 4 services it was 6. Twice the services, almost five times the pairs.
  difficulty: 2
- key: accidental-complexity-solve-2
  concept: accidental-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team describes how its shop is built. One line contradicts another one. Find the line that breaks the
    boundary, and fix it.
  lines:
  - The orders module owns the table `orders`.
  - Other modules call functions of the orders module.
  - The report reads the table `orders` directly, to save time.
  - The orders module can rename its columns at any time.
  wrong: 2
  fix: The report calls the function `orders_of_month`.
  decoys:
  - The report keeps the column names in its own settings.
  - The report locks the table `orders` while it reads.
  replies:
  - piece: The report keeps the column names in its own settings.
    note: It still depends on the columns. When one is renamed, the settings are wrong and the report breaks.
  - piece: The report locks the table `orders` while it reads.
    note: That does not hide the columns, and now checkouts have to wait for the report as well.
  reference_answer: As long as the report reads the table, the last line is not true. A renamed column would break
    the report.
  difficulty: 2
- key: accidental-complexity-solve-3
  concept: accidental-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer claims: "Our program is simple, it has only 300 lines." Every function changes the same six
    global variables. What is the best answer?'
  options:
  - text: 'Correct: a program with 300 lines cannot be complex'
    note: Try to change one function. You have to know what all the others do with the six variables.
  - text: 'Short is not simple: each function can affect all others'
    correct: true
  - text: 'Wrong: a program is simple only below 100 lines'
    note: No number of lines makes a program simple. The links between the parts decide.
  reference_answer: The hidden links go through the shared variables. Longer code with clear inputs and outputs can
    be much easier to change.
  difficulty: 3
- key: evolvability-recall-1
  concept: evolvability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a system easy to change?
  options:
  - text: A plan that lists all changes for the next five years
    note: Needs change in ways that no plan foresees.
  - text: Clear boundaries, tests, and steps that can be undone
    correct: true
  - text: A rule that nothing may change after the first release
    note: Then nothing breaks, and nothing gets better. Users will want new things.
  reference_answer: You do not have to know the next change. You need to be able to make it safely.
  difficulty: 1
- key: evolvability-recall-2
  concept: evolvability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why replace a large part step by step, with old and new side by side?
  options:
  - text: It is the quickest way to finish the work
    note: It often takes longer than one big switch. What you gain is safety.
  - text: It needs fewer machines than one big switch
    note: For a while both versions run, so it needs more.
  - text: Each step is small, and you can go back
    correct: true
  reference_answer: A mistake hits few users, and the old part is still there. The price is a time with two versions.
  difficulty: 1
- key: evolvability-solve-1
  concept: evolvability
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A team plans these steps. Which are easy to undo, and which are not?
  groups:
    Easy to undo:
    - Show a new button to 1% of the users
    - Add an index to a table
    - Move a report to a new server while the old one runs
    Hard to undo:
    - Delete all price updates older than a year
    - Publish an interface that 300 customers build on
    - Send an email to every customer
  replies:
  - piece: Show a new button to 1% of the users
    note: Set the share back to 0, and the button is gone.
  - piece: Add an index to a table
    note: An index can be dropped, and the rows stay as they were.
  - piece: Move a report to a new server while the old one runs
    note: Point the users at the old server again.
  - piece: Delete all price updates older than a year
    note: Nothing else in the company holds these numbers.
  - piece: Publish an interface that 300 customers build on
    note: Each of them would have to change their own program.
  - piece: Send an email to every customer
    note: It is in 10,000 mailboxes, and you cannot call it back.
  reference_answer: Data that is gone and promises to others have no way back. Take more time for those.
  difficulty: 2
- key: evolvability-solve-2
  concept: evolvability
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A clinic with 20 doctors moves from an old booking system to a new one. In the first week, only one doctor
    uses the new system. The old one keeps running for everybody else. Type the missing parts.
  typed: true
  accept:
  - - five
    - Five
    - 5%
    - 5 percent
  - - Old
    - previous
    - Previous
    - former
    - Former
    - first
    - First
    - earlier
    - Earlier
    - older
    - Older
  - - After
    - once
    - Once
    - when
    - When
    - as soon as
    - As soon as
    - only after
    - Only after
    - only when
    - Only when
  text: |-
    In the first week, {{5}}% of the doctors use the new system.
    If it fails, one doctor can go back to the {{old}} system.
    The clinic removes the old system {{after}} all doctors have moved.
  decoys:
  - '20'
  - new
  - before
  replies:
  - piece: '20'
    gap: 1
    note: 20 is the number of doctors. One of them is what share of the whole?
  - piece: new
    gap: 2
    note: That is the one that has just failed.
  - piece: before
    gap: 3
    note: Then the doctors who have not moved could not book anything.
  reference_answer: 1 of 20 is 5%. The old system is the way back, so it is switched off last.
  difficulty: 2
- key: evolvability-solve-3
  concept: evolvability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A company wants to replace its 15-year-old order system. Plan A: write a new one for two years, then switch
    on one weekend. Plan B: move one function after another to a new system, with a layer in front that sends each
    request to the right side. What is the strongest reason for plan B?'
  options:
  - text: It needs no work on the old system in these two years
    note: 'It does: the old and the new system have to work together all the time.'
  - text: Each part meets real users early and can be moved back
    correct: true
  - text: It is always cheaper than writing everything new at once
    note: The layer and the double work cost something. The gain is less risk.
  reference_answer: With plan A, all mistakes show up on the same weekend. Plan B finds them one at a time.
  difficulty: 3
- key: evolvability-connect-1
  concept: evolvability
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: To make its reports quick, a team stores only the daily average of each price and throws the single updates
    away. The p99 is 2 ms. A year later, users ask for hourly averages of the past year. What is the problem?
  options:
  - text: Hourly averages would make the p99 much too slow
    note: They could be computed ahead, just like the daily ones. Something else is missing.
  - text: Changing the report needs a new database product
    note: Any database could store hourly averages, if there were anything to compute them from.
  - text: The updates are gone, so nothing new can be derived
    correct: true
  reference_answer: 'The team gave up its system of record for speed. Keeping the raw updates would have kept both:
    quick reports, and a way to build new ones.'
  difficulty: 3
- key: accidental-complexity-connect-1
  concept: accidental-complexity
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A dashboard was slow. To speed it up, a developer let it read the tables of four other services directly.
    The p99 fell from 300 ms to 90 ms. The target was 500 ms. What do you say in the review?
  options:
  - text: It was quick enough before, and now four teams are tied to it
    correct: true
  - text: It is a clear gain, since a lower p99 is always better
    note: The target was already met. Nobody asked for the 210 ms, but four teams now pay for them.
  - text: It is wrong, because a dashboard must never read a database
    note: It may read data. The problem is that it goes around the boundaries of the others.
  reference_answer: Speed beyond the target was bought with coupling. From now on, none of the four teams can change
    its tables without breaking the dashboard.
  difficulty: 3
- key: operability-distinguish-1
  concept: operability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is each complaint about reliability, whether the system does its job, or about operability, how easily people
    can keep it running?
  groups:
    Reliability:
    - Two paid orders were lost last week
    - Nobody could pay for an hour on Friday
    - Invoices showed wrong totals on Monday
    Operability:
    - Finding one log line takes a whole morning
    - Only one person can renew the certificate
    - A restart needs twelve commands typed in order
  replies:
  - piece: Two paid orders were lost last week
    note: The system did not do its job.
  - piece: Nobody could pay for an hour on Friday
    note: Users did not get the service.
  - piece: Invoices showed wrong totals on Monday
    note: The users got wrong results.
  - piece: Finding one log line takes a whole morning
    note: It is hard to see what happens.
  - piece: Only one person can renew the certificate
    note: The work depends on one head.
  - piece: A restart needs twelve commands typed in order
    note: Routine work is slow and easy to get wrong.
  reference_answer: A system can do its job well and still be hard to look after, and the other way round.
  difficulty: 3
- key: operability-transfer-1
  concept: operability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A museum plans how to look after its new ticket kiosks. One rule will make the staff stop listening. Find it
    and fix it.
  lines:
  - An alarm rings when a kiosk cannot sell tickets.
  - The alarm names the kiosk and the failing part.
  - An alarm rings for each card read that works on retry.
  - One button brings back the last version.
  wrong: 2
  fix: Card reads that work on retry are only counted.
  decoys:
  - Each card read that works on retry rings at night only.
  - Each card read that works on retry mails the whole team.
  replies:
  - piece: Each card read that works on retry rings at night only.
    note: Nobody has anything to do, and now the useless alarm wakes people.
  - piece: Each card read that works on retry mails the whole team.
    note: Hundreds of mails that need no action hide the one that does.
  reference_answer: An alarm should mean that a person has to act now. What heals by itself belongs on a graph.
  difficulty: 3
- key: accidental-complexity-distinguish-1
  concept: accidental-complexity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team lists what is hard about its payroll, as part of the problem itself. One entry is not. Find it, and replace
    it with one that is.
  lines:
  - Tax rates differ between countries.
  - Some months have more working days than others.
  - Three scripts each keep their own list of tax rates.
  - Some workers are paid by the hour, others by the month.
  wrong: 2
  fix: The law changes a tax rate during a year.
  decoys:
  - Two jobs work only if started in a secret order.
  - Dates are saved in three different formats.
  replies:
  - piece: Two jobs work only if started in a secret order.
    note: A program could hold this order, or remove the link. It was built in.
  - piece: Dates are saved in three different formats.
    note: The team chose these formats and can use one.
  reference_answer: A perfect program would still face the law and the calendar. It would not keep three lists of one
    rate.
  difficulty: 3
- key: accidental-complexity-transfer-1
  concept: accidental-complexity
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A smart home has a phone app, a wall panel and a voice control. Each talks to every kind of lamp in its own
    way, so a new kind of lamp means changing all three. What removes this difficulty, and keeps what users want?
  options:
  - text: One lamp interface that all three controls use
    correct: true
  - text: A manual that lists all three places to change
    note: The three places are still there. The manual only describes them.
  - text: A rule that only one kind of lamp may be bought
    note: That changes what users can do. It cuts the problem, not the added difficulty.
  reference_answer: The lamps really do differ, so some code must know each kind. One shared boundary puts that knowledge
    in one place.
  difficulty: 3
- key: evolvability-distinguish-1
  concept: evolvability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A small shop wants to stay easy to change. Which measures make any later change safer, and which guess at one
    particular change that nobody has asked for?
  groups:
    Makes changes safer:
    - Tests that run before each release
    - All code uses storage through one module
    - A new version runs for 1% of users first
    Guesses a need:
    - Price fields for 40 currencies, with one in use
    - Support for five databases, with one in use
    - A plugin system for partners that do not exist
  replies:
  - piece: Tests that run before each release
    note: They catch breakage, whatever the change is.
  - piece: All code uses storage through one module
    note: One place changes when storage changes.
  - piece: A new version runs for 1% of users first
    note: Mistakes are seen early and can be undone.
  - piece: Price fields for 40 currencies, with one in use
    note: It serves a market that nobody has planned.
  - piece: Support for five databases, with one in use
    note: Every change must now work five ways.
  - piece: A plugin system for partners that do not exist
    note: It adds parts for a wish that may never come.
  reference_answer: Being easy to change comes from boundaries, tests and ways back. Parts built for guessed needs make
    changing harder.
  difficulty: 3
- key: evolvability-transfer-1
  concept: evolvability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A column `name` must become `full_name` while several servers keep running and users keep saving. No save may
    be lost. Put the steps in order.
  items:
  - Add the column `full_name`
  - Make every save write both columns
  - Copy the old names into `full_name`
  - Make all code read `full_name`
  - Drop the column `name`
  decoys:
  - Rename the column in one step at noon
  replies:
  - piece: Rename the column in one step at noon
    note: Servers still running the old code would fail at once.
  - piece: Make every save write both columns
    before: Add the column `full_name`
    note: A save cannot write a column that is not there yet.
  - piece: Copy the old names into `full_name`
    before: Make every save write both columns
    note: A name saved after the copy would be missing from `full_name`.
  - piece: Make all code read `full_name`
    before: Copy the old names into `full_name`
    note: Old rows still have an empty `full_name`, so readers would see no name.
  - piece: Drop the column `name`
    before: Make all code read `full_name`
    note: Code that still reads `name` would stop with an error.
  reference_answer: This is expand, migrate, contract. Add the new form, keep it filled, move the readers, and remove
    the old form last.
  difficulty: 3
---

## Pipes you can reach {#operability}
<!-- locator: Idea 1 -->
<!-- concept: operability -->
<!-- level: beginner -->

Two houses have the same pipes. In the first, they run behind a small door in the wall. In the second, they lie behind tiles.

One night both have a leak. In the first house somebody opens the door, sees the drop, and closes a valve. In the second they break the tiles, and find nothing. They break more tiles.

The pipes were equally good. But one house was built for the person who has to repair it.

Software needs such doors too:

- a way to **see** what is happening
- a way to **find** the broken part
- a way to **repair** it, or to go back

A system with good doors has good **operability**.

<!-- level: intermediate -->

In the house with the small door, the leak was found in minutes. With software you can measure this too. One night a new release breaks the prices page.

- **Notice:** a customer complains after 40 minutes.
- **Find:** the team reads the logs of nine servers one by one, 60 minutes.
- **Fix:** they build the old version again and install it by hand, 20 minutes.

Together 120 minutes. The bug was the same as in any other team. What cost the time was the missing help:

- an **alarm** when many pages fail: 2 minutes in place of 40
- a **page of graphs** for each part, which shows that errors began with the release: 10 in place of 60
- **one command** to go back to the last version: 3 in place of 20

Now it is 15 minutes.

<!-- level: advanced -->

Google's book on site reliability has a word for one enemy of operability: **toil**. That is work that is manual, repeated, could be automated, and grows with the service. Installing a release by hand on 40 servers is toil. Google's published goal is to keep it below half of each engineer's time.

Automation has a price too. A script that restarts slow servers keeps the service up, and hides the memory leak that makes them slow. People also lose practice with a job that a machine does. When the automation fails, they face the rare and hard cases, with little experience. So automate the routine, but log what the script did, and keep the manual way documented and tried.

Alarms need care. If one rings 200 times a day, people stop reading it. An alarm should mean that a person has to act now.


## Which switch does what? {#accidental-complexity}
<!-- locator: Idea 2 -->
<!-- concept: accidental-complexity -->
<!-- level: beginner -->

In one house, each switch in the kitchen turns on one lamp. In another house, the wires were laid in a hurry. The kitchen switch also turns off the fridge and the doorbell.

You want to change the kitchen lamp. In the first house this takes five minutes. In the second you must first find out what else hangs on that wire.

The lamp is not more difficult there. The *wiring* is.

Software has both kinds of difficulty:

- One belongs to the **problem**. Taxes are complicated, whatever program you write.
- The other belongs to the **way it was built**. This one is called accidental complexity, and you can remove it.

<!-- level: intermediate -->

The second house has wires that link things for no good reason. In software, such links are called **coupling**. An example: the table `price_updates` stores prices in dollars. Three programs read this table directly: the report, the search and the dashboard.

Now prices must be stored in cents.

- Tightly coupled: all three programs break. Three teams must change their code on the same day.
- With a **clear boundary**: the three programs call one function, `get_price`. It reads the cents and returns dollars. One place changes, and the three programs do not notice.

Links grow faster than parts. If each part may use each other part, 5 parts have 10 possible links, and 10 parts have 45.

Hiding a decision behind a simple interface is called **abstraction**. It is the main tool against this kind of complexity.

<!-- level: advanced -->

Fred Brooks named the two kinds in 1986: *essential* difficulty belongs to the problem, *accidental* difficulty to our tools and methods. He argued that most of what is left is essential, so no single tool will make us ten times quicker. Moseley and Marks answered in 2006 that much of the complexity in large systems is not essential, and that most of it comes from **state** and from the order in which things happen.

The line is hard to draw in practice. Is a cache accidental? The user never asked for it. But without it, the page may be too slow.

Abstractions cost something too. Each one must be learned. A wrong one is worse than some repeated code, because everybody bends their case to fit it. And hidden details come back: `get_price` looks like a simple call, until somebody uses it a million times in a loop.


## Moving a wall {#evolvability}
<!-- locator: Idea 3 -->
<!-- concept: evolvability -->
<!-- level: beginner -->

You want to change your flat. Painting a wall is easy. If you do not like the colour, you paint it again.

Taking out a wall is different. You cannot easily put it back. So you think longer, ask somebody who knows, and look for pipes inside first.

Good houses make changes possible: the walls that carry nothing can move. Good software does the same.

Two habits help:

- **Small steps.** Change one thing, look, go on.
- **A way back.** Before each step, ask how you would undo it.

Needs always change. A system that is easy to change has good **evolvability**.

<!-- level: intermediate -->

Before you take out a wall, you make sure that you can go back. Here is a larger change: the company buys its prices from a new supplier. Switching everybody in one night is a wall without a way back. Small steps look like this:

- Put an **adapter** in front of the old feed. The rest of the platform talks to the adapter only.
- Run the new feed beside the old one, and compare. Users still get the old prices.
- Send 5% of the readers to the new feed. With 10,000 readers, that is 500.
- A price is wrong. Go back to 0%, repair it, start again. The other 9,500 readers never saw the mistake.
- Raise the share to 50%, then 100%. Then remove the old feed.

Each step is small, and each can be undone. The adapter works because the boundary was clear.

<!-- level: advanced -->

Step by step replacement has names. A **strangler fig** lets a new system take over one function after another, until the old one can go. **Parallel change** (expand, migrate, contract) does it for one interface: add the new form, move all users, then remove the old form. A later lesson uses it for schemas.

Some steps have no way back: deleting raw data, publishing an interface for customers, sending an email. Spend your care there, and decide the other things quickly.

You cannot prepare for every change. A flexible part for a need that never comes is accidental complexity. The best preparation is usually a system that is simple, tested, and has its raw data.

**Where the picture breaks down:** a wall is moved once, while nobody lives in the room. Software changes every week, with all users inside. And old and new must work at the same time for days, which no builder has to manage.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening part, on maintainability.
- [Eliminating Toil](https://sre.google/sre-book/eliminating-toil/), a chapter of Google's book on site reliability.
- [Out of the Tar Pit](https://curtclifton.net/papers/MoseleyMarks06a.pdf) by Moseley and Marks: where complexity in large systems comes from.
- [Parallel Change](https://martinfowler.com/bliki/ParallelChange.html): changing an interface in three safe steps.
