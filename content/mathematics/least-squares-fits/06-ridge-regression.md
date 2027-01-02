---
slug: ridge-regression
title: 'Ridge regression: pull to zero'
objectives:
- Calm a shaky fit with a small pull
- Say who gets pulled a lot, and who hardly at all
- Say what a pull costs, and how to choose one
concepts:
- ridge-regression
exercises:
- key: add-a-pull
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - 'The top stays: the two lists dotted.'
  - The pull is added to the bottom.
  - Divide.
  parts:
  - kind: number
    ask: What is k without a pull?
    right: 2
    reply: 10 / 5 = 2.
  - kind: number
    ask: And with a pull of 5?
    right: 1
    reply: 10 / (5 + 5) = 1.
    slips:
    - t: 1.5
      note: The pull goes to the bottom only.
  format: steps
  prompt: 'Leo: action [1, 2], points above average [2, 4]. The model is: points = k × action.'
  reference_answer: 10 / 5 = 2, and with the pull 10 / 10 = 1.
  difficulty: 2
- key: add-a-pull-2
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - 'The top stays: the two lists dotted.'
  - The pull is added to the bottom.
  - Divide.
  parts:
  - kind: number
    ask: What is k without a pull?
    right: 1.5
    reply: 15 / 10 = 1.5.
  - kind: number
    ask: And with a pull of 5?
    right: 1
    reply: 15 / (10 + 5) = 1.
    slips:
    - t: -3.5
      note: The pull goes to the bottom only.
  format: steps
  prompt: 'Tess: action [3, 1], points above average [4, 3]. The model is: points = k × action.'
  reference_answer: 15 / 10 = 1.5, and with the pull 15 / 15 = 1.
  difficulty: 2
  case_of: add-a-pull
- key: add-a-pull-3
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - 'The top stays: the two lists dotted.'
  - The pull is added to the bottom.
  - Divide.
  parts:
  - kind: number
    ask: What is k without a pull?
    right: 2
    reply: 12 / 6 = 2.
  - kind: number
    ask: And with a pull of 6?
    right: 1
    reply: 12 / (6 + 6) = 1.
    slips:
    - t: 1.5
      note: The pull goes to the bottom only.
  format: steps
  prompt: 'Ben: action [1, 1, 2], points above average [3, 1, 4]. The model is: points = k × action.'
  reference_answer: 12 / 6 = 2, and with the pull 12 / 12 = 1.
  difficulty: 2
  case_of: add-a-pull
- key: pull-claims
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - Write the fit as top / (bottom + pull).
  - Try one film, then a hundred.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Every film adds the same to the bottom.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The bottom is small when there’s little data
    wrong:
    - t: People with one film are less honest
      note: Honesty has nothing to do with it. The numbers do.
    - t: The pull gets divided by the films
      note: It’s the same pull. The rest of the bottom grows.
    reply: 4 + 4 is twice 4. 400 + 4 is almost 400.
  format: steps
  prompt: '**Claim:** all films have the same action. Then the same pull shrinks k more for someone with one film
    than for someone with a hundred.'
  reference_answer: Little data, much pull. As the ratings come in, the pull hardly matters any more.
  difficulty: 2
- key: pull-claims-2
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - Write the fit as top / (bottom + pull).
  - Try one film, then a hundred.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It fits them a little worse.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Then why use one?
    right:
    - The answer swings less
    wrong:
    - t: It runs faster
      note: It’s the same division.
    - t: It finds the right k
      note: Nobody knows the right k. The pull only guards against wild ones.
    reply: You give up a bit of fit on what you know, and get a calmer guess about what you don’t.
  format: steps
  prompt: '**Claim:** a pull makes the model fit the known ratings better.'
  reference_answer: Without a pull you have the smallest squares there are. So any pull makes them larger.
  difficulty: 2
  case_of: pull-claims
