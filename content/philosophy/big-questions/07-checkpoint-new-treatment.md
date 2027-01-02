---
slug: checkpoint-new-treatment
title: 'Checkpoint: A doctor and a new treatment'
objectives:
- Choose the right idea when nobody names it
- Separate what a doctor knows, what they expect and what they value
concepts:
- knowledge
- scepticism
- problem-of-induction
- is-ought-gap
- moral-relativism
- claim-and-evidence
exercises:
- key: right-diagnosis
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  solved:
  - Would the doctor have said something else if the patient had something else?
  - Being right is only one of three parts.
  - 'Smaller case: a coin decides “flu”, and it is flu.'
  parts:
  - kind: choice
    ask: What’s true at this moment?
    right:
    - Right by luck, so nobody knows it yet
    wrong:
    - t: Dr. Okoro knows it, since the result is right
      note: The same words would have come if Mia’s blood were fine.
    - t: It’s false, since the samples were mixed up
      note: Mia does lack iron.
    reply: The reason comes from somebody else’s blood.
  - kind: choice
    ask: The mix-up is noticed. What now?
    right:
    - Read Mia’s own sample
    wrong:
    - t: Leave it, the result was right
      note: You only know that after reading Mia’s sample.
    - t: Treat Mia for something else
      note: A mix-up isn’t evidence for another illness.
    reply: Two minutes, and luck turns into knowledge.
  prompt: 'It’s late. Dr. Okoro mixes up two blood samples, reads the wrong one, and tells Mia: “It’s iron.” Mia’s
    own sample, unread, shows the same lack of iron.'
  reference_answer: A right answer from the wrong tube isn’t a diagnosis.
  difficulty: 2
- key: right-diagnosis-2
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  solved:
  - Would the doctor have said something else if the patient had something else?
  - Being right is only one of three parts.
  - 'Smaller case: a coin decides “flu”, and it is flu.'
  parts:
  - kind: choice
    ask: What’s true about the AI’s answer for Jon?
    right:
    - Right by luck, from a mark in the corner
    wrong:
    - t: It recognized the pneumonia in Jon’s lungs
      note: It looked at the corner, not at the lungs.
    - t: It’s wrong, because of the mark
      note: Jon does have pneumonia.
    reply: Healthy people in that ward would have got the same answer.
  - kind: choice
    ask: Which test shows it?
    right:
    - Cover the corner and run it again
    wrong:
    - t: Ask for 100 more pictures from the same ward
      note: They all have the mark.
    - t: Ask the AI how sure it is
      note: It may be very sure of the mark.
    reply: If the answer changes, it never saw the lungs.
  prompt: An AI reads X-rays. It says “pneumonia” for Jon, and Jon has it. Then someone finds out that the AI says
    it for every picture from Jon’s ward, because of a mark in the corner.
  reference_answer: Right about Jon, and useless for the next patient.
  difficulty: 2
  case_of: right-diagnosis
- key: not-hundred-percent
  concept: scepticism
  kind: check
  dimension: application
  format: steps
  solved:
  - Does the sentence name something about this drug, or would it fit every drug?
  - “No proof” and “no reason” are different.
  - 'Smaller case: “No bridge is 100% safe” says nothing about this bridge.'
  parts:
  - kind: choice
    ask: What’s the best answer?
    right:
    - True, and the trials are still good reasons
    wrong:
    - t: Wrong, three trials are complete proof
      note: Even large trials leave a small chance of error.
    - t: True, so he shouldn’t take any medicine at all
      note: Then he couldn’t trust food or bridges, either.
    reply: Not certain, and far from groundless.
  - kind: choice
    ask: Which remark would be a real reason for doubt?
    right:
    - Two of the trials left out people his age
    wrong:
    - t: Doctors have been wrong in the past
      note: Yes, about all sorts of things. And this drug?
    - t: The human body is a mystery
      note: That would speak against every treatment.
    reply: That’s about him and this drug, and you can look into it.
  prompt: 'A new drug helped in three large trials. Mr. Weiss says: “You can’t be a hundred percent sure. So it’s
    only a belief.”'
  reference_answer: Ask “what speaks against it?” before “could it be wrong?”
  difficulty: 2
