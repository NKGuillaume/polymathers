---
slug: helping-and-being-understood
title: Helping and being understood
objectives:
- Help somebody so that they can do it alone next time
- Explain something from your field to a person who has never worked in it
concepts:
- help-that-teaches
- explaining-to-a-beginner
exercises:
- key: help-that-teaches-recall-1
  concept: help-that-teaches
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What makes help a help that teaches?
  typed: true
  text: The other person finds the {{answer}}, and can do it {{alone}} next time.
  decoys:
  - keyboard
  - twice
  accept:
  - - Answer
    - Bug
    - Cause
    - Error
    - Fault
    - Fix
    - Mistake
    - Problem
    - Solution
    - bug
    - cause
    - error
    - fault
    - fix
    - mistake
    - problem
    - solution
  - - Alone
    - By themselves
    - Independently
    - On their own
    - Themselves
    - Without help
    - Without you
    - by themselves
    - independently
    - on their own
    - themselves
    - without help
    - without you
  reference_answer: Finn found the missing price. The next time, Finn did not need Tara.
  difficulty: 1
- key: help-that-teaches-recall-2
  concept: help-that-teaches
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When do you fix it yourself first, and teach later?
  typed: true
  text: When it is {{urgent}}, for example when customers cannot pay.
  decoys:
  - easy
  - interesting
  accept:
  - - A crisis
    - An emergency
    - Critical
    - Urgent
    - a crisis
    - an emergency
    - critical
  reference_answer: Holding the seat takes time. When the shop stands still, there is none.
  difficulty: 1
- key: help-that-teaches-apply-1
  concept: help-that-teaches
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Mei's web page shows no picture. You see that the file name is misspelled. There is no hurry. Which help
    teaches?
  options:
  - text: '"Compare the name in your code with the name of the file."'
    correct: true
  - text: '"Let me sit there for a second. I will have it working at once."'
    note: Fast, but next time Mei will need you again.
  - text: '"That is a typical beginner''s mistake. Just look at it once more."'
    note: This puts Mei down, and gives no place to look.
  - text: '"Read the whole guide on web pages first, and then we will talk."'
    note: That is far too much. A hint points to one place.
  reference_answer: It points to one place, and Mei finds the mistake.
  difficulty: 2
- key: explaining-to-a-beginner-recall-1
  concept: explaining-to-a-beginner
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where do you begin, when somebody has never worked in your field?
  typed: true
  text: With something that they already {{know}}, and from there you go to what is {{new}}.
  decoys:
  - dislike
  - cheap
  accept:
  - - Know
    - Understand
    - understand
  - - New
    - Unfamiliar
    - Unknown
    - unfamiliar
    - unknown
  reference_answer: The shop owner knows orders by phone. From there it is a short way to an API.
  difficulty: 1
- key: explaining-to-a-beginner-recall-2
  concept: explaining-to-a-beginner
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Is that clear?" only gets a nod. How do you check better?'
  typed: true
  text: You ask them to {{explain}} it in their own words.
  decoys:
  - forget
  - print
  accept:
  - - Describe
    - Explain
    - Put
    - Repeat
    - Retell
    - Say
    - Summarise
    - Summarize
    - Tell
    - describe
    - put
    - repeat
    - retell
    - say
    - summarise
    - summarize
    - tell
  reference_answer: '"How would you explain it to your customers?" shows you what arrived.'
  difficulty: 1
- key: explaining-to-a-beginner-apply-1
  concept: explaining-to-a-beginner
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your aunt has a bakery. She asks what a backup is for. Which answer explains it best?
  options:
  - text: '"A second copy of your orders, kept elsewhere, in case one is lost."'
    correct: true
  - text: '"A redundant snapshot of the data store, for disaster recovery."'
    note: Every important word here is new to a baker.
  - text: '"That is complicated, but do not worry, I know how such things work."'
    note: Kind, but it explains nothing.
  - text: '"It is what you get when all of your data is backed up regularly."'
    note: This explains the word with the same word.
  reference_answer: It begins with her orders, and there is no new word in it.
  difficulty: 2