- key: pull-claims-3
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - Write the fit as top / (bottom + pull).
  - Try one film, then a hundred.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: At some point nothing is left.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What does the model say with a pull of a million?
    right:
    - Average, for every film
    wrong:
    - t: 5 stars for every film
      note: k × action is close to 0. That’s no points above average.
    - t: The same as without a pull
      note: The bottom became huge, so k became tiny.
    reply: k is almost 0, so nobody’s ratings count.
  format: steps
  prompt: '**Claim:** the bigger the pull, the better.'
  reference_answer: Too little pull and it swings. Too much and it doesn’t listen. Try a few, and test them on ratings
    that you hid.
  difficulty: 2
  case_of: pull-claims
- key: pull-on-the-diagonal
  concept: ridge-regression
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 0], [0, 1]])
  - b = np.array([2, 0])
  - pull = 1
  - k = np.linalg.solve(A.T @ A + pull, A.T @ b)
  - 'print(k.round(2))         # [ 1.33 -0.67]'
  solved:
  - Where does the program use the pull?
  - What is it added to there?
  - Every number should end up closer to 0.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The data and the pull are as asked. Which line puts them together?
    reply: Line 4 adds 1 to all four numbers, so it also mixes the two columns.
  - kind: fix
    ask: Fix it.
    text: k = np.linalg.solve(A.T @ A + pull * {{np.eye(2)}}, A.T @ b)
    tiles:
    - t: np.ones((2, 2))
      note: That adds 1 to all four numbers again.
    - t: np.zeros((2, 2))
      note: That’s no pull at all.
    reply: 'Now it’s [1, 0]: half as large, and the 0 stays 0.'
    typed:
    - k = np.linalg.solve(A.T @ A + np.eye(2) * pull, A.T @ b)
    - k = np.linalg.solve(A.T @ A + np.eye(2), A.T @ b)
    - k = np.linalg.inv(A.T @ A + pull * np.eye(2)) @ A.T @ b
    - k = np.linalg.solve(A.T @ A + np.diag([pull, pull]), A.T @ b)
    - k = np.linalg.solve(A.T @ A + pull * np.identity(2), A.T @ b)
    slips:
    - t: k = np.linalg.solve(A.T @ A, A.T @ b)
      note: That’s the fit without any pull.
  - kind: choice
    ask: Why only the diagonal?
    right:
    - Each number gets its own pull
    wrong:
    - t: The other spots must be 0
      note: They don’t have to be. They’re just left alone.
    - t: It’s faster
      note: Speed isn’t the reason.
    reply: The spots off the diagonal say how two columns go together, and nothing should change there.
  format: steps
  prompt: Two columns, two numbers to fit, and a pull of 1. Without a pull the answer is [2, 0]. The pull should
    bring both numbers closer to 0.
  reference_answer: '`A.T @ A + pull * np.eye(n)` pulls every number toward 0 and leaves the rest alone.'
  difficulty: 2
- key: pull-on-the-diagonal-2
  concept: ridge-regression
  kind: check
  dimension: application
  code:
  - action, points = 2, 3
  - 'for pull in [0, 4, 12]:'
  - '    k = action * points / (action ** 2 + pull)'
  - '    print(k)              # 1.5, 0.75, 0.375'
  solved:
  - Where does the program use the pull?
  - What is it added to there?
  - Every number should end up closer to 0.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What should they do to choose one of the three?
    right:
    - Test each pull on ratings they hid
    wrong:
    - t: Take 0, it fits the rating exactly
      note: Without a pull, one rating decides everything.
    - t: Take 12, it’s the calmest
      note: An endless pull would be calmer still, and it wouldn’t listen to anyone.
    reply: The known rating always votes for no pull at all.
  format: steps
  prompt: A teammate compares three pulls for someone with a single rating.
  reference_answer: 'The code is right: 6 / 4, 6 / 8 and 6 / 16. Which pull is best can only be seen on ratings
    that the model didn’t use.'
  difficulty: 2
  case_of: pull-on-the-diagonal