- key: not-hundred-percent-2
  concept: scepticism
  kind: check
  dimension: application
  format: steps
  solved:
  - Does the sentence name something about this drug, or would it fit every drug?
  - “No proof” and “no reason” are different.
  - 'Smaller case: “No bridge is 100% safe” says nothing about this bridge.'
  parts:
  - kind: choice
    ask: What’s the best answer?
    right:
    - It can fail, and it still counts for a lot
    wrong:
    - t: If it can fail, it’s worthless
      note: Then no measurement would be worth anything.
    - t: It can’t fail if you follow the instructions
      note: It can, just rarely.
    reply: Less than certain is still something.
  - kind: choice
    ask: Which remark would be a real reason for doubt?
    right:
    - Lin’s whole family has it and Lin has a fever
    wrong:
    - t: A friend of Lin’s doesn’t believe in tests
      note: That’s about the friend.
    - t: No test on Earth is perfect
      note: True of each one, so it says nothing about this one.
    reply: Now something speaks for an error, and a second test makes sense.
  prompt: 'A rapid test says that Lin is healthy. Lin writes: “Tests can fail, so the result tells me nothing.”'
  reference_answer: Doubt is worth something when it points to something.
  difficulty: 2
  case_of: not-hundred-percent
- key: a-thousand-patients
  concept: problem-of-induction
  kind: check
  dimension: application
  format: steps
  solved:
  - On whom was it tried? Is the next patient like them?
  - Look for the cause, not for a larger number.
  - 'Smaller case: shoes that fit 100 adults. And a child?'
  parts:
  - kind: choice
    ask: What does the step from 1,000 adults to this child assume?
    right:
    - That children react like adults
    wrong:
    - t: That 1,000 is a large enough number
      note: 10,000 adults would leave the same gap.
    - t: That the 1,000 got well because of the treatment
      note: Say they did. The gap to the child is still there.
    reply: 'That’s the bridge, and it’s shaky: children aren’t small adults.'
  - kind: choice
    ask: What helps most before the decision?
    right:
    - Find out how the drug works in a small body
    wrong:
    - t: Wait for 1,000 more adults
      note: They wouldn’t be any more like the child.
    - t: Ask whether the 1,000 were satisfied
      note: Nice to know, and no help here.
    reply: Know the cause, and you can say whether it carries over.
  prompt: The treatment has helped 1,000 patients, all of them adults. Now a six-year-old needs it.
  reference_answer: The number says how well it’s supported for people **like those**.
  difficulty: 2
- key: a-thousand-patients-2
  concept: problem-of-induction
  kind: check
  dimension: application
  format: steps
  solved:
  - On whom was it tried? Is the next patient like them?
  - Look for the cause, not for a larger number.
  - 'Smaller case: shoes that fit 100 adults. And a child?'
  parts:
  - kind: choice
    ask: What did 40 good years quietly assume?
    right:
    - That the germs stay as they were
    wrong:
    - t: That doctors remember each patient
      note: Memory isn’t the weak spot.
    - t: That 40 years is long enough to prove a cure for good
      note: No number of years reaches into the next one.
    reply: Germs change. Then the past is about other germs.
  - kind: choice
    ask: What helps most now?
    right:
    - Test the germs from these three patients
    wrong:
    - t: Count all the cures since the beginning again
      note: You’d get the same large number.
    - t: Give it a fourth time, since it nearly always works
      note: “Nearly always” was before this spring.
    reply: Look at what may have changed.
  prompt: An antibiotic has cured this infection for 40 years. This spring, three patients don’t respond to it.
  reference_answer: The longer something has worked, the less people look. That’s when a change goes unseen.
  difficulty: 2
  case_of: a-thousand-patients
- key: should-she-take-it
  concept: is-ought-gap
  kind: check
  dimension: application
  format: steps
  solved:
  - Which sentence says what matters? Is there one?
  - The numbers are the doctor’s field. Whose field is the rest?
  - 'Smaller case: “It’s cheaper.” And so? Only if money matters most here.'
  parts:
  - kind: choice
    ask: Which unsaid premise does Ms. Adler reject?
    right:
    - More time counts more than how it’s spent
    wrong:
    - t: The treatment adds four months
      note: Ms. Adler doesn’t question the number.
    - t: The hospital is well run
      note: Nobody said anything about that.
    reply: Now it’s in the open.
  - kind: choice
    ask: Who can settle that premise?
    right:
    - Ms. Adler, because it’s about her life
    wrong:
    - t: The doctor, because of the medical training
      note: That training covers the four months.
    - t: A larger study with more patients
      note: It would make “four months” more exact, and nothing else.
    reply: Facts from the doctor, values from the patient. They need both.
  prompt: '“The treatment adds four months of life on average. So Ms. Adler should take it.” Ms. Adler: “I’d spend
    three of them in the hospital. I’d rather be in my garden.”'
  reference_answer: A doctor can know the numbers and still not know what you should do.
  difficulty: 2
