---
slug: security-and-compliance
title: Security and compliance
objectives:
- Decide for each piece of data whether you need it, who may see it and how long it stays
- Tell “it’s safe” apart from “we can show that we follow the rule”
concepts:
- data-obligations
exercises:
- key: keep-or-leave-out
  concept: data-obligations
  kind: check
  dimension: application
  format: sort
  groups:
    In the text:
    - The day and the time
    - A number to call back
    Leave it out:
    - Which doctor, and for what
    - The date of birth
    - The name of the clinic’s specialty
  replies:
  - piece: Which doctor, and for what
    note: The patient knows that already. Everybody else shouldn’t.
  - piece: A number to call back
    note: Without one, nobody can cancel. It gives away very little.
  prompt: 'A reminder by text: “You have a visit on Tuesday at 9.” Which facts does the text need?'
  reference_answer: 'Whoever holds the phone reads it: a boss, an ex, a child. Send what gets the patient there,
    and no more.'
  difficulty: 2
- key: keep-or-leave-out-2
  concept: data-obligations
  kind: check
  dimension: application
  format: sort
  groups:
    On the label:
    - The address
    - A number for the parcel
    Leave it out:
    - What’s inside
    - What it’s worth
    - That nobody’s home on Fridays
  replies:
  - piece: What it’s worth
    note: The insurance needs to know. The label doesn’t.
  prompt: A parcel shop puts a label on each parcel. Which facts does the label need?
  reference_answer: The label is read by everyone it passes. The list with the contents stays in the shop.
  difficulty: 2
  case_of: keep-or-leave-out
- key: rule-and-proof
  concept: data-obligations
  kind: check
  dimension: application
  format: link
  items:
  - Only staff may open a file
  - Old records are deleted after 10 years
  - Patients can get a copy
  - A list of who opened which file
  - A yearly list of what was deleted
  - Three test requests, all answered
  links:
  - - Only staff may open a file
    - A list of who opened which file
  - - Old records are deleted after 10 years
    - A yearly list of what was deleted
  - - Patients can get a copy
    - Three test requests, all answered
  replies:
  - piece: Patients can get a copy
    to: A yearly list of what was deleted
    note: Deleting isn’t handing out. Which line shows that somebody asked, and got one?
  prompt: Each rule needs something you could show an inspector. Draw a line from each rule to its proof.
  reference_answer: A rule without proof is a wish. The proof comes from the system itself, not from someone’s memory.
  difficulty: 2
- key: rule-and-proof-2
  concept: data-obligations
  kind: check
  dimension: application
  format: link
  items:
  - The fridge stays below 41 °F
  - Cooks wash their hands
  - Nuts are marked on the menu
  - A temperature log, every hour
  - A signed training sheet per cook
  - Last week’s menus, kept in a folder
  links:
  - - The fridge stays below 41 °F
    - A temperature log, every hour
  - - Cooks wash their hands
    - A signed training sheet per cook
  - - Nuts are marked on the menu
    - Last week’s menus, kept in a folder
  replies:
  - piece: Cooks wash their hands
    to: A temperature log, every hour
    note: That one watches the fridge, not the cooks.
  prompt: A school kitchen has to follow rules as well. Draw a line from each rule to its proof.
  reference_answer: One of the three proofs is weaker than the others. A signed sheet shows that they were told,
    not that they do it.
  difficulty: 2
  case_of: rule-and-proof
- key: whose-duty
  concept: data-obligations
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - disks      encrypted
  - data room  guarded, certified
  - login      front desk, 1 password
  - backups    nightly, encrypted
  solved:
  - The provider looks after what it runs. You look after what you put in, and whom you let in.
  - A certificate covers what its owner controls. Who sets the passwords?
  - 'Smaller case: a bank’s vault is safe. You leave your key on the counter.'
  parts:
  - kind: line
    ask: Tap the line that the certificate of the provider can’t fix.
    right: 3
    miss: Who chose that?
    isLog: true
    reply: One password for everybody is your choice, in any cloud.
  - kind: choice
    ask: What’s wrong with the supplier’s “so”?
    right:
    - The certificate covers the building, not our use of it
    wrong:
    - t: Nothing, a certified cloud covers it all
      note: Then line 3 would be fine as well.
    - t: A certified cloud can’t be used for health data
      note: It can, with the right contract and the right setup.
    reply: They lock the data center. You decide who gets a key.
  - kind: choice
    ask: What do you ask for, besides a better line 3?
    right:
    - A signed contract about patient data
    wrong:
    - t: A second certificate from another firm
      note: It would cover the same building.
    - t: A promise from the seller over the phone
      note: You couldn’t show it to anyone.
    reply: Who may do what with the data, and who tells whom if something leaks. In writing.
  prompt: 'The supplier writes: “We run in a certified cloud. So your patient data is fully compliant.” Look at
    the setup.'
  reference_answer: Renting moves work to somebody else. The duty towards the patients stays at the clinic.
  difficulty: 3