- key: pull-on-the-diagonal-3
  concept: ridge-regression
  kind: check
  dimension: application
  code:
  - action = np.array([1, 2])
  - points = np.array([2, 4])
  - pull = 3
  - k = (action @ points) / (action @ action - pull)
  - 'print(k)                  # 5.0'
  solved:
  - Where does the program use the pull?
  - What is it added to there?
  - Every number should end up closer to 0.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Without a pull, k is 10 / 5 = 2. Which line should bring it down?
    reply: Line 4 takes the pull away from the bottom, so the bottom gets smaller.
  - kind: fix
    ask: Fix it.
    text: k = (action @ points) / (action @ action {{+ pull}})
    tiles:
    - t: '* pull'
      note: 10 / 15 is smaller too, but then the pull grows with the data. It should fade.
    - t: '- 2 * pull'
      note: 5 − 6 = −1. Now k is −10.
    reply: 10 / 8 = 1.25.
    typed:
    - k = (action @ points) / (pull + action @ action)
    - k = action @ points / (action @ action + pull)
    slips:
    - t: k = (action @ points + pull) / (action @ action)
      note: That adds the pull to the top, and k grows.
  - kind: choice
    ask: What would happen with a pull of 5 here?
    right:
    - It would divide by 0
    wrong:
    - t: k would be 0
      note: 0 would be at the bottom, not at the top.
    - t: k would be 2 again
      note: Then the pull would have to be 0.
    reply: 5 − 5 = 0. A pull that’s added can never do that.
  format: steps
  prompt: The pull should make k smaller. It makes it larger.
  reference_answer: Added to the bottom, a pull moves k closer to 0. It can never make the bottom 0.
  difficulty: 2
  case_of: pull-on-the-diagonal
- key: back-to-the-fraction
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - 'Top: the two lists dotted.'
  - 'Bottom: the action list dotted with itself.'
  parts:
  - kind: choice
    ask: k is?
    right:
    - 10 / 20
    wrong:
    - t: 20 / 10
      note: That’s upside down.
    - t: 3 / 6
      note: That adds the lists up. Dot them.
    reply: 2 × 1 + 4 × 2 = 10, and 2 × 2 + 4 × 4 = 20.
  format: steps
  prompt: 'Leo rated films with action [2, 4]. The points above average are [1, 2], and the model is: points = k
    × action. Which fraction gives the best k?'
  reference_answer: k = 10 / 20 = 0.5.
  difficulty: 2
- key: back-to-the-fraction-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - 'Top: the two lists dotted.'
  - 'Bottom: the action list dotted with itself.'
  parts:
  - kind: choice
    ask: k is?
    right:
    - 15 / 10
    wrong:
    - t: 10 / 15
      note: That’s upside down.
    - t: 7 / 4
      note: That adds the lists up. Dot them.
    reply: 1 × 3 + 3 × 4 = 15, and 1 × 1 + 3 × 3 = 10.
  format: steps
  prompt: 'Tess rated films with action [1, 3]. The points above average are [3, 4], and the model is: points =
    k × action. Which fraction gives the best k?'
  reference_answer: k = 15 / 10 = 1.5.
  difficulty: 2
  case_of: back-to-the-fraction
- key: back-to-the-fraction-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - 'Top: the two lists dotted.'
  - 'Bottom: the action list dotted with itself.'
  parts:
  - kind: choice
    ask: k is?
    right:
    - 12 / 6
    wrong:
    - t: 6 / 12
      note: That’s upside down.
    - t: 9 / 4
      note: That adds the lists up. Dot them.
    reply: 1 × 4 + 1 × 2 + 2 × 3 = 12, and 1 × 1 + 1 × 1 + 2 × 2 = 6.
  format: steps
  prompt: 'Ben rated films with action [1, 1, 2]. The points above average are [4, 2, 3], and the model is: points
    = k × action. Which fraction gives the best k?'
  reference_answer: k = 12 / 6 = 2.
  difficulty: 2
  case_of: back-to-the-fraction
