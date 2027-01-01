---
slug: predict-the-missing-stars
title: Predict the missing stars
objectives:
- Predict a rating that nobody gave
- Catch a wrong prediction when nobody knows the right one
- Say who the model works for, and what would prove you wrong
concepts:
- predict-and-prove
exercises:
- key: who-signs-off
  concept: predict-and-prove
  kind: check
  dimension: application
  format: steps
  prompt: A trial cuts the average miss from 0.8 to 0.6 stars. For new viewers it rises from 0.9 to 1.4. The release lead owns the launch decision. Only anonymous totals may go to an AI helper.
  solved:
  - Compare each group with its own starting point.
  - Delegate a calculation you can check.
  - Keep the release decision with its owner.
  parts:
  - kind: choice
    ask: Which result should you flag before launch?
    right:
    - New viewers lose half a star in accuracy
    wrong:
    - t: Everyone gains 0.2 stars in accuracy
      note: The overall average fell. Check the new viewers separately.
    - t: New viewers lose 1.4 stars in accuracy
      note: That is the final miss. Subtract their earlier miss.
    reply: The miss rose by 1.4 − 0.9 = 0.5 stars for new viewers.
  - kind: choice
    ask: Which handoff fits the rules?
    right:
    - AI drafts the totals table. You check it and the release lead signs off.
    wrong:
    - t: AI reviews named viewing histories. The lead signs off.
      note: Only anonymous totals may leave the team.
    - t: AI approves launch if the overall miss falls.
      note: The lead owns that decision and needs to see the subgroup result.
    reply: Check both changes by hand. Show the lead the new viewer result beside the overall result.
  reference_answer: The overall miss fell by 0.2 but the new viewer miss rose by 0.5. A draft table is easy to check. The release lead decides whether to ship.
  difficulty: 3
- key: who-signs-off-2
  case_of: who-signs-off
  concept: predict-and-prove
  kind: check
  dimension: application
  format: steps
  prompt: The average miss stays at 0.7 stars. For fans of older films it falls from 1.2 to 0.8. An assistant can summarize group totals. Only the release lead may approve the change.
  solved:
  - Subtract the new miss from the old one.
  - Check which decision needs a person.
  parts:
  - kind: number
    ask: How many stars did the miss fall for fans of older films?
    right: 0.4
    reply: For this group the miss fell by 1.2 − 0.8 = 0.4 stars.
    slips:
    - t: 0
      note: The overall miss stayed flat. Read the figures for older films.
  - kind: choice
    ask: What should go to the release lead?
    right:
    - Both results, checked against the totals, for a decision
    wrong:
    - t: Only the improvement, with automatic approval
      note: The overall result matters too. The assistant cannot sign off.
    - t: Only the overall score, with no mention of older films
      note: A flat average can hide a real change for one group.
    reply: Show the unchanged overall miss alongside the smaller miss for older films. The lead decides.
  reference_answer: The group improved by 0.4 stars while the overall miss stayed flat. Check both figures before asking the lead to decide.
  difficulty: 3
- key: back-to-the-first-difference
  concept: first-wrong-step
  kind: check
  dimension: application
  solved:
  - Compare step by step.
  - Fix the first step that disagrees.
  - Run everything after it again.
  parts:
  - kind: number
    ask: Which step holds the fault?
    right: 2
    reply: Step 2 is the first that disagrees.
    slips:
    - t: 5
      note: That’s where you see it last. Where does it start?
  - kind: number
    ask: Once it’s fixed, how many steps after it have to run again?
    right: 3
    reply: Everything after the fault worked with a wrong number.
    slips:
    - t: 0
      note: They worked with a wrong number, so what they made is wrong too.
  format: steps
  prompt: By hand, the 5 steps of a program give 4, 7, 14, 10, 5. The program gives 4, 11, 22, 18, 9.
  reference_answer: The fault is in step 2, and the 3 after it run again.
  difficulty: 2
- key: back-to-the-first-difference-2
  concept: first-wrong-step
  kind: check
  dimension: application
  solved:
  - Compare step by step.
  - Fix the first step that disagrees.
  - Run everything after it again.
  parts:
  - kind: number
    ask: Which step holds the fault?
    right: 3
    reply: Step 3 is the first that disagrees.
    slips:
    - t: 5
      note: That’s where you see it last. Where does it start?
  - kind: number
    ask: Once it’s fixed, how many steps after it have to run again?
    right: 2
    reply: Everything after the fault worked with a wrong number.
    slips:
    - t: 0
      note: They worked with a wrong number, so what they made is wrong too.
  format: steps
  prompt: By hand, the 5 steps of a program give 2, 8, 5, 10, 12. The program gives 2, 8, 11, 22, 24.
  reference_answer: The fault is in step 3, and the 2 after it run again.
  difficulty: 2
  case_of: back-to-the-first-difference