- key: should-she-take-it-2
  concept: is-ought-gap
  kind: check
  dimension: application
  format: steps
  solved:
  - Which sentence says what matters? Is there one?
  - The numbers are the doctor’s field. Whose field is the rest?
  - 'Smaller case: “It’s cheaper.” And so? Only if money matters most here.'
  parts:
  - kind: choice
    ask: Which unsaid premise does the leaflet use?
    right:
    - What most people choose is best for you
    wrong:
    - t: The operation is done very often
      note: That’s what the leaflet says out loud.
    - t: Operations are better than pills
      note: The leaflet doesn’t compare them.
    reply: Say it, and you can test it.
  - kind: choice
    ask: Which patient shows that it’s not always so?
    right:
    - A pianist, for whom it risks a numb finger
    wrong:
    - t: Somebody who chose it and is happy
      note: That fits the leaflet.
    - t: Somebody who can’t decide yet
      note: That speaks neither for it nor against it.
    reply: What most people would accept can be too much for one.
  prompt: “Most patients choose the operation. So you should, too,” says a leaflet.
  reference_answer: “Most people do” is a count. “You should” needs to know what matters to you.
  difficulty: 2
  case_of: should-she-take-it
- key: two-doctors-two-customs
  concept: moral-relativism
  kind: check
  dimension: application
  format: steps
  solved:
  - Is it only said that they differ? Or that nobody is right?
  - Ask for the reasons behind the custom.
  - 'Smaller case: two maps of one town differ. Is the town nowhere?'
  parts:
  - kind: choice
    ask: What’s wrong with the student’s step?
    right:
    - Differing doesn’t show that nobody is right
    wrong:
    - t: The two hospitals don’t really differ
      note: They do, that was observed.
    - t: Students shouldn’t judge doctors
      note: Who says it doesn’t matter.
    reply: It’s one step too many.
  - kind: choice
    ask: 'Both hospitals say: “We want to spare the patient pain.” What does that suggest?'
    right:
    - Same value, different view of what helps
    wrong:
    - t: One of them must be lying
      note: Both can mean it.
    - t: Values can never be compared
      note: 'They just were: they’re the same.'
    reply: Then you can ask what really spares patients pain, and find out.
  prompt: 'In one hospital, doctors tell a dying patient the truth. In another country, they tell only the family.
    A student says: “So there’s no right way.”'
  reference_answer: Look under the custom before you decide that values differ.
  difficulty: 2
- key: two-doctors-two-customs-2
  concept: moral-relativism
  kind: check
  dimension: application
  format: steps
  solved:
  - Is it only said that they differ? Or that nobody is right?
  - Ask for the reasons behind the custom.
  - 'Smaller case: two maps of one town differ. Is the town nowhere?'
  parts:
  - kind: choice
    ask: What follows if the head is right?
    right:
    - Nobody there could ever object and be right
    wrong:
    - t: The prisoners agree to it as well
      note: Nobody asked them. That’s the point.
    - t: The inspector may not travel there
      note: The head didn’t say that.
    reply: Then “everyone approves” settles everything, for good.
  - kind: choice
    ask: 'And “everyone approves”: what does a look at the case show?'
    right:
    - The ones who were used weren’t asked
    wrong:
    - t: The clinic has very few patients
      note: Its size doesn’t matter.
    - t: Approval was measured too long ago
      note: Even a fresh vote would leave them out.
    reply: Ask whose approval is being counted.
  prompt: 'An inspector criticizes a clinic for testing drugs on prisoners without asking them. The head of the
    clinic says: “Here everyone approves of it. So here, it’s right.”'
  reference_answer: “Here it’s normal” is often said by those who don’t have to bear it.
  difficulty: 2
  case_of: two-doctors-two-customs
