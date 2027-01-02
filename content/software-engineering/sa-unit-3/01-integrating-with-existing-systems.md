---
slug: integrating-with-existing-systems
title: Integrating with existing systems
objectives:
- Choose how two systems exchange data by how fresh it has to be
- Keep the other system’s words and failures out of your own
concepts:
- joining-systems
exercises:
- key: which-link
  concept: joining-systems
  kind: check
  dimension: application
  format: sort
  groups:
    Ask at once, and wait:
    - Is this insurance still valid? The patient’s at the desk
    Send a message, and go on:
    - The lab should test this blood sample
    - Tell the patient that the visit has moved
    A file each night:
    - All of yesterday’s visits for the tax advisor
  replies:
  - piece: The lab should test this blood sample
    note: Nurse Lena needn’t stand there until the lab answers. It only mustn’t get lost.
  - piece: All of yesterday’s visits for the tax advisor
    note: Nobody there looks before tomorrow morning.
  prompt: The clinic is connected to four others. Which kind of link fits?
  reference_answer: 'Somebody’s waiting: ask. It has to get there, but nobody’s waiting: message. Once a day is
    enough: file.'
  difficulty: 2
- key: which-link-2
  concept: joining-systems
  kind: check
  dimension: application
  format: sort
  groups:
    Ask at once, and wait:
    - Does the bank accept this card?
    Send a message, and go on:
    - The warehouse should pack this pair
    A file each night:
    - The sales figures for head office
    - New photos from the shoe maker
  replies:
  - piece: The warehouse should pack this pair
    note: If the warehouse is down for ten minutes, the shop should still sell.
  prompt: An online shoe shop. Which kind of link fits?
  reference_answer: At the checkout someone’s waiting for the bank. The warehouse can take a minute.
  difficulty: 2
  case_of: which-link
- key: strange-words
  concept: joining-systems
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - get patient from insurer
  - if patient.stat is 2
  - '  show “covered”'
  solved:
  - What does their system call it, and what do you?
  - In how many places would you have to change it?
  - 'Smaller case: one travel plug at the wall, or a foreign plug on each device?'
  parts:
  - kind: line
    ask: Tap the line that will hurt when the insurer changes something.
    right: 2
    miss: Which line uses a word that only makes sense over there?
    reply: 2? Whoever reads this in a year has to call the insurer.
  - kind: fix
    ask: How should that line read?
    text: if patient {{is insured}}
    tiles:
    - t: has stat 2 or 3
      note: Now there are two strange numbers in it.
    - t: has a policy number
      note: Even people whose insurance has run out have a number.
    reply: A word from the clinic. What it means over there stands in one place only.
  - kind: number
    ask: The insurer changes 2 to 20. Without a translator, you had to change 14 places. In how many do you have
      to change it now?
    right: 1
    slips:
    - t: 14
      note: They all ask “is insured” now.
    - t: 0
      note: Somebody has to know that it’s 20 now.
    reply: In the translator, and nowhere else.
  prompt: 'The insurer’s system says “stat: 2” when somebody’s insured, and “stat: 7” when they aren’t. This is
    how the clinic’s program uses it, in 14 places.'
  reference_answer: A **translator** at the border turns their words into yours. Inside, everybody speaks clinic.
  difficulty: 2
- key: strange-words-2
  concept: joining-systems
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - get weather from service
  - if tmp_f is under 32
  - '  warn about frost'
  solved:
  - What does their system call it, and what do you?
  - In how many places would you have to change it?
  - 'Smaller case: one travel plug at the wall, or a foreign plug on each device?'
  parts:
  - kind: line
    ask: Tap the line that will hurt when the service changes something.
    right: 2
    miss: Which line uses a word that only makes sense over there?
    reply: The app is full of their names and their units.
  - kind: fix
    ask: How should that line read?
    text: if {{temperature}} is under 0
    tiles:
    - t: tmp_f minus 32
      note: Half a conversion, and still their name.
    - t: tmp_f divided by 2
      note: That’s an old rule of thumb for hikers.
    reply: The garden app thinks in its own unit. It gets converted once, when it comes in.
  - kind: choice
    ask: The app switches to another weather service. What has to be rewritten?
    right:
    - Only the translator at the border
    wrong:
    - t: All 9 places that use the temperature
      note: They only know “temperature”.
    - t: Nothing, as weather is the same everywhere
      note: The other one calls it “t” and gives Celsius.
    reply: That’s what it’s for. You can swap the other side.
  prompt: A weather service gives the temperature in Fahrenheit, as “tmp_f”. A garden app uses it in 9 places.
  reference_answer: 'The border is also the spot where you look for odd values: 900 degrees doesn’t get in.'
  difficulty: 2
  case_of: strange-words