- key: back-to-the-first-difference-3
  concept: first-wrong-step
  kind: check
  dimension: application
  solved:
  - Compare step by step.
  - Fix the first step that disagrees.
  - Run everything after it again.
  parts:
  - kind: number
    ask: Which step holds the fault?
    right: 1
    reply: Step 1 is the first that disagrees.
    slips:
    - t: 4
      note: That’s where you see it last. Where does it start?
  - kind: number
    ask: Once it’s fixed, how many steps after it have to run again?
    right: 3
    reply: Everything after the fault worked with a wrong number.
    slips:
    - t: 0
      note: They worked with a wrong number, so what they made is wrong too.
  format: steps
  prompt: By hand, the 4 steps of a program give 6, 3, 9, 18. The program gives 5, 2, 6, 12.
  reference_answer: The fault is in step 1, and the 3 after it run again.
  difficulty: 2
  case_of: back-to-the-first-difference
- key: back-to-hiding-some
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - 'Work out how many get hidden: 50 / 5.'
  - The rest is what the model may see.
  parts:
  - kind: number
    ask: How many ratings may the model see?
    right: 40
    reply: 10 are hidden, and 40 are left.
    slips:
    - t: 10
      note: That’s how many you hide.
  - kind: choice
    ask: Which ratings go into the averages that you take away first?
    right:
    - Only the 40 it may see
    wrong:
    - t: All 50
      note: Then the hidden ones have already helped.
    - t: Only the hidden ones
      note: Those have to stay out until the test.
    reply: The averages are part of the model. With hidden ratings in them, some of the answer leaks in.
  format: steps
  prompt: There are 50 ratings. You hide one in five to test the model later.
  reference_answer: The model and its averages see 40 ratings.
  difficulty: 2
- key: back-to-hiding-some-2
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - 'Work out how many get hidden: 30 / 3.'
  - The rest is what the model may see.
  parts:
  - kind: number
    ask: How many ratings may the model see?
    right: 20
    reply: 10 are hidden, and 20 are left.
    slips:
    - t: 10
      note: That’s how many you hide.
  - kind: choice
    ask: Which ratings go into the averages that you take away first?
    right:
    - Only the 20 it may see
    wrong:
    - t: All 30
      note: Then the hidden ones have already helped.
    - t: Only the hidden ones
      note: Those have to stay out until the test.
    reply: The averages are part of the model. With hidden ratings in them, some of the answer leaks in.
  format: steps
  prompt: There are 30 ratings. You hide one in three to test the model later.
  reference_answer: The model and its averages see 20 ratings.
  difficulty: 2
  case_of: back-to-hiding-some
- key: back-to-hiding-some-3
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - 'Work out how many get hidden: 60 / 4.'
  - The rest is what the model may see.
  parts:
  - kind: number
    ask: How many ratings may the model see?
    right: 45
    reply: 15 are hidden, and 45 are left.
    slips:
    - t: 15
      note: That’s how many you hide.
  - kind: choice
    ask: Which ratings go into the averages that you take away first?
    right:
    - Only the 45 it may see
    wrong:
    - t: All 60
      note: Then the hidden ones have already helped.
    - t: Only the hidden ones
      note: Those have to stay out until the test.
    reply: The averages are part of the model. With hidden ratings in them, some of the answer leaks in.
  format: steps
  prompt: There are 60 ratings. You hide one in four to test the model later.
  reference_answer: The model and its averages see 45 ratings.
  difficulty: 2
  case_of: back-to-hiding-some
- key: back-to-the-closest-k
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the first one dotted with itself.
  parts:
  - kind: number
    ask: What’s the dot product of the two?
    right: 6
    reply: Place by place, that adds up to 6.
  - kind: number
    ask: And the best k?
    right: 1
    reply: '[1, −1, 2] dotted with itself is 6, and 6 / 6 = 1.'
    slips:
    - t: 6
      note: Divide that by 6.
  format: steps
  prompt: k × [1, −1, 2] should come as close as it can to [3, 1, 2]. Which k is best?
  reference_answer: 6 / 6 = 1.
  difficulty: 2
- key: back-to-the-closest-k-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the first one dotted with itself.
  parts:
  - kind: number
    ask: What’s the dot product of the two?
    right: 12
    reply: Place by place, that adds up to 12.
  - kind: number
    ask: And the best k?
    right: 2
    reply: '[2, 1, 1] dotted with itself is 6, and 12 / 6 = 2.'
    slips:
    - t: 12
      note: Divide that by 6.
  format: steps
  prompt: k × [2, 1, 1] should come as close as it can to [3, 0, 6]. Which k is best?
  reference_answer: 12 / 6 = 2.
  difficulty: 2
  case_of: back-to-the-closest-k
- key: back-to-the-closest-k-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the first one dotted with itself.
  parts:
  - kind: number
    ask: What’s the dot product of the two?
    right: -12
    reply: Place by place, that adds up to −12.
  - kind: number
    ask: And the best k?
    right: -2
    reply: '[1, 1, −2] dotted with itself is 6, and −12 / 6 = −2.'
    slips:
    - t: -12
      note: Divide that by 6.
  format: steps
  prompt: k × [1, 1, −2] should come as close as it can to [−1, −1, 5]. Which k is best?
  reference_answer: −12 / 6 = −2.
  difficulty: 2
  case_of: back-to-the-closest-k