- key: back-to-two-hands
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - 'Two hands on a pole: side by side, or far apart?'
  parts:
  - kind: choice
    ask: Which two?
    right:
    - Action 1 and 9
    wrong:
    - t: Action 4 and 5
      note: They’re side by side, so the line swings around them.
    - t: Action 1 and 2
      note: Side by side, and far from 8 too.
    reply: They stand on both sides of 8, far apart.
  format: steps
  prompt: One rating may be off by a star. Which two films hold the line steadier at action 8?
  reference_answer: Dots that stand far apart hold a line steady.
  difficulty: 2
- key: back-to-two-hands-2
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - 'Two hands on a pole: side by side, or far apart?'
  parts:
  - kind: choice
    ask: Which two?
    right:
    - Action 0 and 7
    wrong:
    - t: Action 6 and 7
      note: 'Close to 8, but side by side: a star there is doubled.'
    - t: Action 0 and 1
      note: Side by side, and far from 8.
    reply: Far apart, and 8 is close by.
  format: steps
  prompt: One rating may be off by a star. Which two films hold the line steadier at action 8?
  reference_answer: Dots that stand far apart hold a line steady.
  difficulty: 2
  case_of: back-to-two-hands
- key: back-to-two-hands-3
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - 'Two hands on a pole: side by side, or far apart?'
  parts:
  - kind: choice
    ask: Which two?
    right:
    - Action 2 and 10
    wrong:
    - t: Action 2 and 3
      note: They’re side by side, so the line swings around them.
    - t: Action 9 and 10
      note: Side by side. The line still swings.
    reply: They stand on both sides of 8, far apart.
  format: steps
  prompt: One rating may be off by a star. Which two films hold the line steadier at action 8?
  reference_answer: Dots that stand far apart hold a line steady.
  difficulty: 2
  case_of: back-to-two-hands
- key: who-gets-pulled
  concept: ridge-regression
  kind: check
  dimension: application
  groups:
    Hardly moves:
    - 500 / 1,000
    About halved:
    - 5 / 10
    Almost gone:
    - 0.5 / 1
  replies:
  - piece: 500 / 1,000
    note: '1,010 in place of 1,000: that’s next to nothing.'
  - piece: 0.5 / 1
    note: 11 in place of 1. Hardly a tenth is left.
  format: sort
  prompt: Three people, and their k as top / bottom. Everybody gets a pull of 10. What happens to each k?
  reference_answer: All three start at 0.5. The one with the smallest bottom has the least data, and is pulled the
    hardest.
  difficulty: 2
- key: who-gets-pulled-2
  concept: ridge-regression
  kind: check
  dimension: application
  groups:
    Hardly moves:
    - 1,200 / 400
    Exactly halved:
    - 15 / 5
    A third is left:
    - 7.5 / 2.5
  replies:
  - piece: 7.5 / 2.5
    note: 2.5 + 5 = 7.5, three times as much.
  - piece: 15 / 5
    note: 5 + 5 is twice 5.
  format: sort
  prompt: Three people, and their k as top / bottom. Everybody gets a pull of 5. What happens to each k?
  reference_answer: All three start at 3. Only the bottom decides how hard the pull is.
  difficulty: 2
  case_of: who-gets-pulled
- key: who-gets-pulled-3
  concept: ridge-regression
  kind: check
  dimension: application
  groups:
    Stays near 5:
    - 2,000 ratings
    Lands in the middle:
    - 10 ratings
    Drops close to 3:
    - 1 rating
  replies:
  - piece: 10 ratings
    note: 'Ten 5s and ten 3s: 4 on average.'
  format: sort
  prompt: Three films, all with an average of 5 stars. A site adds ten made-up 3-star ratings to each before it
    ranks them. What happens?
  reference_answer: Made-up ratings are a pull toward 3. They only win where there’s little else.
  difficulty: 2
  case_of: who-gets-pulled
