---
slug: net-fetch
title: Fetching data
objectives:
- Tell a refused request from one that got no answer
- Work out how long several requests take together
concepts:
- net-fetch
exercises:
- key: load-a-book
  concept: net-fetch
  kind: check
  dimension: application
  format: order
  items:
  - const r = await fetch(url)
  - if (!r.ok) return showProblem()
  - const book = await r.json()
  - show(book.title)
  decoys:
  - const book = r.json()
  replies:
  - piece: const book = r.json()
    note: Without `await`, `book` is only a promise of a book. Its title is undefined.
  prompt: 'Build the function body: load a book and show its title. If the server refuses, show a message and stop.
    One line isn’t needed.'
  reference_answer: Wait for the answer, check it, wait for the body, use it.
  difficulty: 2
  code: true
- key: load-a-book-2
  concept: net-fetch
  kind: check
  dimension: application
  format: order
  items:
  - const r = await fetch(url)
  - if (!r.ok) return showProblem()
  - const scores = await r.json()
  - draw(scores)
  decoys:
  - const r = fetch(url)
  replies:
  - piece: const r = fetch(url)
    note: Without `await`, `r` is only a promise. It has no `ok`, so the message would always appear.
  prompt: 'Build the function body: load the scores and draw them. If the server refuses, show a message and stop.
    One line isn’t needed.'
  reference_answer: Wait for the answer, check it, wait for the body, use it.
  difficulty: 2
  case_of: load-a-book
  code: true