- key: insurer-is-down
  concept: joining-systems
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the patient at the desk see?
  - What can you do without an answer, and what can’t you?
  - 'Smaller case: the card reader’s down. Does the bakery close?'
  parts:
  - kind: number
    ask: How many bookings get stuck each time?
    right: 30
    slips:
    - t: 15
      note: That’s in one hour.
    - t: 2
      note: Those are the hours.
    reply: 2 × 15, because of a system that isn’t yours.
  - kind: choice
    ask: What should the program do while there’s no answer?
    right:
    - Take the booking, and mark it “not checked yet”
    wrong:
    - t: Turn the booking down and ask them to call back
      note: Then *their* failure has become yours.
    - t: Take the booking as if the insurance were fine
      note: It usually is. But then nobody will check it.
    reply: The patient gets a time. The question stays open, where everyone can see it.
  - kind: choice
    ask: The insurer’s back. What about the open questions?
    right:
    - The program asks again by itself
    wrong:
    - t: Tomas looks through the list at night
      note: He’d do it. Twice. Then he’d forget.
    - t: They stay open until the visit itself
      note: Then someone stands at the desk without insurance.
    reply: It takes the open ones from a list, one after the other. Slowly, so it doesn’t knock the insurer over
      again.
  prompt: The insurer’s system is down for two hours about once a month. The booking program asks it about each
    new booking, and waits. 15 bookings come in per hour.
  reference_answer: Decide beforehand what happens when there’s no answer. Otherwise the program decides, and it
    waits.
  difficulty: 3
- key: insurer-is-down-2
  concept: joining-systems
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the patient at the desk see?
  - What can you do without an answer, and what can’t you?
  - 'Smaller case: the card reader’s down. Does the bakery close?'
  parts:
  - kind: number
    ask: How many orders get stuck each time?
    right: 36
    slips:
    - t: 12
      note: That’s in one hour.
    - t: 4
      note: 12 ÷ 3? Each hour brings 12.
    reply: 3 × 12.
  - kind: choice
    ask: What should the page do while there’s no answer?
    right:
    - Take the order, and check the distance later
    wrong:
    - t: 'Show a note: “please try again in three hours”'
      note: They’ll buy their cake elsewhere.
    - t: Deliver to everybody, however far
      note: Even to the next state?
    reply: If one’s too far away after all, somebody calls. That’s one call, not 36 lost orders.
  - kind: choice
    ask: For which shop would waiting be right?
    right:
    - One that can’t undo it, such as a pharmacy
    wrong:
    - t: One whose customers are in a great hurry
      note: They’d be the last ones who want to wait.
    - t: One that has more orders in an hour
      note: Then even more would be stuck.
    reply: '“May these two drugs be taken together?” Here, no answer means: stop.'
  prompt: A bakery’s order page asks a map service how far away each customer lives, and waits. The service is down
    for 3 hours about once a month. 12 orders come in per hour.
  reference_answer: Without an answer, you can go on or stop. What a mistake would cost decides which.
  difficulty: 3
  case_of: insurer-is-down
- key: join-recall-1
  concept: joining-systems
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Finish the rule.
  reference_answer: The first protects you from their changes, the second from their failures.
  difficulty: 1
  text: Turn their words into yours in {{one place}}. And decide beforehand what happens if they {{don’t answer}}.
  decoys:
  - each file
  - call twice
- key: join-recall-2
  concept: joining-systems
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: The other system is down. What happens to your side?
  reference_answer: Whoever waits depends on the other one being there.
  difficulty: 2
  groups:
    It gets stuck:
    - You ask at once, and wait
    It goes on:
    - You leave a message
    - You send a file at night
  replies:
  - piece: You leave a message
    note: It lies in the queue until the other side’s back.
- key: join-recall-3
  concept: joining-systems
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: Your page needs three outside systems for each order. Each is down for 2 hours a month, never at the same
    time. For how many hours is your page stuck?
  reference_answer: 2 + 2 + 2. They add up.
  difficulty: 2
  answer: 6
  tolerance: 0
  unit: hours
- key: join-apply-1
  concept: joining-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The lab suggests: “Just read straight from our database, then you won’t need any interface.” What speaks
    against it?'
  reference_answer: Their tables are their kitchen. Ask for something at the counter that they promise to keep.
  difficulty: 3
  options:
  - text: If they rename a column, your system breaks
    correct: true
  - text: Reading from a database is too slow for a clinic
    note: It’s quick. That’s what makes it so tempting.
  - text: Two programs can’t read one database at once
    note: They can, and it even works well at first.
