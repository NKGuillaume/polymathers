---
slug: what-data-give-away
title: What your data give away
objectives:
- Explain how a system can know what nobody told it
- Show why taking out names does not make data anonymous
concepts:
- inferred-profiles
- re-identification
exercises:
- key: inferred-profiles-recall-1
  concept: inferred-profiles
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is an inferred piece of data?
  options:
  - text: '"Probably has a new baby"'
    correct: true
  - text: '"Date of birth, typed into a form"'
    note: That was given by the person.
  - text: '"Opened the app at 6.42 in the morning"'
    note: That was observed, not guessed.
  reference_answer: Nobody said it. The system worked it out from other data.
  difficulty: 1
- key: inferred-profiles-recall-2
  concept: inferred-profiles
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can a system guess about people who share very little?
  options:
  - text: Others like them have shared a lot
    correct: true
  - text: It can read whatever is on their phones
    note: No break-in is needed. Patterns from other people are enough.
  - text: Its guesses are always right anyway
    note: Guesses can be wrong, and those people rarely find out.
  reference_answer: The pattern is learned from the many, and applied to the few.
  difficulty: 1
- key: inferred-profiles-apply-1
  concept: inferred-profiles
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a city, 5% of all people have a cargo bike. Of those who buy a certain rain cover, 40% have one. By
    what factor does the purchase raise the chance?
  answer: 8
  tolerance: 0
  unit: times
  reference_answer: $40 / 5 = 8$. This is the lift. All the same, 60% of the buyers have no cargo bike.
  difficulty: 2
- key: re-identification-recall-1
  concept: re-identification
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is it not enough to delete the names?
  options:
  - text: Other details together can fit one person
    correct: true
  - text: Deleted names can always be restored by force
    note: The names may be gone for good. The other columns are the trouble.
  - text: Names are the only thing that is protected by law
    note: Other data about a person are protected as well.
  reference_answer: Birthday, sex and district may be as good as a name.
  difficulty: 1
- key: re-identification-recall-2
  concept: re-identification
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a linkage attack?
  options:
  - text: Joining two lists by the details they share
    correct: true
  - text: Sending a false link by email to steal a password
    note: That is phishing.
  - text: Guessing a password by trying all combinations
    note: That is a brute-force attack.
  reference_answer: One list has the secret, the other has the name, and both have the birthday.
  difficulty: 1
- key: re-identification-apply-1
  concept: re-identification
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Five colleagues earn 2,600 on average. One leaves, and the average of the other four is 2,500. What did
    the one who left earn?
  answer: 3000
  tolerance: 0
  reference_answer: $5 \times 2{,}600 - 4 \times 2{,}500 = 13{,}000 - 10{,}000 = 3{,}000$. Two harmless averages
    gave away one salary.
  difficulty: 2
- key: re-identification-connect-1
  concept: re-identification
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A sports app publishes routes without names. One route starts at the same house every morning, and another
    list gives the owners of houses. What could a stranger do next?
  options:
  - text: Name the runner, and infer their habits
    correct: true
  - text: Nothing, since the app published no names
    note: The house works as a name once the lists are joined.
  - text: See the route, but never learn whose it is
    note: The second list says who owns the house.
  reference_answer: 'First a join finds the person. Then the profile grows: when they are away, how fit they are,
    where they go.'
  difficulty: 3
- key: inferred-profiles-do-1
  concept: inferred-profiles
  kind: check
  dimension: application
  format: sort
  prompt: How did the fact get into the profile?
  groups:
    Given:
    - You typed in your shoe size
    Observed:
    - The shop recorded that you paid at 18.05
    Inferred:
    - The shop marked you as "likely to move house soon"
  reference_answer: The third kind is the hardest to see, and to correct.
  difficulty: 2
- key: inferred-profiles-do-2
  concept: inferred-profiles
  kind: check
  dimension: application
  format: blanks
  prompt: In a town, 5% of all customers keep bees. Of 200 people who buy a certain jar, 60 keep bees.
  text: The share among the buyers is {{30%}}. That is {{6}} times the usual share. If the shop marks all the buyers
    as beekeepers, it is wrong about {{140}} people.
  decoys:
  - 60%
  - '12'
  - '60'
  reference_answer: $60/200 = 30\%$, and $30/5 = 6$. A strong clue can still be wrong for most.
  difficulty: 2