- key: hello-undefined
  concept: net-fetch
  kind: check
  dimension: application
  format: steps
  code:
  - const r = await fetch(url)
  - const book = await r.json()
  - show(book.title)
  solved:
  - A 404 is an answer. `fetch` doesn’t complain about it.
  - Which line would notice a refusal? If there is none, it has to be added before the body is used.
  - 'Smaller case: body `{"error": "gone"}`. What is its title? undefined.'
  parts:
  - kind: line
    ask: Tap the line that shows the wrong word.
    right: 3
    miss: Which line puts something on the screen?
    reply: It works correctly. It was handed something that isn’t a book.
  - kind: choice
    ask: What does `book` hold here?
    right:
    - An object with the field `error`
    wrong:
    - t: Nothing, because the request failed
      note: The server did answer, and the answer had a body.
    - t: The last book that was loaded
      note: Nothing here remembers an old book.
    reply: Correct JSON, but not a book.
  - kind: fix
    ask: Add a line after the first one.
    text: if ({{!r.ok}}) return showProblem()
    tiles:
    - t: r.ok
      note: Then every book that loads fine shows the message.
    - t: '!r'
      note: There is an answer, so `r` exists, even with a 404.
    reply: '`ok` is true only for codes from 200 to 299.'
  prompt: 'The app shows “undefined” as a title. The log says that the server answered 404 with the body `{"error":
    "no such book"}`.'
  reference_answer: Check `ok` before you trust the body.
  difficulty: 2
- key: hello-undefined-2
  concept: net-fetch
  kind: check
  dimension: application
  format: steps
  code:
  - const r = await fetch(url)
  - const item = await r.json()
  - 'show("Price: " + item.price)'
  solved:
  - A 404 is an answer. `fetch` doesn’t complain about it.
  - Which line would notice a refusal? If there is none, it has to be added before the body is used.
  - 'Smaller case: body `{"error": "gone"}`. What is its title? undefined.'
  parts:
  - kind: line
    ask: Tap the line that shows the wrong word.
    right: 3
    miss: Which line puts something on the screen?
    reply: It works correctly. It was handed something that isn’t an article.
  - kind: choice
    ask: What does `item` hold here?
    right:
    - An object with the field `error`
    wrong:
    - t: Nothing, because the server broke
      note: It was still able to send an answer with a body.
    - t: An item without a price
      note: The server didn’t send an item at all.
    reply: Correct JSON, but not an article.
  - kind: fix
    ask: Add a line after the first one.
    text: if ({{!r.ok}}) return showProblem()
    tiles:
    - t: r.status === 404
      note: This time it’s a 500, and it would slip through.
    - t: '!r'
      note: There is an answer, so `r` exists, even with a 500.
    reply: '`ok` is true only for codes from 200 to 299.'
  prompt: 'A shop’s app shows “Price: undefined”. The log says that the server answered 500 with the body `{"error":
    "try later"}`.'
  reference_answer: Check `ok` before you trust the body.
  difficulty: 2
  case_of: hello-undefined
- key: two-at-once
  concept: net-fetch
  kind: check
  dimension: application
  format: steps
  code:
  - const w = await load("/weather")
  - const n = await load("/news")
  - show(w, n)
  solved:
  - 'One after the other: add the times. At the same time: the slowest one decides.'
  - Does the second request need anything from the first? If not, they can start together.
  - 'Smaller case: 100 ms and 200 ms. In turn 300, together 200.'
  parts:
  - kind: number
    ask: With this code, after how many ms is everything there?
    right: 800
    slips:
    - t: 500
      note: That would be right if both started together. The second line waits for the first.
    reply: 300 + 500 = 800.
  - kind: number
    ask: Both requests start at once, with `Promise.all`. How many ms now?
    right: 500
    slips:
    - t: 800
      note: They overlap now.
    - t: 400
      note: The average doesn’t help anyone who’s waiting for the slower one.
    reply: The weather arrives while you’re still waiting for the news.
  - kind: choice
    ask: The news depends on the city, and the city is in the weather answer. Can you still start both at once?
    right:
    - No, the second needs the first
    wrong:
    - t: Yes, `Promise.all` sorts that out
      note: It starts both right away. What city would it ask for?
    - t: Yes, if the server is fast
      note: Speed doesn’t tell you the city.
    reply: What depends on an answer has to wait for it.
  prompt: A page needs the weather (300 ms) and the news (500 ms).
  reference_answer: In turn 800 ms, together 500 ms.
  difficulty: 2
- key: two-at-once-2
  concept: net-fetch
  kind: check
  dimension: application
  format: steps
  code:
  - const m = await load("/map")
  - const p = await load("/players")
  - const s = await load("/sounds")
  - start(m, p, s)
  solved:
  - 'One after the other: add the times. At the same time: the slowest one decides.'
  - Does the second request need anything from the first? If not, they can start together.
  - 'Smaller case: 100 ms and 200 ms. In turn 300, together 200.'
  parts:
  - kind: number
    ask: With this code, after how many ms is everything there?
    right: 1300
    slips:
    - t: 700
      note: That would be right if all started together. Each line waits for the one above.
    reply: 200 + 700 + 400 = 1,300.
  - kind: number
    ask: All three start at once, with `Promise.all`. How many ms now?
    right: 700
    slips:
    - t: 1300
      note: They overlap now.
    reply: The players take longest.
  - kind: choice
    ask: One of the three fails for lack of a network. What does `await Promise.all` do?
    right:
    - It throws an error
    wrong:
    - t: It returns the other two
      note: Not `Promise.all`. It promises all of them, or nothing.
    - t: It waits until the third works
      note: Nobody sends the request again.
    reply: All or nothing. If two are enough for you, use `Promise.allSettled`.
  prompt: A game needs the map (200 ms), the players (700 ms) and the sounds (400 ms).
  reference_answer: In turn 1,300 ms, together 700 ms.
  difficulty: 2
  case_of: two-at-once
- key: fetch-recall-1
  concept: net-fetch
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  prompt: '`await fetch(url)` either gives you an answer or throws an error. What happens in each case?'
  reference_answer: Any status means that a server replied. No reply, no answer object.
  difficulty: 1
  groups:
    Gives an answer:
    - Status 200
    - Status 404
    - Status 500
    Throws an error:
    - The phone is in flight mode
    - The server name doesn’t exist
  replies:
  - piece: Status 500
    note: The server had trouble, but it told you so.
- key: fetch-recall-2
  concept: net-fetch
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: That’s why there are two `await`s.
  difficulty: 1
  text: '`fetch` gives you an answer as soon as its {{headers}} arrive. Check {{ok}} first. Then wait again for
    the {{body}}.'
  decoys:
  - browser
  - title
  - address
- key: fetch-apply-1
  concept: net-fetch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page loads the user (200 ms). With the user’s id it then loads the friends (300 ms) and the photos (600
    ms) at the same time. After how many ms is everything there?
  reference_answer: '200, and then the slower of the two: 200 + 600 = 800.'
  difficulty: 2
  answer: 800
  tolerance: 0
  unit: ms
- key: fetch-apply-2
  concept: net-fetch
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should save a note and say “Saved”. Users read “Saved”, but some notes are gone. Find the line that
    says it too easily, and repair it.
  reference_answer: An answer arrived, but perhaps it said no.
  difficulty: 2
  code: true
  lines:
  - const r = await send(note)
  - show("Saved")
  - clearForm()
  wrong: 1
  fix: 'show(r.ok ? "Saved" : "Not saved")'
  decoys:
  - 'show(r ? "Saved" : "Not saved")'
  - show("Saved", note)
  replies:
  - piece: 'show(r ? "Saved" : "Not saved")'
    note: '`r` exists even if the server answered 500.'
  - piece: show("Saved", note)
    note: It still says so, whatever the server answered.
- key: fetch-distinguish-1
  concept: net-fetch
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two users report “it doesn’t load”. Ana’s program caught an error from `fetch`. Ben’s got an answer with
    status 403. Whom can you help by looking at the server’s log?
  reference_answer: A status means that the server saw the request. An error from `fetch` often means it never did.
  difficulty: 3
  options:
  - text: Ben, because his request arrived
    correct: true
  - text: Ana, because her program crashed
    note: No answer came. Perhaps her request never got there.
  - text: Both, because both requests failed
    note: Only one of them is sure to have reached the server.
- key: fetch-transfer-1
  concept: net-fetch
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You ask two friends by letter for a good book. Ana writes first and answers after three weeks. Meanwhile
    you had asked her a second time, for a **film**, and that answer came after one week. You always follow the
    latest letter. What goes wrong?
  reference_answer: Answers can overtake each other. Keep in mind which question is the current one, and put late
    answers to old ones aside.
  difficulty: 3
  options:
  - text: You follow the answer to the older question
    correct: true
  - text: You follow the film tip and miss the book
    note: The film letter came first. Which one came last?
  - text: You get no answer to your second question
    note: It came after one week.
---

## An answer isn’t a yes {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: net-fetch -->
<!-- short -->

<!-- figure: 1 -->

### Three endings
<!-- figure: 2 -->

### Who notices?
<!-- figure: 3 -->

<!-- task: load-a-book -->

<!-- task: hello-undefined -->

## More than one {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: net-fetch -->
<!-- short -->

### The late answer
<!-- figure: 4 -->

<!-- task: two-at-once -->

### Tell a friend
A “no” is still an answer. Only silence is an error, and the program has to be ready for both.

Next puzzle: the same picture is asked for a thousand times a day. Does it have to cross the ocean every time?

## What happens on each line {#full-1}
<!-- locator: Full text -->

```js
const r = await fetch("/books/7")
if (!r.ok) return showProblem()
const book = await r.json()
show(book.title)
```

`fetch` sends the request and gives back a promise. `await` pauses this function until the promise is kept, while the rest of the page goes on working.

The answer object arrives with the status and the headers. The body can still be on its way, so reading it takes a second `await`. `r.json()` also parses it, and throws an error if it isn’t JSON.

`r.ok` is true for the codes 200 to 299. For 404 or 500 it’s false, but no error is thrown. `fetch` throws only if it gets no usable answer: no network, an unknown name, or a request the browser blocks.

## Several requests {#full-2}
<!-- locator: Full text -->

If two requests don’t need each other, start them together:

```js
const [w, n] = await Promise.all([
  load("/weather"),
  load("/news"),
])
```

Here `load` stands for a function that does the four lines above. Waiting then takes as long as the slowest one. If one of them throws, so does `Promise.all`. With `Promise.allSettled` you get a report for each.

`fetch` sets no limit to the waiting time by itself. You can add one: `fetch(url, { signal: AbortSignal.timeout(5000) })` gives up after 5 seconds.

The same kind of signal cancels an old search when the user types on.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) on MDN: sending data, checking the answer, cancelling.
- [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) on MDN, with its relatives.