- key: one-empty-seat
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - Take each film’s own average away from the stars.
  - 'Person’s number: film numbers dotted with that, divided by film numbers dotted with themselves. Leave the gap
    out.'
  - 'Prediction: the film’s own average, plus person × film.'
  parts:
  - kind: number
    ask: How far from its average did Eli rate Robots?
    right: -2
    reply: 1 − 3 = −2.
    slips:
    - t: 2
      note: 'Right size, wrong sign: stars minus average.'
  - kind: number
    ask: What’s Eli’s number?
    right: 1
    reply: 3 / 3 = 1.
    slips:
    - t: 3
      note: That’s the dot product. Divide it by 3.
  - kind: number
    ask: How many stars for Drones?
    right: 4
    reply: 2 + 2 = 4.
    slips:
    - t: 2
      note: That’s its average, or how far from it Drones lands. You need both together.
    - t: 5
      note: You added 3. Drones has an average of its own.
  format: steps
  prompt: |-
    Eli rated three films, and hasn’t seen Drones.

    - Averages of Heist, Robots, Chase, Drones: 4, 3, 3, 2
    - The films’ numbers: 1, −1, 1, 2
    - Eli’s stars: 5, 1, 3 and a gap
  reference_answer: Eli’s number is 1, so Drones gets 4 stars.
  difficulty: 3
- key: one-empty-seat-2
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - Take each film’s own average away from the stars.
  - 'Person’s number: film numbers dotted with that, divided by film numbers dotted with themselves. Leave the gap
    out.'
  - 'Prediction: the film’s own average, plus person × film.'
  parts:
  - kind: number
    ask: How far from its average did Fay rate Robots?
    right: 2
    reply: 5 − 3 = 2.
    slips:
    - t: -2
      note: 'Right size, wrong sign: stars minus average.'
  - kind: number
    ask: What’s Fay’s number?
    right: 1
    reply: 6 / 6 = 1.
    slips:
    - t: 6
      note: That’s the dot product. Divide it by 6.
  - kind: number
    ask: How many stars for Drones?
    right: 2
    reply: 4 − 2 = 2.
    slips:
    - t: -2
      note: That’s how far from the average it is. Add the film’s average.
  format: steps
  prompt: |-
    Fay rated three films, and hasn’t seen Drones.

    - Averages of Heist, Robots, Chase, Drones: 3, 3, 4, 4
    - The films’ numbers: 2, 1, −1, −2
    - Fay’s stars: 4, 5, 2 and a gap
  reference_answer: Fay’s number is 1, so Drones gets 2 stars.
  difficulty: 3
  case_of: one-empty-seat
- key: one-empty-seat-3
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - Take each film’s own average away from the stars.
  - 'Person’s number: film numbers dotted with that, divided by film numbers dotted with themselves. Leave the gap
    out.'
  - 'Prediction: the film’s own average, plus person × film.'
  parts:
  - kind: number
    ask: How far from its average did Gus rate Robots?
    right: 1
    reply: 5 − 4 = 1.
    slips:
    - t: -1
      note: 'Right size, wrong sign: stars minus average.'
  - kind: number
    ask: What’s Gus’s number?
    right: -1
    reply: −6 / 6 = −1.
    slips:
    - t: -6
      note: That’s the dot product. Divide it by 6.
  - kind: number
    ask: How many stars for Drones?
    right: 5
    reply: 4 + 1 = 5.
    slips:
    - t: 1
      note: That’s how far from the average it is. Add the film’s average.
  format: steps
  prompt: |-
    Gus rated three films, and hasn’t seen Drones.

    - Averages of Heist, Robots, Chase, Drones: 2, 4, 3, 4
    - The films’ numbers: 1, −1, −2, −1
    - Gus’s stars: 1, 5, 5 and a gap
  reference_answer: Gus’s number is −1, so Drones gets 5 stars.
  difficulty: 3
  case_of: one-empty-seat
- key: back-to-real-stars
  concept: predict-and-prove
  kind: check
  dimension: application
  code:
  - averages = np.array([4.5, 4, 4.5, 3])
  - film = np.array([-1, -2, 1, 2])
  - number = 0.5
  - guess = averages.mean() + number * film
  - 'print(guess[3])               # 5.0'
  solved:
  - Work out the result by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how many stars should Drones get?'
    right: 4
    reply: 3 + 0.5 × 2 = 4.
    slips:
    - t: 5
      note: That’s what the program says. What’s the average of Drones alone?
    - t: 1
      note: That’s how far above its average it goes. Add the average.
    - t: 3
      note: That’s its average. Add person × film.
  - kind: line
    ask: Which line is the first wrong step?
    right: 4
    miss: Lines 1 to 3 are what the model learned. Which line puts them together?
    reply: '`averages.mean()` is 4 for every film. The four averages melted into one.'
  - kind: fix
    ask: Fix it.
    text: guess = {{averages + number * film}}
    tiles:
    - t: averages[0] + number * film
      note: Now every film starts from the average of Heist.
    - t: number * film
      note: Then the averages never come back.
    reply: Each film goes up or down from its own average.
    typed:
    - guess = number * film + averages
    - guess = averages + film * number
    - guess = film * number + averages
    slips:
    - t: guess = averages + number + film
      note: The two numbers get multiplied, and the average added.
    - t: guess = averages[3] + number * film
      note: Right for Drones, but now every film starts from its average.
    - t: guess = averages + film
      note: The person is gone. Everyone gets the same stars.
  format: steps
  prompt: “5 stars for Drones? It isn’t that good, and I’m only a bit of a fan!” Drones is the last film.
  reference_answer: Take away each film’s own average, and put the same one back.
  difficulty: 3