- key: join-apply-2
  concept: joining-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The network drops out just as you’ve sent a request to the lab. Did it arrive? You don’t know. What makes
    sending it again safe?
  reference_answer: 'Same number, same sample: the lab takes it once.'
  difficulty: 3
  options:
  - text: A number on it, so the lab spots the double
    correct: true
  - text: A short pause before you send the second one
    note: Then there are two tests, one minute apart.
  - text: A note to the lab that the line is bad
    note: They’d believe you. And still draw blood twice.
- key: join-distinguish-1
  concept: joining-systems
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Whose problem is it, and where do you solve it?
  reference_answer: How it’s *written* is settled at the border. What the clinic *wants* isn’t.
  difficulty: 3
  groups:
    In the translator:
    - They write dates as 03/04/27
    - They call patients “subjects”
    In your own rules:
    - May we treat someone who isn’t insured?
  replies:
  - piece: They write dates as 03/04/27
    note: Is it March or April? Settle it once, at the border.
- key: join-transfer-1
  concept: joining-systems
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'You’re organizing a party with a caterer, a band and a hall. Your friend says: “I’ll give the band the
    caterer’s number, and the hall the band’s.” What gets harder?'
  reference_answer: If they all go through you, you change one thing. If everyone has arranged things with everyone,
    you have to track it all down.
  difficulty: 3
  options:
  - text: Changing one of them later on
    correct: true
  - text: Finding one of them in the phone book
    note: Everybody has the numbers.
  - text: Eating while the band’s playing
    note: That’s been tried. It works.
- key: join-connect-1
  concept: joining-systems
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line makes the clinic stop whenever the insurer does. Fix it.
  reference_answer: The booking and the question no longer hang on each other.
  difficulty: 3
  lines:
  - Patient books a visit
  - Wait until the insurer answers
  - Confirm the visit
  wrong: 1
  fix: Ask the insurer, confirm meanwhile
  decoys:
  - Skip the insurer for good
  - Ask the insurer three times
  replies:
  - piece: Skip the insurer for good
    note: Then you’ll find out at the visit.
  - piece: Ask the insurer three times
    note: Three times no answer takes even longer.
---

## Down on a Saturday {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: joining-systems -->
<!-- short -->

The clinic isn’t alone. It talks to an insurer, a lab, a pharmacy. None of them belongs to you, and none asks you before it changes something.

<!-- figure: 1 -->

### Three links
<!-- figure: 2 -->

### The silent decision
<!-- figure: 3 -->

<!-- task: which-link -->

<!-- task: strange-words -->

## No answer {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: joining-systems -->
<!-- short -->

<!-- task: insurer-is-down -->

### Always go on?
<!-- figure: 4 -->

### Tell a friend
**How fresh** does it have to be? That picks the link. **One translator** at the border. And for each link one sentence: “If there’s no answer, we…”

Next puzzle: the clinic’s old program is from 2009. It does 40 things, and you know 31 of them. **Dr. Osei would like to switch over on a weekend.**

## Four ways to connect systems {#full-1}
<!-- locator: Full text -->

A well-known book on the subject tells four ways apart:

1. **File transfer:** one writes a file, the other reads it. Simple, robust, old news.
2. **Shared database:** both work with the same tables. Always up to date, and from now on neither can change anything without the other.
3. **Remote call:** one asks the other and waits. Fresh, but both have to be up.
4. **Messaging:** one leaves a message, the other picks it up. They don’t have to be there at the same time. In return, you have to deal with messages that arrive late or twice.

None of them is always right. In one system you’ll often find three of them side by side.

## The translator has a name {#full-2}
<!-- locator: Full text -->

In books, the translator at the border is called an *anti-corruption layer*: it keeps your own model from being spoiled by somebody else’s. It costs something, too: one more piece that has to be looked after and that can fail.

It pays off when the other side’s words are odd, when it changes often, or when you plan to replace it one day. For a small, stable service with clear names, you can do without.

The translator is also a good place to write down everything that comes in from outside. If there’s ever an argument over who sent what, you can look it up.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Integration styles](https://www.enterpriseintegrationpatterns.com/IntegrationStylesIntro.html) the four ways, from the book “Enterprise Integration Patterns”.
- [Anti-corruption layer](https://learn.microsoft.com/azure/architecture/patterns/anti-corruption-layer) when a translator pays off, and when it doesn’t.