- key: explaining-to-a-beginner-connect-1
  concept: explaining-to-a-beginner
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Your neighbor, a gardener, wants to put photos into folders and asks for help. There is no hurry. What
    do you do?
  options:
  - text: Compare a folder to a seed box, and let the neighbor make the first one.
    correct: true
  - text: Compare a folder to a seed box, and then sort all the photos yourself.
    note: A clear explanation. But next time the neighbor will need you again.
  - text: Say that a folder is a directory, and let the neighbor make the first one.
    note: The neighbor does the work, but "directory" does not help a gardener.
  - text: Say that a folder is a directory, and then sort all the photos yourself.
    note: The word is new, and the neighbor cannot do it alone next time.
  reference_answer: It starts from something a gardener knows, and the neighbor does the work.
  difficulty: 3
- key: help-that-teaches-do-1
  concept: help-that-teaches
  kind: check
  dimension: application
  format: order
  prompt: Pim's spreadsheet shows an error, and nobody is in a hurry. Put your help in the order of this lesson.
  items:
  - I ask what Pim has tried so far.
  - I ask Pim to look at the cell with the error.
  - I wait while Pim reads the formula.
  - Pim finds the missing bracket and adds it.
  - Pim tells me in one sentence what was wrong.
  reference_answer: Ask, give a small hint, wait, let go.
  difficulty: 2
- key: help-that-teaches-do-2
  concept: help-that-teaches
  kind: check
  dimension: application
  format: sort
  prompt: A classmate is stuck, and there is enough time. Does the sentence help them to find it, or does it only
    hand over a solution?
  groups:
    Helps them find it:
    - '"Which line runs last before the error?"'
    - '"What did you change since it last worked?"'
    Hands over a solution:
    - '"Give me the mouse, I will do it"'
    - '"Here is my file, just use that"'
  replies:
  - piece: '"Which line runs last before the error?"'
    note: It points to one place. Your classmate looks there and finds it.
  - piece: '"What did you change since it last worked?"'
    note: It gives your classmate a place to look, and not the answer.
  - piece: '"Give me the mouse, I will do it"'
    note: You find the answer. Who will find it next time?
  - piece: '"Here is my file, just use that"'
    note: Your classmate has a solution now, but has found nothing.
  reference_answer: 'Ask yourself: who finds the answer?'
  difficulty: 2
- key: help-that-teaches-solve-3
  concept: help-that-teaches
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Tell me about a time you helped somebody to learn." One line does not fit such a story. Find it and
    fix it.'
  lines:
  - In April a new helper, Nils, could not read our stock list.
  - I asked which column was unclear.
  - Then I filled in the whole list for Nils.
  - Since then, Nils has kept the list alone.
  wrong: 2
  fix: I did one row with Nils, and Nils did the next two.
  decoys:
  - I told Nils to be a lot more careful with lists.
  - I said that the list was really very easy.
  replies:
  - piece: I told Nils to be a lot more careful with lists.
    note: Nils was not careless. The list was unclear. What did you show?
  - piece: I said that the list was really very easy.
    note: Then Nils feels slow, and still cannot read the list.
  reference_answer: Now the last line makes sense. Nils has practised it.
  difficulty: 2
- key: explaining-to-a-beginner-do-1
  concept: explaining-to-a-beginner
  kind: check
  dimension: application
  format: order
  prompt: You explain to a librarian what an index in a database does. Go from the known to the new.
  items:
  - You know the index at the back of a book.
  - You look up a word there and find the page.
  - So you need not read the whole book.
  - A database can keep such a list as well.
  - It is also called an index, and it makes searching fast.
  reference_answer: First the book, then the one new thing.
  difficulty: 2
- key: explaining-to-a-beginner-do-2
  concept: explaining-to-a-beginner
  kind: check
  dimension: application
  format: sort
  prompt: You talk to a cook who has never programmed. Which sentence can the cook follow as it is?
  groups:
    Can follow it:
    - The app remembers your last order
    - Two people can change the menu at once
    Needs an explanation:
    - The server caches the menu
    - The request returns a 404
  replies:
  - piece: The app remembers your last order
    note: '"Remembers" and "order" are everyday words.'
  - piece: Two people can change the menu at once
    note: There is no technical word in it.
  - piece: The server caches the menu
    note: In a kitchen, a server brings the plates. And what is "caches"?
  - piece: The request returns a 404
    note: What is a 404? "The page was not found" would be clear.
  reference_answer: Listen for words that only people from your field use.
  difficulty: 2