- key: inferred-profiles-solve-3
  concept: inferred-profiles
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A shop explains its profiles. Find the claim that goes too far, and fix it.
  lines:
  - We record what each customer buys.
  - We compare it with what others buy.
  - Buying garden soil proves that a customer has a garden.
  - Customers can ask to see the guesses about them.
  wrong: 2
  fix: Buying garden soil makes it more likely that a customer has a garden.
  decoys:
  - Buying garden soil shows that every customer has a garden.
  - Buying garden soil means that a customer cannot live in a flat.
  reference_answer: An inference is a matter of chance. The soil may be for a balcony, or for a friend.
  difficulty: 2
- key: re-identification-do-1
  concept: re-identification
  kind: check
  dimension: application
  format: blanks
  prompt: A town has 64,000 people. Each clue leaves only a part of them.
  text: Half have the right sex, which leaves {{32,000}}. One in 80 of these has the right year of birth, which
    leaves {{400}}. One in 40 of these lives in the right district, which leaves {{10}}.
  decoys:
  - '64'
  - '800'
  - 1,600
  reference_answer: Three harmless clues have cut 64,000 people down to 10. The exact birthday would probably leave
    one.
  difficulty: 2
- key: re-identification-do-2
  concept: re-identification
  kind: check
  dimension: application
  format: order
  prompt: Put a linkage attack in order.
  items:
  - A clinic publishes its data without names
  - Someone downloads it, and finds a second list that has names
  - They match the two lists by birthday and district
  - One row in each list fits only the other
  - Now the name stands next to the illness
  reference_answer: The clinic never published a name. The combination did the damage.
  difficulty: 2
- key: re-identification-solve-3
  concept: re-identification
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A table about patients, without names. What is each column?
  groups:
    Helps to find the person:
    - Date of birth
    - Postcode
    - Occupation
    Is the private fact itself:
    - Diagnosis
    - Result of the blood test
  reference_answer: The first kind often stands in other lists too, and links them. The second kind is what the
    attacker learns.
  difficulty: 2
- key: inferred-profiles-distinguish-1
  concept: inferred-profiles
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 1% of all customers keep snakes, but 20% of heat lamp buyers do. 50% of all customers have a dog, and 70% of leash buyers do. A shop marks each buyer. Which mark is more often right?
  options:
  - text: '"Has a dog", for a leash'
    correct: true
  - text: '"Keeps snakes", for a lamp'
    note: Its lift is much larger, but only 20 marks in 100 are right.
  - text: Both are right equally often
    note: The shares among buyers are 20% and 70%.
  reference_answer: 'The lamp raises the chance far more (lift 20 against 1.4), but the dog mark is still right more often: 70% against 20%.'
  difficulty: 3
- key: inferred-profiles-transfer-1
  concept: inferred-profiles
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A library has 2,000 members, and 100 of them rent a garden plot. Of 50 who borrowed a seed book, 20 rent one. `lift` should say how many times as likely a plot is for a borrower as for any member. Fix the line.
  code: true
  lines:
  - members, plots = 2000, 100
  - borrowers, both = 50, 20
  - lift = both / plots
  wrong: 2
  fix: lift = (both / borrowers) / (plots / members)
  decoys:
  - lift = both / borrowers
  - lift = (both / borrowers) - (plots / members)
  replies:
  - piece: lift = both / borrowers
    note: That is the share of borrowers with a plot, not how many times the usual share.
  - piece: lift = (both / borrowers) - (plots / members)
    note: Lift is a ratio of the two shares, not their difference.
  reference_answer: The share among borrowers is 0.4 and the share among all members is 0.05, so the lift is 8.
  difficulty: 3
- key: re-identification-distinguish-1
  concept: re-identification
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does each one find out who a record is about, or guess something new about a known person?
  groups:
    Puts a name to data:
    - A nameless medical row meets a name list
    - A nameless run route ends at your door
    Guesses a new fact:
    - Your account is marked likely pregnant
    - Your likes suggest your politics
  replies:
  - piece: A nameless medical row meets a name list
    note: Shared details tie the row to one person.
  - piece: A nameless run route ends at your door
    note: The owner of the house names the runner.
  - piece: Your account is marked likely pregnant
    note: The shop knew who you were. It added a guess.
  - piece: Your likes suggest your politics
    note: The person is known. The trait is worked out.
  reference_answer: Re-identification puts a name on data. Inference adds a fact to a profile.
  difficulty: 3