- key: back-to-real-stars-2
  concept: predict-and-prove
  kind: check
  dimension: application
  code:
  - film = np.array([2, -2, 2])
  - 'above = np.array([1, -1, 1])  # stars minus averages'
  - number = film @ above / len(film)
  - 'print(number)                 # 2.0'
  solved:
  - Work out the result by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: what’s this person’s number?'
    right: 0.5
    reply: The dot product is 2 + 2 + 2 = 6. Film numbers dotted with themselves give 4 + 4 + 4 = 12, and 6 / 12
      = 0.5.
    slips:
    - t: 6
      note: That’s the dot product. Divide it by film numbers dotted with themselves.
    - t: 2
      note: 'That’s 6 / 3. Counting the films isn’t enough: how large are their numbers?'
  - kind: line
    ask: Which line is the first wrong step?
    right: 3
    miss: The two lists are right. Which line makes one number from them?
    reply: It divides by how many films there are, not by how strong their numbers are.
  - kind: fix
    ask: Fix it.
    text: number = film @ above / {{(film @ film)}}
    tiles:
    - t: (above @ above)
      note: That’s about the person’s stars, not about the films.
    - t: film.sum()
      note: 'The minus sign cancels some of it: 2 − 2 + 2 = 2.'
    reply: 6 / 12 = 0.5. That’s the k that misses least.
    typed:
    - number = film @ above / np.dot(film, film)
    - number = film @ above / np.sum(film ** 2)
    - number = film @ above / (film ** 2).sum()
    - number = np.dot(film, above) / np.dot(film, film)
    - number = above @ film / (film @ film)
    - number = (film @ above) / (film @ film)
    - number = (above @ film) / (film @ film)
    - number = (film @ above) / np.dot(film, film)
    - number = np.dot(film, above) / (film @ film)
    - number = film @ above / sum(film ** 2)
    - number = film @ above / np.sum(film * film)
    - number = film @ above / (film * film).sum()
    - number = film @ above / film.dot(film)
    - number = film @ above / np.linalg.norm(film) ** 2
    slips:
    - t: number = film @ above / np.linalg.norm(film)
      note: That’s the length. You need the length squared.
    - t: number = film @ above / film @ film
      note: Python goes from left to right here. Put brackets around `film @ film`.
  format: steps
  prompt: “My stars are never more than 1 away from the average. The app thinks that I’m crazy about this kind of
    film!”
  reference_answer: The best k divides by a dotted with itself, never by how many numbers there are.
  difficulty: 3
  case_of: back-to-real-stars
- key: back-to-real-stars-3
  concept: predict-and-prove
  kind: check
  dimension: application
  code:
  - average, number, film = 3.5, -2, 1
  - 'pull = number * film          # -2'
  - guess = average + np.clip(pull, 1, 5)
  - 'print(guess)                  # 4.5'
  solved:
  - Work out the result by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how many stars should it say?'
    right: 1.5
    reply: 3.5 − 2 = 1.5, and that’s between 1 and 5.
    slips:
    - t: -2
      note: That’s how far below the average it is.
    - t: 4.5
      note: That’s what the program says. −2 should pull it down.
  - kind: line
    ask: Which line is the first wrong step?
    right: 3
    miss: 'Line 2 is right: −2 × 1 = −2. Which line turns that into a plus?'
    reply: The pull of −2 got moved up to 1. Only stars have to lie between 1 and 5.
  - kind: fix
    ask: Fix it.
    text: guess = np.clip({{average + pull}}, 1, 5)
    tiles:
    - t: pull
      note: Then −2 becomes 1 again, and the average is gone.
    - t: average - pull
      note: That turns every taste around.
    reply: 3.5 − 2 = 1.5 is already between 1 and 5, so it stays.
    typed:
    - guess = np.clip(pull + average, 1, 5)
    - guess = min(5, max(1, average + pull))
    - guess = max(1, min(5, average + pull))
    - guess = np.clip(average + number * film, 1, 5)
    - guess = min(max(average + pull, 1), 5)
    - guess = max(min(average + pull, 5), 1)
    slips:
    - t: guess = average
      note: Then everyone gets the same stars.
    - t: guess = average + pull
      note: Right here, but a strong pull can now go past 1 or 5. Keep the clip.
  format: steps
  prompt: “I can’t stand this kind of film, and the app gives it 4.5 stars for me!” `np.clip(x, 1, 5)` moves x to
    1 if it’s lower, and to 5 if it’s higher.
  reference_answer: Add everything up first. Then bring the stars to between 1 and 5.
  difficulty: 3
  case_of: back-to-real-stars