- key: where-does-it-go
  concept: ridge-regression
  kind: check
  dimension: application
  code:
  - action, points = 1, 3
  - pull = 2
  - k = action * points / action ** 2 + pull
  - 'print(k)                  # 5.0'
  solved:
  - Work out k without a pull on paper.
  - With a pull, k should be closer to 0.
  - Which line does something else?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The rating and the pull are right. In which order does Python work through the fraction?
    reply: Line 3 divides first and adds the pull to the result.
  - kind: fix
    ask: Fix it.
    text: k = action * points / {{(action ** 2 + pull)}}
    tiles:
    - t: action ** (2 + pull)
      note: 'That changes the power: 1 ** 4 is still 1.'
    - t: (action + pull) ** 2
      note: That’s 9. The pull is added to the square, not squared itself.
    reply: 3 / 3 = 1.
    typed:
    - k = (action * points) / (action ** 2 + pull)
    - k = action * points / (pull + action ** 2)
    - k = action * points / (action * action + pull)
    slips:
    - t: k = action * points / action ** 2 - pull
      note: 3 − 2 = 1 is right by accident. With a smaller k it would end up below 0.
  - kind: choice
    ask: How can you tell that 5 is wrong without a calculator?
    right:
    - A pull never moves k further from 0
    wrong:
    - t: 5 is an odd number
      note: Odd has nothing to do with it.
    - t: k can’t be more than 1
      note: It can. 3 was fine without a pull.
    reply: It moves k toward 0, and 5 is further away than 3.
  format: steps
  prompt: Ana’s single rating gives k = 3 / 1 = 3. With a pull of 2 it should be closer to 0. It got larger.
  reference_answer: The pull belongs to the bottom of the fraction, so it needs parentheses.
  difficulty: 2
- key: where-does-it-go-2
  concept: ridge-regression
  kind: check
  dimension: application
  code:
  - 'tops = np.array([4, 400])       # Ana, Maya'
  - bottoms = np.array([2, 200])
  - pull = 2
  - k = tops / (bottoms * pull)
  - 'print(k)                  # [1. 1.]'
  solved:
  - Work out k without a pull on paper.
  - With a pull, k should be closer to 0.
  - Which line does something else?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Both have k = 2 without a pull. Which line brings the pull in?
    reply: Line 4 multiplies, so the pull grows with the data.
  - kind: fix
    ask: Fix it.
    text: k = tops / (bottoms {{+ pull}})
    tiles:
    - t: '- pull'
      note: For Ana, that’s 2 − 2 = 0, and dividing by 0 breaks it.
    - t: '** pull'
      note: 'That squares the bottoms: 4 and 40,000.'
    reply: '[1, 1.98]: Ana is halved, and Maya hardly moves.'
    typed:
    - k = tops / (pull + bottoms)
    slips:
    - t: k = tops / bottoms / pull
      note: 'That’s the same as before: everybody is halved.'
  - kind: choice
    ask: Why shouldn’t Maya be halved?
    right:
    - Her many ratings already hold her number steady
    wrong:
    - t: Her number is larger
      note: Both start at 2.
    - t: She has paid for it
      note: Nothing here is about money.
    reply: The pull is there for people who haven’t told you much.
  format: steps
  prompt: Everybody should get the same pull. Maya, with many ratings, gets pulled as hard as Ana with one.
  reference_answer: Added to the bottom, a pull fades as the data grows. Multiplied, it never does.
  difficulty: 2
  case_of: where-does-it-go
- key: pull-recall-1
  concept: ridge-regression
  kind: end_check
  stage: recall
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A fit gives k = 20 / 4 = 5. You add a pull of 1. A colleague writes (20 + 1) / 4. What should k be?
  reference_answer: 'The pull goes to the bottom: 20 / (4 + 1) = 4. It moves k toward 0, never away from it.'
  difficulty: 2
- key: pull-apply-1
  concept: ridge-regression
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: a · b is 12, and a · a is 4. What is k with a pull of 2?
  reference_answer: 12 / (4 + 2) = 2. Without the pull it would be 3.
  difficulty: 2