- key: re-identification-transfer-1
  concept: re-identification
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A library shows only totals. 7 members aged 30 to 39 borrowed a certain book. Among those aged 30 to 39 who joined before this month, 6 did. Ray is the only one that age who joined this month. What can you learn?
  options:
  - text: That Ray borrowed the book
    correct: true
  - text: Nothing, as only totals are shown
    note: The two totals differ by one person, and you know who.
  - text: That Ray did not borrow it
    note: If Ray had not, the two totals would be the same.
  reference_answer: 7 minus 6 leaves one borrower among those who joined this month, and that is Ray alone.
  difficulty: 3
---

## Things you never said {#inferred-profiles}
<!-- locator: Idea 1 -->
<!-- concept: inferred-profiles -->
<!-- level: beginner -->

A new neighbour buys a ladder, white paint and dust sheets. You think: "They are decorating." They never told you.

Shops and apps make guesses like this all day, about millions of people. They need no secret. A few ordinary things are enough: what you buy, when you are awake, where your phone spends the night.

The guess goes into your **profile**, next to the facts. Often it is right. Sometimes it is not: perhaps the paint was for a friend. But you cannot correct a guess that you know nothing about.

<!-- level: intermediate -->

A **profile** holds three kinds of data:

- **Given**: you typed it in.
- **Observed**: it was recorded, such as the time of a purchase.
- **Inferred**: it was worked out from the rest.

Inference uses correlation. In a town, 4% of all customers own a horse. Of those who buy hoof oil, 60% do. So hoof oil makes a horse $60 / 4 = 15$ times as likely. This factor is called the **lift**.

Notice the other 40%. For them the profile is wrong.

In a study with 58,000 volunteers, researchers predicted political views, religion and other private matters from Facebook "Likes" alone.

<!-- level: advanced -->

Such headline figures need care. In that study, "85%" for party preference means: given one Democrat and one Republican, the model ranks the pair correctly in 85% of cases. It is not the share of single people labelled correctly.

Privacy is often pictured as a choice for each person: I decide what I share. Inference breaks that picture. If many people like you have shared, the model can guess about you, though you kept silent. So the harm and the remedy are partly collective.

How well profiles change behaviour, for example in political advertising, is disputed. Being able to predict a trait is not the same as being able to steer a person.


## No name, still you {#re-identification}
<!-- locator: Idea 2 -->
<!-- concept: re-identification -->
<!-- level: beginner -->

A school prints a list of marks without names. It shows only the class, the instrument and the shoe size.

"Class 7b, plays the harp, size 41." Everybody knows who that is.

Each detail alone fits many. Together they fit one.

It is like the game of asking questions: Is it a woman? Does she wear glasses? With every answer, half the faces go down. After a few questions, only one is left standing.

<!-- level: intermediate -->

Data without names is **pseudonymous** or, if nobody can be found in it any more, **anonymous**. The second is hard to reach.

Take a town of 40,000 people.

- One sex: about 20,000 are left.
- One year of birth out of 80: about 250.
- One district out of 25: about 10.
- The exact birthday: most likely just one.

Details such as these are **quasi-identifiers**. If another list has them *with* a name, the two can be joined. This is a **linkage attack**.

A study of 2019 estimated that 15 such details would be enough to pick out 99.98% of Americans correctly.

<!-- level: advanced -->

That figure comes from a statistical model, and how large the risk is in practice depends on what an attacker already knows.

A classic defence is **k-anonymity**: make details coarser until each combination fits at least $k$ people. It has gaps. If all $k$ people in a group have the same illness, you learn the illness without finding the person.

Totals leak too. Ten people earn 3,000 on average. One leaves, and the other nine average 2,900. Then the tenth earned $30{,}000 - 26{,}100 = 3{,}900$. **Differential privacy** answers this by adding a measured amount of noise. It gives a real guarantee, and costs some accuracy. There is no free lunch: useful data always carry some risk.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hello World, its theme of data.
- [Private traits and attributes are predictable from digital records of human behavior](https://pmc.ncbi.nlm.nih.gov/articles/PMC3625324/), Kosinski and colleagues, PNAS (2013).
- [Estimating the success of re-identifications in incomplete datasets](https://www.nature.com/articles/s41467-019-10933-3), Rocher and colleagues, Nature Communications (2019).