- key: the-wonder-pill
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - with pill   90 of 100 better
  - after       6 weeks
  - no pill     89 of 100 better
  - price       $40 a month
  solved:
  - Claim, evidence, what would prove you wrong.
  - Look for the line that explains why it seemed so good.
  - 'Smaller case: a cough syrup “helps” in a week. Colds end in a week.'
  parts:
  - kind: choice
    ask: 'Your claim: what did Dr. Haas see?'
    right:
    - Pain that goes away by itself
    wrong:
    - t: A pill that works only in this practice
      note: Look at the line about people who got nothing.
    - t: Nothing, it was all made up
      note: The patients did get better.
    reply: They got better. The pill wasn’t the reason.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line tells you what happens without the pill?
    isLog: true
    reply: Just as many get better with nothing.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without the pill, clearly fewer get better
    wrong:
    - t: Dr. Haas’s patients were all satisfied
      note: They got better, so they would be.
    - t: The pill is sold in more countries
      note: Sales don’t show an effect.
    reply: Then the pill did something after all.
  prompt: 'For two years, Dr. Haas has given a new pill for back pain, and nearly all patients got better. Now a
    large trial finds no effect. Dr. Haas: “I saw it with my own eyes!”'
  reference_answer: Two honest years, and no comparison with people who got nothing.
  difficulty: 4
- key: the-wonder-pill-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 10 years    no complaints
  - March       new plant, new filler
  - dizzy       only new packs
  - dose        unchanged
  solved:
  - Claim, evidence, what would prove you wrong.
  - Look for the line that explains why it seemed so good.
  - 'Smaller case: a cough syrup “helps” in a week. Colds end in a week.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Something about the pill changed in March
    wrong:
    - t: Patients are more anxious this year
      note: Then it wouldn’t start at one plant.
    - t: The drug was never any good
      note: Ten years speak against that.
    reply: The ten years are about the old pill.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line names something that’s new?
    isLog: true
    reply: New plant, new filler, since March.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Patients with old pills are just as dizzy
    wrong:
    - t: The new plant is very modern
      note: Modern plants make mistakes, too.
    - t: In April, more patients are dizzy
      note: That fits your claim.
    reply: Then it isn’t the new plant.
  prompt: 'A heart drug did well for ten years. Since March, patients feel dizzy. The maker says: “Ten good years.
    It can’t be the drug.”'
  reference_answer: Ten years of trust belonged to a pill that’s no longer made.
  difficulty: 4
  case_of: the-wonder-pill
- key: doctor-knowledge-1
  concept: knowledge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A healer says “your left kidney” to every visitor. For one visitor in a hundred, it’s true. What did that
    visitor learn from the healer?
  reference_answer: The sentence didn’t depend on the kidney.
  difficulty: 3
  options:
  - text: Nothing they could rely on
    correct: true
  - text: The truth about their kidney, from someone who knew
    note: Ninety-nine others heard the same.
  - text: That healers are always wrong
    note: This time the sentence was true.
- key: doctor-knowledge-2
  concept: knowledge
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: A note in the file claims too much. Fix the line.
  reference_answer: The reason has to come from the rib.
  difficulty: 3
  lines:
  - The patient has a broken rib
  - I think so because the patient looks tired
  - So I know that it is broken
  wrong: 1
  fix: I think so because I see it in the scan
  decoys:
  - I think so because I have a good feeling
  - I think so because it is often broken
  replies:
  - piece: I think so because I have a good feeling
    note: The feeling doesn’t come from the rib.
  - piece: I think so because it is often broken
    note: Often isn’t this rib.
- key: doctor-certainty-1
  concept: scepticism
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Dr. Lund hears four objections to a vaccine. Which can be looked into?
  reference_answer: Two of them name something. The other two would speak against everything.
  difficulty: 3
  groups:
    Can be looked into:
    - “One batch was stored too warm”
    - “The trial had only men in it”
    Fits every vaccine:
    - “Science has erred before”
    - “Who can really know anything?”
- key: doctor-certainty-2
  concept: scepticism
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Parents want a guarantee that the operation will go well. What’s an honest answer?
  reference_answer: Between a guarantee and a shrug lies the evidence.
  difficulty: 3
  options:
  - text: “I can’t promise, but here are my reasons”
    correct: true
  - text: “I guarantee it, so please don’t worry about it”
    note: Nobody can guarantee that.
  - text: “Anything can happen, so I can’t say anything about it”
    note: 'The surgeon can say a lot: how often it went well.'
- key: doctor-induction-1
  concept: problem-of-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A hospital in the mountains takes over a fever plan that worked in a hot, damp city. Which question comes
    first?
  reference_answer: Find out what made it work.
  difficulty: 3
  options:
  - text: Does the plan depend on the climate?
    correct: true
  - text: How many years did it work there?
    note: Every one of them was in the heat.
  - text: Who wrote the plan?
    note: A good author could still have written it for the city.
- key: doctor-induction-2
  concept: problem-of-induction
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: A nurse has given this injection a thousand times. Today the bottle looks different. Put the steps in
    order.
  reference_answer: The habit was right for the old bottle.
  difficulty: 3
  items:
  - Notice what’s different today
  - Ask what the thousand times relied on
  - Read the strength on the new label
  - Work out the dose again