- key: whose-duty-2
  concept: data-obligations
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - servers    patched every week
  - traffic    encrypted
  - alarms     answered day and night
  - logins     2 trainers, 1 has left
  solved:
  - The provider looks after what it runs. You look after what you put in, and whom you let in.
  - A certificate covers what its owner controls. Who sets the passwords?
  - 'Smaller case: a bank’s vault is safe. You leave your key on the counter.'
  parts:
  - kind: line
    ask: Tap the line that the provider can’t fix.
    right: 4
    miss: Who decides how long someone keeps a login?
    isLog: true
    reply: A trainer who left in spring can still read everything.
  - kind: choice
    ask: What’s the quickest repair?
    right:
    - Close the login, and do so at each goodbye
    wrong:
    - t: Move all of the data to another provider
      note: The login would move along with it.
    - t: Ask the trainer not to look at the data
      note: You’d never know.
    reply: One step today, one rule from now on.
  - kind: choice
    ask: How would the gym show that the rule is kept?
    right:
    - Compare logins with the staff list each month
    wrong:
    - t: Write the rule in large letters on the wall
      note: That shows that there’s a rule.
    - t: Wait and see whether anyone complains
      note: The one who reads along won’t.
    reply: Two lists, five minutes, one signature.
  prompt: A gym keeps its members’ data with a large provider. “They’ve never been hacked. So we’re safe.” Look
    at the setup.
  reference_answer: “Never hacked” says something about the provider’s door. This one was opened from the inside.
  difficulty: 3
  case_of: whose-duty
- key: data-recall-1
  concept: data-obligations
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Four questions for each piece of data. Finish them.
  reference_answer: What you don’t collect can’t leak.
  difficulty: 1
  text: Do we {{need}} it? Who may {{see}} it? How {{long}} does it stay? And how could we {{prove}} that?
  decoys:
  - want
  - hide
  - much
- key: data-recall-2
  concept: data-obligations
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Is it about *security*, or about *showing that you follow a rule*?
  reference_answer: You need both. Each can be there without the other.
  difficulty: 2
  groups:
    Security:
    - A stolen laptop is useless without the code
    - Nobody from outside reaches the database
    Showing it:
    - The signed contract with the cloud provider
    - A log that says who read what
  replies:
  - piece: A log that says who read what
    note: It doesn’t stop anybody. It lets you find out, and prove it.
- key: data-recall-3
  concept: data-obligations
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: The form for new patients has 14 fields. Bring your check into order.
  reference_answer: Crossing out comes early. Everything you don’t keep saves you the other steps.
  difficulty: 2
  items:
  - Ask what each field is for
  - Cross out those without an answer
  - Decide who may see the rest
  - Set how long each one stays
  - Test that the deletion works
- key: data-apply-1
  concept: data-obligations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Dr. Osei: “Let’s ask for the employer too. It might be useful some day.” What do you say?'
  reference_answer: “Some day” isn’t a purpose. Many privacy laws ask you to name one.
  difficulty: 2
  options:
  - text: “For what? If we don’t know, let’s leave it out”
    correct: true
  - text: “Good idea, one more field costs us nothing”
    note: It costs once it leaks, and somebody has to guard it until then.
  - text: “Only if we encrypt that field especially well”
    note: Well guarded, and still no reason to have it.
- key: data-apply-2
  concept: data-obligations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A patient writes: “Delete everything about me!” The law here says that treatment records stay for ten
    years. What does the clinic do?'
  reference_answer: Two rules, and each has its part. Sort the data first. Then ask a lawyer about the edge.
  difficulty: 3
  options:
  - text: Delete what it may, keep the rest, say why
    correct: true
  - text: Delete everything, since it’s her own data
    note: Then the clinic breaks the other rule.
  - text: Delete nothing, and not answer the letter
    note: 'Newsletter, old reminders: those can go today.'