- key: pull-distinguish-1
  concept: ridge-regression
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Hardly notices:
    - a · a is 5,000
    - a · a is 900
    Is pulled hard:
    - a · a is 3
    - a · a is 12
  format: sort
  prompt: The pull is 10 for everybody. Who hardly notices it?
  reference_answer: 10 next to 5,000 is nothing. 10 next to 3 is a lot.
  difficulty: 2
- key: pull-transfer-1
  concept: ridge-regression
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: So that two reviews don’t beat 800
    correct: true
  - text: To punish the old café
    note: Ten more among 800 hardly change it.
  - text: To make all cafés equal
    note: They stay different. Only the new one moves a lot.
  format: choice
  prompt: A new café has two reviews, both 5 stars. An old one has 800 reviews, 4.7 on average. A site mixes ten
    made-up 3-star reviews into both before ranking. What for?
  reference_answer: 'That’s a pull toward the middle: strong with little data, weak with much.'
  difficulty: 3
- key: pull-connect-1
  concept: ridge-regression
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: They’re always fitted best without one
    correct: true
  - text: They’re too few
    note: With a million of them it would be the same.
  - text: They change every day
    note: Even if they stood still, they’d vote for no pull.
  format: choice
  prompt: Why can’t the known ratings tell you which pull is best?
  reference_answer: No pull means the smallest squares on what you know. To compare pulls, you need ratings that
    the model hasn’t seen.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: least-squares-fit -->
<!-- short -->

<!-- task: back-to-the-fraction -->

<!-- task: back-to-two-hands -->

## A small pull {#pull}
<!-- locator: Idea 2 -->
<!-- concept: ridge-regression -->
<!-- short -->

Ana rated a single film. Maya rated five. For both, the fit says half a point more for each step of action.

Would you trust both the same? CineMatch adds a **pull**: it drags every fit toward 0, as if a few average ratings were mixed in.

<!-- figure: 1 -->

### Turn up the pull
Move the slider, and compare the two lines.

<!-- figure: 2 -->

### It has a name
A fit with such a pull is called **ridge regression**.

<!-- figure: 3 -->

<!-- task: add-a-pull -->

<!-- task: who-gets-pulled -->

<!-- task: where-does-it-go -->

### And with two columns?
Then the bottom is a small table, `A.T @ A`. On its diagonal stands each column dotted with itself. **That’s where the pull goes**, once for each number.

`np.eye(2)` is a table with 1 on the diagonal and 0 everywhere else.

<!-- task: pull-on-the-diagonal -->

## Try to break it {#together}
<!-- locator: Idea 3 -->
<!-- concept: ridge-regression -->
<!-- short -->

<!-- task: pull-claims -->

### Tell a friend
A small pull toward zero calms people with few ratings, and leaves people with many alone.

Next: some angry mail. **One rating flipped a whole prediction**, and it’s your job to find out why.

## A small pull {#full-pull}
<!-- locator: Full text -->

The fit with one number is k = (a · b) / (a · a). A **pull** adds something to the bottom:

k = (a · b) / (a · a + pull)

That moves k closer to 0, so every prediction moves toward the average. It’s as if you had mixed in a few ratings that say “nothing special”.

The nice part is who gets pulled. Ana has one film, and her bottom is 4. A pull of 4 halves her k. Maya has five films, and her bottom is 136. The same pull changes her k by a few hundredths. The more someone has told you, the more you listen.

With several columns, the pull goes on the diagonal: `A.T @ A + pull * np.eye(n)`. This also rescues twin columns. The bottom is never flat any more, so there’s always one best answer.

There’s a price. The known ratings are fitted a little worse. And a huge pull ends in “average for everyone”. So how much? Don’t ask the known ratings: they always vote for no pull at all. Hide a few, and see which pull predicts those best. The next unit does just that.

In books, this is called **ridge regression**.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Elements of Statistical Learning](https://hastie.su.domains/ElemStatLearn/main.html) by Trevor Hastie, Robert Tibshirani and Jerome Friedman. The authors offer the book as a free download. Look for ridge regression in the chapter on linear regression. It’s a big step up from here.