- key: doctor-should-1
  concept: is-ought-gap
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Begin with the fact, end with the advice, and put the step nobody says aloud in between.
  reference_answer: Another patient, another middle line, another end.
  difficulty: 2
  items:
  - The therapy makes him tired all day
  - Being awake for his grandchildren matters most to him
  - So he should stop the therapy
- key: doctor-should-2
  concept: is-ought-gap
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Two doctors argue about a screening test. Both agree: it saves 2 lives in 1,000, and it frightens 50
    healthy people. What’s left to argue about?'
  reference_answer: The facts are on the table. What they weigh isn’t in them.
  difficulty: 3
  options:
  - text: Whether 2 lives are worth 50 frights
    correct: true
  - text: How many lives the test will really save
    note: They agree on 2 in 1,000.
  - text: Whether the 50 people are really healthy
    note: They agree on that, too.
- key: doctor-relative-1
  concept: moral-relativism
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “In my culture, we don’t tell children that they’re ill.” A nurse wants to be respectful and still think
    clearly. What’s a good first step?
  reference_answer: Reasons can be weighed. A label can’t.
  difficulty: 3
  options:
  - text: Ask what the silence is meant to protect
    correct: true
  - text: Say that no culture is better than another
    note: That ends the talk before the reasons come up.
  - text: Say that the custom is wrong
    note: Maybe. But you don’t know the reasons yet.
- key: doctor-relative-2
  concept: moral-relativism
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: At the ethics meeting. Who reports that people differ, and who says that nobody is right?
  reference_answer: A report can be checked with a survey. The other claim can’t.
  difficulty: 3
  groups:
    People differ:
    - “In Japan, families decide more often”
    - “Older patients here see it another way”
    Nobody is right:
    - “There’s no truth about it, only habits”
  replies:
  - piece: “Older patients here see it another way”
    note: That says how they see it, not whether they’re right.
- key: doctor-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: “Our new scanner has found every tumor so far.” Which news would support that, and which would shake it?
  reference_answer: A miss shows up only if somebody looks for it.
  difficulty: 3
  groups:
    Supports it:
    - Patients it cleared are healthy a year later
    Shakes it:
    - Nobody followed up the patients it cleared
    - Two tumors were found elsewhere, a week after it
  replies:
  - piece: Nobody followed up the patients it cleared
    note: Then “every tumor” means “every tumor it found”.
- key: doctor-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A ward has had no infection in a year and wants to stop testing for them. What do you ask first?
  reference_answer: No tests, no findings. That isn’t the same as no infections.
  difficulty: 3
  options:
  - text: How would we notice an infection without the tests?
    correct: true
  - text: How long would a ward have to go without one, two years or three?
    note: You’d wait for a number that can’t answer it.
  - text: Who had the idea of testing in the first place?
    note: That doesn’t say whether it’s still needed.
---

## In the clinic {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: knowledge -->
<!-- short -->

You spend a day with a doctor and a new treatment. Six problems, and nobody tells you which idea fits. Miss one, and it comes back as a new case.

<!-- task: right-diagnosis -->

<!-- task: not-hundred-percent -->

<!-- task: a-thousand-patients -->

<!-- task: should-she-take-it -->

<!-- task: two-doctors-two-customs -->

<!-- task: the-wonder-pill -->

### Unit done
You can tell luck from knowledge, a reason from a mere “could be”, and a number from a “should”.

Next puzzle: you can give one medicine to five people or to one. Is it enough to **count**?

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Knowledge:** true, believed, and the reason leads to the fact. Ask: if it weren’t so, would I have noticed?
- **Certainty:** nearly everything *could* be false. A reason to doubt names something about this case.
- **Induction:** past cases support the next one if it’s like them. Ask what made them come out that way, and whether it’s still there.
- **“Is” and “should”:** facts alone don’t tell you what to do. Say the missing premise about what matters out loud.
- **Relativism:** that people disagree doesn’t show that nobody is right. If “right” is only what a group approves of, no reformer was ever right.
- **One question for all of them:** what would count against it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Analysis of Knowledge](https://plato.stanford.edu/entries/knowledge-analysis/) for the first idea.
- [The Problem of Induction](https://plato.stanford.edu/entries/induction-problem/) for the third.
- [Hume’s Moral Philosophy](https://plato.stanford.edu/entries/hume-moral/) for the fourth.