- key: change-one-thing
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - Nobody knows the right stars. But you know what the change should do.
  - Say what should come out before you look.
  parts:
  - kind: number
    ask: How many stars should it say for **Robots** now?
    right: 2
    reply: The same film with the same ratings, in another column.
    slips:
    - t: 4.5
      note: That belongs to Drones. Only the columns traded places.
  - kind: choice
    ask: It says 4.5 for Robots. Which fault does that?
    right:
    - It uses a place that somebody typed in, like column 1
    wrong:
    - t: It left the averages in
      note: Then both films would be off, wherever they stand.
    - t: The table has too many gaps
      note: It has just as many as before.
    reply: Column 1 holds another film now, and the program didn’t look.
  format: steps
  prompt: The app says 2 stars for Robots and 4.5 for Drones. As a test, you let the two films trade places in the
    table, names and ratings together, and run it all again.
  reference_answer: The order of the columns says nothing about taste, so it can’t change a prediction.
  difficulty: 3
- key: change-one-thing-2
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - Nobody knows the right stars. But you know what the change should do.
  - Say what should come out before you look.
  parts:
  - kind: number
    ask: How many stars should it say now?
    right: 3.5
    reply: 6 − 2.5 = 3.5. Every rating got turned around, so the prediction has to turn around too.
    slips:
    - t: 2.5
      note: Every rating got turned around. Shouldn’t the prediction?
  - kind: choice
    ask: It says 0.5. Which fault does that?
    right:
    - It still adds the old film averages
    wrong:
    - t: Ana’s number changed its sign
      note: 'Ana’s number or the film’s number has to. That’s right: the pull turns around.'
    - t: It left out the gaps
      note: That’s right to do, before and after.
    reply: The part above the average turned around, and the old average came back on top.
  format: steps
  prompt: 'The app says 2.5 stars for Ana and Drones. As a test, you turn every rating around: 5 stars become 1,
    4 become 2, and so on. Then you run it all again.'
  reference_answer: Turn everything around, and what comes out has to turn around too.
  difficulty: 3
  case_of: change-one-thing
- key: change-one-thing-3
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - Nobody knows the right stars. But you know what the change should do.
  - Say what should come out before you look.
  parts:
  - kind: number
    ask: What should the average of Heist be now?
    right: 3.5
    reply: 28 stars from 8 people is 3.5, as before.
    slips:
    - t: 7
      note: There are twice as many stars, and twice as many people.
  - kind: choice
    ask: It says 7. Which fault does that?
    right:
    - It divides by a typed-in 4
    wrong:
    - t: It adds the stars up wrong
      note: 28 is right. What does it divide by?
    - t: It counts the gaps as 0
      note: Then it would be too low, not too high.
    reply: The stars doubled, and the 4 stayed 4.
  format: steps
  prompt: Four people rated Heist, and together they gave 14 stars. As a test, you put every person in twice, and
    run it all again.
  reference_answer: Everyone twice is the same crowd, so all averages stay.
  difficulty: 3
  case_of: change-one-thing
- key: who-does-it-fail
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - 'Typical miss: square the misses, average them, take the root.'
  - Look at each group by itself.
  - Then choose.
  parts:
  - kind: number
    ask: Typical miss of the model for the new people?
    right: 3
    reply: Every square is 9, so their average is 9, and the root is 3.
    slips:
    - t: 0
      note: The signs cancel. Square the misses first.
    - t: 9
      note: Now take the root.
  - kind: number
    ask: And of the averages?
    right: 1
    reply: Every square is 1, and the root of 1 is 1.
    slips:
    - t: 0
      note: The signs cancel. Square the misses first.
  - kind: choice
    ask: What do you do?
    right:
    - Show new people the averages, and the others the model
    wrong:
    - t: Use the model for everyone, because it wins
      note: It wins over all of them together, and is 3 stars off for the new ones.
    - t: Drop the model
      note: For the others it’s better.
    reply: The model needs some ratings before it knows a person.
  format: steps
  prompt: |-
    On hidden ratings, the model is typically off by 1.73 stars, and the films’ averages by 1.80. So the model wins.

    Then you look only at people who joined this week. There are 40 of them. The model missed half of them by 3 stars and half by −3, the averages half by 1 and half by −1.
  reference_answer: One number for everyone can hide a group that it fails.
  difficulty: 3
- key: who-does-it-fail-2
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - 'Typical miss: square the misses, average them, take the root.'
  - Look at each group by itself.
  - Then choose.
  parts:
  - kind: number
    ask: Typical miss of the model for old films?
    right: 1
    reply: Every square is 1, so the average is 1, and so is the root.
    slips:
    - t: 0
      note: The signs cancel. Square the misses first.
  - kind: number
    ask: And of the averages?
    right: 2
    reply: Every square is 4, and the root of 4 is 2.
    slips:
    - t: 4
      note: Now take the root.
  - kind: choice
    ask: What do you do?
    right:
    - Use the model for old films too
    wrong:
    - t: Use the averages for old films
      note: They’re twice as far off.
    - t: Say nothing about old films
      note: 60 hidden ratings, and they all say the same.
    reply: It’s off by 1 there, and the averages by 2.
  format: steps
  prompt: |-
    On hidden ratings, the model is typically off by 1.2 stars, and the films’ averages by 1.6. Somebody asks: “Is it any good for films from before 1980?”

    There are 60 hidden ratings of those. The model missed each by 1 or −1, the averages each by 2 or −2.
  reference_answer: Looking at a group can also show that all is well.
  difficulty: 3
  case_of: who-does-it-fail