- key: explaining-to-a-beginner-solve-3
  concept: explaining-to-a-beginner
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You explain version control to a football coach. One line leaves the coach behind. Find it and fix it.
  lines:
  - You keep a notebook with all your training plans.
  - If a new plan fails, you look up the old one.
  - Version control stores commits in a repository.
  - So we can always go back to yesterday's files.
  wrong: 2
  fix: Version control is such a notebook for our files.
  decoys:
  - Version control shows you the diffs of a branch.
  - Version control is how we control our versions.
  replies:
  - piece: Version control shows you the diffs of a branch.
    note: '"Diffs" and "branch" are new words as well.'
  - piece: Version control is how we control our versions.
    note: This explains the word with the same word.
  reference_answer: The notebook is known. "Such a notebook for our files" is the one new step.
  difficulty: 2
- key: help-that-teaches-distinguish-1
  concept: help-that-teaches
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is there time to teach now, or do you fix it first?
  groups:
    Teach now:
    - A classmate's test fails, a week before the deadline
    - A new colleague asks how to read a log file
    Fix first, teach later:
    - Nobody can pay in the online shop
    - Everybody can see the customers' phone numbers
  replies:
  - piece: A classmate's test fails, a week before the deadline
    note: There is time. Your classmate can find it.
  - piece: A new colleague asks how to read a log file
    note: Nobody is waiting. This is a good moment to learn.
  - piece: Nobody can pay in the online shop
    note: Customers are waiting. Explain it tomorrow.
  - piece: Everybody can see the customers' phone numbers
    note: Each minute does harm. Close the gap first.
  reference_answer: Does each minute of waiting do harm? Then fix it first. But do come back later and teach.
  difficulty: 3
- key: help-that-teaches-transfer-1
  concept: help-that-teaches
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Your cousin is stuck on 3x + 4 = 19. The homework is for next week. Which help teaches?
  options:
  - text: '"What could you do on both sides, so that the 4 goes away?"'
    correct: true
  - text: '"x is 5. Write that down, and then go on with the next one."'
    note: This hands over the answer. The next equation will be just as hard.
  - text: '"You really have to listen more in class, then you can do it."'
    note: This is a reproach, and not a place to look.
  - text: '"First read the whole chapter on equations again, then ask me."'
    note: That is far too much. A hint points to one step.
  reference_answer: It points to one step, and your cousin takes it.
  difficulty: 3
- key: explaining-to-a-beginner-distinguish-1
  concept: explaining-to-a-beginner
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You have explained how a backup works. Does the question show what arrived, or does it only get a nod?
  groups:
    Shows what arrived:
    - '"What would you do if your laptop broke today?"'
    - '"How would you explain it to your partner?"'
    Only gets a nod:
    - '"Did you understand everything?"'
    - '"That was clear, or not?"'
  replies:
  - piece: '"What would you do if your laptop broke today?"'
    note: The answer shows whether the idea can be used.
  - piece: '"How would you explain it to your partner?"'
    note: They have to find their own words for it.
  - piece: '"Did you understand everything?"'
    note: Most people say yes, to be polite.
  - piece: '"That was clear, or not?"'
    note: This nearly asks for a yes.
  reference_answer: A good check cannot be answered with yes or no.
  difficulty: 3
- key: explaining-to-a-beginner-transfer-1
  concept: explaining-to-a-beginner
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A friend knows checkers, but not chess, and asks you how chess works. Which start fits this lesson?
  options:
  - text: '"The board is the same. But here, each kind of piece has its own moves."'
    correct: true
  - text: '"You open with a gambit, and then you fight to control the center."'
    note: '"Gambit" is a new word, and so is the idea of a center.'
  - text: '"Chess is very old, and it takes many years until you are any good."'
    note: This may be true, but it does not say how chess works.
  - text: '"You have to play a hundred games first, and then you will see it."'
    note: This explains nothing.
  reference_answer: The board is known from checkers. The moves are the one new thing.
  difficulty: 3
---

## Hold the seat, then let go {#help-that-teaches}
<!-- locator: Idea 1 -->
<!-- concept: help-that-teaches -->
<!-- level: beginner -->