- key: data-distinguish-1
  concept: data-obligations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A hair salon. Does the measure keep *strangers* out, or limit its *own people*?
  reference_answer: Most plans think of the first kind. Many leaks come from the second.
  difficulty: 3
  groups:
    Strangers:
    - The booking page checks for odd input
    - The router has its own password
    Own people:
    - Trainees don’t see phone numbers
    - Each login shows who changed what
  replies:
  - piece: Trainees don’t see phone numbers
    note: They work there. They just don’t need them.
- key: data-transfer-1
  concept: data-obligations
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A landlord asks for your salary slip, a photo and a list of your friends before you may look at a flat.
    Which question from this lesson fits best?
  reference_answer: For a look at the flat, a name and a phone number will do.
  difficulty: 3
  options:
  - text: “What do you need each of them for, at this point?”
    correct: true
  - text: “Which program do you store my papers in?”
    note: A safe place for things he shouldn’t have.
  - text: “Are you a member of a landlords’ club?”
    note: A certificate. It doesn’t say why he needs your friends.
- key: data-connect-1
  concept: data-obligations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan promises something it can’t. Fix it.
  reference_answer: The certificate ends where your settings begin.
  difficulty: 3
  lines:
  - We store names, times and phones
  - The cloud is certified, so we’re done
  - Logins are checked each month
  wrong: 1
  fix: The cloud is certified, the setup is ours
  decoys:
  - The cloud is certified, so delete line 3
  - The cloud is secret, so we’re done
  replies:
  - piece: The cloud is certified, so delete line 3
    note: Line 3 is the part that no one else does for you.
  - piece: The cloud is secret, so we’re done
    note: Not telling anyone isn’t a lock.
---

## The phone on the desk {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: data-obligations -->
<!-- short -->

The new system will send reminders. On the first test, a colleague of a patient reads along, without meaning to.

<!-- figure: 1 -->

### Shorten it
<!-- figure: 2 -->

### Same break-in, two clinics
<!-- figure: 3 -->

<!-- task: keep-or-leave-out -->

<!-- task: whose-duty -->

## Too long, too short {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: data-obligations -->
<!-- short -->

### “Delete it all!”
<!-- figure: 4 -->

<!-- task: rule-and-proof -->

### Tell a friend
Before you ask how to *protect* data, ask whether you **need** it. And before you say “we follow the rules”, ask: what would I **show** someone who doesn’t believe me?

Next puzzle: a friend says, “Nobody builds one big program any more. Split it into **twelve small ones**.”

## Safe and compliant aren’t the same {#full-1}
<!-- locator: Full text -->

Picture a clinic where everything’s encrypted, but nobody can say who opened which file. Nothing has happened. It’s still in trouble when an inspector asks.

Now picture one with a folder full of signed papers, and a front desk password on a yellow note. All the papers are in order. It’s about to have a very bad day.

- **Security** asks: can someone get at it?
- **Compliance** asks: can you show that you keep the rules that apply to you?

Good designs let one piece of work serve both. A login for each person keeps strangers out, *and* it gives you the log.

## What renting a cloud changes {#full-2}
<!-- locator: Full text -->

Large cloud providers describe a split. They answer for the security **of** the cloud: buildings, machines, the software underneath. You answer for security **in** the cloud: your data, your settings, your logins.

There’s a contract side, too. Under the US health privacy law HIPAA, a cloud provider that stores patient data for a clinic has to sign an agreement about it. That’s so even if everything’s encrypted and the provider doesn’t hold the key. Other countries have rules of their own.

This lesson teaches the questions. It isn’t legal advice, and the answers depend on where the clinic is.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html) guidance from the US health department.
- [GDPR, Article 5](https://www.legislation.gov.uk/eur/2016/679/article/5/adopted/data.html) on collecting only what you need, and not keeping it for longer.
- [Shared security responsibility](https://docs.aws.amazon.com/whitepapers/latest/navigating-gdpr-compliance/shared-security-responsibility-model.html) how one large provider draws the line.