- key: who-does-it-fail-3
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - 'Typical miss: square the misses, average them, take the root.'
  - Look at each group by itself.
  - Then choose.
  parts:
  - kind: number
    ask: Typical miss of the average for cartoons?
    right: 2
    reply: 'One miss of −2: the square is 4, and the root is 2.'
    slips:
    - t: -2
      note: A typical miss has no sign.
  - kind: number
    ask: How many hidden ratings of cartoons is that?
    right: 1
    reply: Just one. A lucky guess would look the same.
  - kind: choice
    ask: What do you do?
    right:
    - Hide more ratings of cartoons, and check again
    wrong:
    - t: Tell everyone that it’s perfect for cartoons
      note: It’s one rating. Luck looks just the same.
    - t: Use the averages for cartoons
      note: They missed that one by 2. And one rating can’t settle it anyway.
    reply: One rating can’t tell a good model from a lucky one.
  format: steps
  prompt: |-
    On hidden ratings, the model is typically off by 1.1 stars, and the films’ averages by 1.5. A teammate says: “For cartoons it’s perfect!”

    There’s one hidden rating of a cartoon. The model missed it by 0, and the average by −2.
  reference_answer: Before you believe a group’s number, count how many ratings it comes from.
  difficulty: 3
  case_of: who-does-it-fail
- key: write-the-report
  concept: predict-and-prove
  kind: check
  dimension: application
  groups:
    What you claim:
    - The model predicts better than the films’ averages
    What you saw:
    - On 1,000 hidden ratings it’s off by 1.1, the averages by 1.5
    - For 40 new people it was off by 3
    What would prove you wrong:
    - Another 1,000 hidden ratings, and the averages come closer
    - You leave out two huge fans, and then the averages win
  replies:
  - piece: Another 1,000 hidden ratings, and the averages come closer
    note: Nobody has done that yet. If it happens, the claim falls.
  - piece: For 40 new people it was off by 3
    note: You measured that. It belongs in the report, even if it doesn’t look good.
  - piece: You leave out two huge fans, and then the averages win
    note: Then the win came from two people, not from the model.
  format: sort
  prompt: Your report has three parts. Where does each sentence go?
  reference_answer: Claim, evidence, and the tests that could sink it.
  difficulty: 2
- key: write-the-report-2
  concept: predict-and-prove
  kind: check
  dimension: application
  groups:
    What you claim:
    - New people are better off with the averages
    What you saw:
    - For 40 new people, the model was off by 3, the averages by 1
    - Most of them had rated only two films
    What would prove you wrong:
    - Forty other new people for whom the model does better
  replies:
  - piece: Forty other new people for whom the model does better
    note: Nobody has seen them yet. They’d speak against the claim.
  - piece: New people are better off with the averages
    note: That goes further than the 40 you looked at. So it’s a claim.
  - piece: Most of them had rated only two films
    note: You counted that. It may explain the misses, and it isn’t a claim about everyone new.
  format: sort
  prompt: Your report has three parts. Where does each sentence go?
  reference_answer: The claim is about all new people. The evidence is about 40 of them.
  difficulty: 2
  case_of: write-the-report
- key: write-the-report-3
  concept: predict-and-prove
  kind: check
  dimension: application
  groups:
    What you claim:
    - Taking the averages away fixed the lists
    What you saw:
    - Before, Ana and Ben got the same list
    - Now they get two different ones
    What would prove you wrong:
    - Put the averages back in, and the lists still differ
  replies:
  - piece: Put the averages back in, and the lists still differ
    note: Then something else fixed it.
  - piece: Taking the averages away fixed the lists
    note: You saw the lists change. Why they did is a claim.
  format: sort
  prompt: Your report has three parts. Where does each sentence go?
  reference_answer: 'Undoing the fix is a test: the fault should come back.'
  difficulty: 2
  case_of: write-the-report