Finn's program adds up five prices, and the total is wrong. Tara sees at once that the loop skips the last price. Two ways to help:

- Tara takes the keyboard and types the fix. One minute.
- Tara asks: "Which prices does the loop visit?" Finn prints them, sees that one is missing, and repairs the loop. Ten minutes.

A week later, another loop goes wrong. After the first kind of help, Finn calls Tara. After the second, Finn prints the numbers.

**Help that teaches** means that the other person finds the answer, and can do it alone next time.

It is like teaching somebody to ride a bike: you hold the seat, and then you let go.

<!-- level: intermediate -->

Four steps:

1. **Ask** what the person has tried. Then you do not explain what they know.
2. **Give a small hint**: a question, or one place to look. Not the fix.
3. **Wait.** The keyboard stays with them.
4. **Let go.** They say in their own words what was wrong.

In an interview, "I fixed it for Finn" shows that *you* can fix things. For a story about helping, the best result is what the other person can do now: "Since then, Finn finds such faults alone."

Where the bike stops: nobody is in a hurry there. If a shop's payment page is down, fix it first and teach later.

<!-- level: advanced -->

A survey of 350 employees and their supervisors compared two kinds of help. People who were helped to do it themselves did better work. People who were simply given the solution did worse. A survey like this cannot prove the cause.

And a hint is no magic. In three experiments, children aged 7 to 9 got an answer or a hint that they had not asked for. Both made them feel a little less able.

So ask first: "Would you like a hint, or shall I leave you to it?"

If the second hint does not help either, show the step and explain it. Help is not a quiz.


## Start on their side {#explaining-to-a-beginner}
<!-- locator: Idea 2 -->
<!-- concept: explaining-to-a-beginner -->
<!-- level: beginner -->

The owner of a flower shop asks Tara: "What is an API?" First try:

"An interface where the client sends requests to endpoints." The owner nods, and asks nothing more.

Second try:

"Your customers order by phone. They do not walk into your store room. They ask, and you answer. An API is such a phone line, but between two programs. Your website asks the delivery firm: when can you bring this?"

Now the owner asks: "So is the day on my website always right?" That question shows that it arrived.

**Explaining to a beginner** means: start from something that they know, and go from there to the new thing, in words that they use.

<!-- level: intermediate -->

Four steps:

1. **Ask** what they know, and what they need it for.
2. **Begin with the known**: the phone in the shop.
3. **Add one new thing.** If you need a technical word, explain it right there.
4. **Check.** "Is that clear?" gets a nod. "How would you explain it to your customers?" shows what arrived.

An interviewer may ask for this directly: "Explain it to me as if I had never programmed." Use the same steps.

It is like building a bridge: you begin on their side of the river. Where that stops: you can see whether a bridge reaches the other side. Whether an explanation did, you have to ask.

<!-- level: advanced -->

Why is this hard? Once you know something, it is difficult to judge what others know. In one set of experiments, people studied facts and then estimated how many beginners would know them. When they had to answer the question themselves first, studying made their estimates worse. So do not guess. Ask.

Plain does not mean that all technical words must go. The plain language guide of the US government keeps the necessary ones, and explains them where they are used.

Plain is not childish either. The shop owner knows more about flowers than you do. Talk as one expert to another.

Say where your comparison stops: "On the phone you hear a person. Here, only programs talk."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Teach me fishing or give me the fish](https://pmc.ncbi.nlm.nih.gov/articles/PMC9819189/), 2022 (CC BY 4.0): the survey of 350 employees and their supervisors.
- [Here, let me do it for you](https://pmc.ncbi.nlm.nih.gov/articles/PMC12379839/), Sierksma and Brummelman, 2025 (CC BY 4.0): how children feel about answers and hints that they did not ask for.
- [The curse of knowledge when predicting others' knowledge](https://pmc.ncbi.nlm.nih.gov/articles/PMC9794110/), Tullis and Feder, 2022: why it is hard to guess what beginners know.
- [Avoid jargon](https://digital.gov/guides/plain-language/principles/avoid-jargon), in the plain language guide of Digital.gov, US General Services Administration: which technical words to keep, and where to explain them.
- [The ideas of A Philosophy of Software Design](/pathways/philosophy-of-software-design), lesson 5: words that help the next person who reads your code.