- key: your-own-hidden-ratings
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - 'Predict each hidden rating without looking: average + person × film.'
  - Square the misses, and add them up.
  - Do the same for the averages alone.
  - The smaller total wins, if there are enough ratings.
  parts:
  - kind: number
    ask: What does the model say for Ben and Drones?
    right: 3
    reply: 2 + (−1 × −1) = 3.
    slips:
    - t: 2
      note: That’s the average alone. Add person × film.
  - kind: number
    ask: Square the model’s two misses and add them. What do you get?
    right: 1
    reply: 0 + 1 = 1.
  - kind: number
    ask: And for the averages alone?
    right: 5
    reply: 1 + 4 = 5.
    slips:
    - t: 1
      note: That’s the model’s total. Now predict with the film’s average only.
  - kind: choice
    ask: What can you say?
    right:
    - The model came closer here, but two ratings are too few to be sure
    wrong:
    - t: The averages came closer here, but two ratings are too few to be sure
      note: Compare the two totals. Smaller is closer.
    - t: Neither came closer, but two ratings are too few to be sure
      note: The totals aren’t the same.
    - t: The model works
      note: Two ratings can be luck. Hide more before you say that.
    reply: Right idea, and next you hide a lot more of them.
  format: steps
  prompt: |-
    Two ratings were hidden before the program ran.

    - Ana and Heist: really 5 stars
    - Ben and Drones: really 4 stars
    - Averages of Heist, Robots, Chase, Drones: 4, 3, 3, 2
    - The films’ numbers: 1, −1, 1, −1
    - Ana’s number is 1, Ben’s is −1
  reference_answer: The model’s squares add up to 1, the averages’ to 5.
  difficulty: 3
- key: your-own-hidden-ratings-2
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - 'Predict each hidden rating without looking: average + person × film.'
  - Square the misses, and add them up.
  - Do the same for the averages alone.
  - The smaller total wins, if there are enough ratings.
  parts:
  - kind: number
    ask: What does the model say for Ben and Heist?
    right: 3
    reply: 4 + (−1 × 1) = 3.
    slips:
    - t: 4
      note: That’s the average alone. Add person × film.
  - kind: number
    ask: Square the model’s two misses and add them. What do you get?
    right: 2
    reply: 1 + 1 = 2.
  - kind: number
    ask: And for the averages alone?
    right: 0
    reply: 0 + 0 = 0.
    slips:
    - t: 2
      note: That’s the model’s total. Now predict with the film’s average only.
  - kind: choice
    ask: What can you say?
    right:
    - The averages came closer here, but two ratings are too few to be sure
    wrong:
    - t: The model came closer here, but two ratings are too few to be sure
      note: Compare the two totals. Smaller is closer.
    - t: Neither came closer, but two ratings are too few to be sure
      note: The totals aren’t the same.
    - t: The model is useless
      note: Two ratings can be luck. Hide more before you say that.
    reply: Right idea, and next you hide a lot more of them.
  format: steps
  prompt: |-
    Two ratings were hidden before the program ran.

    - Ana and Chase: really 3 stars
    - Ben and Heist: really 4 stars
    - Averages of Heist, Robots, Chase, Drones: 4, 3, 3, 2
    - The films’ numbers: 1, −1, 1, −1
    - Ana’s number is 1, Ben’s is −1
  reference_answer: The model’s squares add up to 2, the averages’ to 0.
  difficulty: 3
  case_of: your-own-hidden-ratings
- key: your-own-hidden-ratings-3
  concept: predict-and-prove
  kind: check
  dimension: application
  solved:
  - 'Predict each hidden rating without looking: average + person × film.'
  - Square the misses, and add them up.
  - Do the same for the averages alone.
  - The smaller total wins, if there are enough ratings.
  parts:
  - kind: number
    ask: What does the model say for Ben and Robots?
    right: 4
    reply: 3 + (−1 × −1) = 4.
    slips:
    - t: 3
      note: That’s the average alone. Add person × film.
  - kind: number
    ask: Square the model’s two misses and add them. What do you get?
    right: 1
    reply: 0 + 1 = 1.
  - kind: number
    ask: And for the averages alone?
    right: 5
    reply: 1 + 4 = 5.
    slips:
    - t: 1
      note: That’s the model’s total. Now predict with the film’s average only.
  - kind: choice
    ask: What can you say?
    right:
    - The model came closer here, but two ratings are too few to be sure
    wrong:
    - t: The averages came closer here, but two ratings are too few to be sure
      note: Compare the two totals. Smaller is closer.
    - t: Neither came closer, but two ratings are too few to be sure
      note: The totals aren’t the same.
    - t: The model works
      note: Two ratings can be luck. Hide more before you say that.
    reply: Right idea, and next you hide a lot more of them.
  format: steps
  prompt: |-
    Two ratings were hidden before the program ran.

    - Ana and Robots: really 2 stars
    - Ben and Robots: really 5 stars
    - Averages of Heist, Robots, Chase, Drones: 4, 3, 3, 2
    - The films’ numbers: 1, −1, 1, −1
    - Ana’s number is 1, Ben’s is −1
  reference_answer: The model’s squares add up to 1, the averages’ to 5.
  difficulty: 3
  case_of: your-own-hidden-ratings
- key: proving-recall-1
  concept: predict-and-prove
  kind: end_check
  stage: recall
  dimension: recall
  items:
  - Take each film’s average away
  - Find the person’s number, without the gaps
  - Multiply it by the film’s number
  - Add the film’s average again
  - Bring it to between 1 and 5
  format: order
  prompt: Put the steps of a prediction in order.
  reference_answer: The average goes away first and comes back at the end.
  difficulty: 1
- key: proving-apply-1
  concept: predict-and-prove
  kind: end_check
  stage: apply
  dimension: application
  answer: 3.5
  tolerance: 0
  format: numeric
  prompt: Your number is 2. Film A has the average 4 and the number −1. Film B has the average 2.5 and the number
    0.5. How many stars does the model give the one that you should watch?
  reference_answer: 'A: 4 − 2 = 2. B: 2.5 + 1 = 3.5. Most people like A better, and you’d like B.'
  difficulty: 3
- key: proving-distinguish-1
  concept: predict-and-prove
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    They move:
    - Every rating goes down by half a star
    - Ana changes two of her ratings
    They stay:
    - The people are sorted in another order
    - Everyone is put in twice
  replies:
  - piece: Everyone is put in twice
    note: The crowd is the same, so every average is too.
  format: sort
  prompt: You change the ratings in a test. What should happen to the predictions?
  reference_answer: Order and copies say nothing about taste. Stars do.
  difficulty: 2
- key: proving-transfer-1
  concept: predict-and-prove
  kind: end_check
  stage: transfer
  dimension: application
  groups:
    Could catch a mistake:
    - 'Close a road on that way: it can’t get faster'
    - 'Ask for home to school by way of the library: it can’t get shorter'
    Couldn’t:
    - Ask for the same trip again
    - Check that it’s more than 0
  replies:
  - piece: Ask for the same trip again
    note: The same fault gives the same answer.
  format: sort
  prompt: A map app says 34 minutes from home to school. You can’t check that. Which tests could still catch a mistake?
  reference_answer: Change something whose effect you know.
  difficulty: 3
- key: proving-connect-1
  concept: predict-and-prove
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: It’s off by 0.9 overall, and maybe more in small towns. 6 people are too few to be sure
    correct: true
  - text: It’s off by 0.9
    note: That hides what you saw in the small town.
  - text: It doesn’t work in small towns
    note: 6 people are too few for that.
  format: choice
  prompt: The model is typically off by 0.9 stars. For 6 people from a small town, it’s off by 2. What’s the most
    honest thing to say?
  reference_answer: Say the number, the group, and how many people it comes from.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: first-wrong-step -->
<!-- short -->

<!-- task: back-to-the-first-difference -->

<!-- task: back-to-the-closest-k -->

<!-- task: back-to-hiding-some -->

## Predict {#predict}
<!-- locator: Idea 2 -->
<!-- concept: predict-and-prove -->
<!-- short -->

The recommender runs again. Now comes the part that people pay for: how many stars would you give a film that you haven’t seen?

Each dot is a film that Ida rated. Across is the film’s number, and up is how far Ida’s stars were from its average. How steep the line is, that’s **Ida’s number**.

<!-- figure: 1 -->

### When the dots aren’t on one line
Real people don’t rate that neatly. Then the best number is the k that misses least: the films’ numbers dotted with the distances, divided by the films’ numbers dotted with themselves.

And every film starts from **its own** average.

<!-- task: one-empty-seat -->

<!-- task: back-to-real-stars -->

## Prove it {#prove}
<!-- locator: Idea 3 -->
<!-- concept: predict-and-prove -->
<!-- short -->

Before anyone else sees your numbers, you try to break them yourself.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: change-one-thing -->

<!-- task: your-own-hidden-ratings -->

<!-- task: who-does-it-fail -->

<!-- task: write-the-report -->

<!-- task: who-signs-off -->

### Tell a friend
Predict from the film’s own average, plus person times film. Then try to break it: change something and say what should happen, hide some ratings, look at each group by itself, and write down what would prove you wrong.

You started this pathway with an arrow that said how much action somebody likes. Now you’ve repaired a recommender, predicted with it, and shown how far to trust it.

## Predict, and prove it {#full-predict-and-prove}
<!-- locator: Full text -->

**Predicting.** Each film has its own average and a number. Each person has a number too. The prediction is

film’s average + person’s number × film’s number

To find a new person’s number, take each film’s average away from their stars. Then find the k that misses least: film numbers dotted with what’s left, divided by film numbers dotted with themselves. Leave the gaps out: they aren’t zeros. At the end, move the result to 1 if it’s lower, and to 5 if it’s higher.

**Checking without the answer.** Nobody can tell you how many stars Eli would give. But you know how the prediction has to react:

- Every rating goes up by one: every prediction goes up by one, before you bring it to between 1 and 5.
- Every rating gets turned around: so does every prediction.
- Two films trade places: nothing changes for either of them.
- Everyone is in there twice: all averages stay.

If one of these fails, there’s a fault, whatever the right stars are. Programmers use this for search engines, maps and weather models too, wherever the right answer is unknown.

**Hide some.** Take a part of the ratings out before you start. Predict them, and compare the misses with those of the films’ averages alone. If the errors tie, the extra work hasn’t earned an improvement on this test. Check each group before choosing what to ship.

**Who does it fail?** One typical miss for everyone can hide a group. Look at new people, old films or rare tastes separately, and count how many ratings each number comes from.

**The report.** Say what you claim, what you saw, and what would prove you wrong. The last part is the one that people leave out, and the one that makes others believe the first two.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Principal component analysis](https://understandinglinearalgebra.org/sec-pca.html) in Understanding Linear Algebra by David Austin, a free textbook, with more data to try it on.
