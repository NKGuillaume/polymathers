---
slug: talking-to-servers
title: Talking to servers
objectives:
- Read and write JSON
- Fetch data and handle failure
concepts:
- web-apis-and-json
- async-fetch
exercises:
- key: web-apis-and-json-recall-1
  concept: web-apis-and-json
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is JSON?
  options:
  - text: A text format for data
    correct: true
  - text: A language for programs
    note: It holds data only. It cannot do anything.
  - text: A database on a server
    note: Data may come from a database, but JSON is just how it is written.
  reference_answer: It is text, with objects, arrays and simple values.
  difficulty: 1
- key: web-apis-and-json-recall-2
  concept: web-apis-and-json
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `JSON.parse` do?
  options:
  - text: It turns JSON text into an object
    correct: true
  - text: It turns an object into JSON text
    note: That is `JSON.stringify`.
  - text: It sends JSON text to the server
    note: Sending is done with `fetch`.
  reference_answer: Text in, object out.
  difficulty: 1
- key: web-apis-and-json-apply-1
  concept: web-apis-and-json
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which of these is valid JSON?
  options:
  - text: '`{"name": "Ana", "age": 30}`'
    correct: true
  - text: '`{name: "Ana", age: 30}`'
    note: This is fine in JavaScript, but JSON needs quotes around the names.
  - text: '`{''name'': ''Ana'', ''age'': 30}`'
    note: JSON accepts double quotes only.
  reference_answer: Names and strings stand in double quotes, and numbers have none.
  difficulty: 2
- key: async-fetch-recall-1
  concept: async-fetch
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `fetch` return?
  options:
  - text: A promise for the response
    correct: true
  - text: The data, as a finished object
    note: The data has not arrived at that moment.
  - text: The status code, as a number
    note: This is a part of the response, once it is there.
  reference_answer: Use `await` to get the response when it comes.
  difficulty: 1
- key: async-fetch-recall-2
  concept: async-fetch
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A server answers with 404. What does `fetch` do?
  options:
  - text: It gives a response with `ok` set to false
    correct: true
  - text: It throws an error, as with no network
    note: It throws only if there is no answer at all.
  - text: It asks again until the page is found
    note: It sends one request, and does not repeat it.
  reference_answer: That is why you have to check `response.ok` yourself.
  difficulty: 1
- key: async-fetch-apply-1
  concept: async-fetch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page needs the weather (2 seconds) and the news (3 seconds). They do not depend on each other. How long
    does it take with `Promise.all`?
  answer: 3
  tolerance: 0
  unit: seconds
  reference_answer: Both run at the same time, so the slower one decides. One after the other, it would be 5 seconds.
  difficulty: 2
- key: async-fetch-connect-1
  concept: async-fetch
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '`await response.json()` fails with "Unexpected token ''<''". What did the server most likely send?'
  options:
  - text: An HTML page, perhaps an error page
    correct: true
  - text: A JSON object with a missing field
    note: A missing field is still valid JSON, and is parsed without an error.
  - text: A JSON object with too many fields
    note: The number of fields does not matter.
  reference_answer: '`<` is how HTML begins. Look at the status and the `Content-Type` before you parse.'
  difficulty: 3
- key: web-apis-and-json-do-1
  concept: web-apis-and-json
  kind: check
  dimension: application
  format: sort
  prompt: Is it valid JSON?
  groups:
    Valid:
    - '`{"open": true}`'
    - '`[1, 2, 3]`'
    Not valid:
    - '`{open: true}`'
    - '`{''open'': true}`'
    - '`[1, 2, 3,]`'
  reference_answer: Names in double quotes, and no comma after the last item.
  difficulty: 2
- key: web-apis-and-json-do-2
  concept: web-apis-and-json
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the program prints Oslo.
  code: true
  text: |-
    const text = '{"cities": ["Rome", "Oslo"]}';
    const data = JSON.{{parse}}(text);
    console.log(data.{{cities}}[{{1}}]);
  decoys:
  - stringify
  - text
  - '2'
  reference_answer: Text becomes an object. The list starts at 0, so Oslo has the number 1.
  difficulty: 2
- key: web-apis-and-json-solve-3
  concept: web-apis-and-json
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The program should print 2, the number of tags, but it prints 13. Find the line to fix.
  code: true
  lines:
  - const body = '["new","red"]';
  - const tags = body;
  - console.log(tags.length);
  wrong: 1
  fix: const tags = JSON.parse(body);
  decoys:
  - const tags = JSON.stringify(body);
  - const tags = [body];
  reference_answer: Until it is parsed, JSON is only text, and `length` counts its characters.
  difficulty: 3
- key: async-fetch-do-1
  concept: async-fetch
  kind: check
  dimension: application
  format: order
  prompt: Put the lines in order. The function loads a book, and stops with an error if the server says no.
  code: true
  items:
  - async function load(url) {
  - const response = await fetch(url);
  - if (!response.ok) throw new Error("failed");
  - const book = await response.json();
  - return book; }
  reference_answer: Ask, check the status, read the body, hand it back.
  difficulty: 2
- key: async-fetch-do-2
  concept: async-fetch
  kind: check
  dimension: application
  format: sort
  prompt: What does `fetch` do in each case?
  groups:
    Gives a response:
    - The server answers 200
    - The server answers 404
    - The server answers 500
    Throws an error:
    - There is no network
  reference_answer: Any answer counts as an answer, also a bad one. So check `response.ok`.
  difficulty: 2
- key: async-fetch-solve-3
  concept: async-fetch
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two things are loaded at the same time. Fill the gaps so that the program prints "sun rain".
  code: true
  text: |-
    async function get(word) { return word; }
    async function main() {
        const [a, b] = {{await}} Promise.{{all}}([get("sun"), get("rain")]);
        console.log(a, {{b}});
    }
    main();
  decoys:
  - async
  - get
  - word
  reference_answer: '`Promise.all` waits for both, and gives the results in the order in which you listed them.'
  difficulty: 3
- key: web-apis-and-json-distinguish-1
  concept: web-apis-and-json
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The data is stored and sent as JSON. Which call does each job need?
  groups:
    "`JSON.parse`":
    - Get the fields of a reply text
    - Read settings from a saved file
    "`JSON.stringify`":
    - Fill the body of a `POST`
    - Turn a shopping cart into text
  replies:
  - piece: Get the fields of a reply text
    note: You have text and want an object.
  - piece: Read settings from a saved file
    note: A file holds text. The program wants objects.
  - piece: Fill the body of a `POST`
    note: You have an object, and a request body carries text.
  - piece: Turn a shopping cart into text
    note: Object in, text out.
  reference_answer: "`parse` reads text into an object. `stringify` writes an object as text."
  difficulty: 3
- key: web-apis-and-json-transfer-1
  concept: web-apis-and-json
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A parcel tracker should print order number 9007199254740993, but the last digit comes out as 2. The server
    can change what it sends. Fix the line.
  code: true
  lines:
  - "const body = '{\"order\": 9007199254740993}';"
  - const data = JSON.parse(body);
  - console.log(String(data.order));
  wrong: 0
  fix: "const body = '{\"order\": \"9007199254740993\"}';"
  decoys:
  - "const body = '{\"order\": 9007199254740993.0}';"
  - "const body = '{order: 9007199254740993}';"
  replies:
  - piece: "const body = '{\"order\": 9007199254740993.0}';"
    note: It is still a number, and too large to be held exactly.
  - piece: "const body = '{order: 9007199254740993}';"
    note: Without quotes around the name this is not JSON, and `parse` throws an error.
  reference_answer: JavaScript numbers are exact only up to $2^{53} - 1$. Send long ids as strings.
  difficulty: 3
- key: async-fetch-distinguish-1
  concept: async-fetch
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The server answers with JSON. What does each name hold?
  code: true
  text: |-
    const a = fetch(url);
    const b = await fetch(url);
    const c = await b.json();

    a holds {{a promise}}
    b holds {{a response}}
    c holds {{parsed data}}
  decoys:
  - JSON text
  - a status number
  replies:
  - piece: JSON text
    note: "`json()` reads the text and also parses it. `response.text()` would give the text."
  - piece: a status number
    note: "The number is only one part of the response: `b.status`."
  reference_answer: Without `await` you hold the promise. `await fetch` gives the response, and `await json()` the data.
  difficulty: 3
- key: async-fetch-transfer-1
  concept: async-fetch
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A travel app logs the user in, which takes 1 second. Then it needs the trips (4 seconds) and the messages
    (2 seconds). Both need the log-in, but not each other. How long does it all take at best?
  answer: 5
  tolerance: 0
  unit: seconds
  reference_answer: "The log-in comes first: 1 second. Then both run side by side, and the slower one takes 4 seconds."
  difficulty: 3
---

## A form that machines can read {#web-apis-and-json}
<!-- locator: Idea 1 -->
<!-- concept: web-apis-and-json -->
<!-- level: beginner -->

A weather site shows you a sun and a nice font. A program cannot do much with that. It wants the facts: city, temperature.

So many servers have a second door, for programs. Behind it there is no pretty page, only data. This door is called an **API**.

The data mostly comes as **JSON**. It is plain text with names and values:

`{"city": "Oslo", "temperature": 4}`

People can read it, and every programming language can read it too.

<!-- level: intermediate -->

**JSON** has objects `{}`, arrays `[]`, strings, numbers, `true`, `false` and `null`. It is stricter than JavaScript: names and strings need *double* quotes, and there are no comments and no comma after the last item.

```js
const text = '{"city": "Oslo", "days": [4, 6]}';
const data = JSON.parse(text);
console.log(data.days[1]); // 6
console.log(JSON.stringify({ ok: true })); // {"ok":true}
```

`parse` turns text into an object, and `stringify` turns an object into text.

A typical **REST** API gives each thing an address, and uses HTTP methods on it: `GET /books/7` reads book 7, and `POST /books` adds one.

<!-- level: advanced -->

JSON has no type for dates. The custom is a string such as `"2025-03-01T09:00:00Z"`, and both sides must know that it is one. Large whole numbers are a trap as well. JavaScript numbers are exact only up to 2^53 - 1, so long ids are best sent as strings.

`JSON.stringify` drops fields that are `undefined`, and turns `NaN` into `null`, both without a word.

Never trust the shape of what arrives. Check it at the border of your program, and work with checked data inside. And when you publish an API, adding a field is usually harmless, but renaming or removing one breaks programs that you do not know.


## Order, and get a buzzer {#async-fetch}
<!-- locator: Idea 2 -->
<!-- concept: async-fetch -->
<!-- level: beginner -->

In some cafés you order, and you get a buzzer. Your coffee is not ready yet. But you need not stand at the counter. You sit down and talk. When it buzzes, you fetch the coffee.

A page that asks a server gets such a buzzer. It is called a **promise**. The page stays alive while the answer is on its way.

And what if the coffee machine breaks? Then the buzzer goes off too, with bad news. A good program is ready for both.

<!-- level: intermediate -->

`fetch` returns a **promise**. In an `async` function, `await` waits for the result, without blocking the page.

```js
async function loadBook(id) {
  const response = await fetch("/api/books/" + id);
  if (!response.ok) {
    throw new Error("Status " + response.status);
  }
  return await response.json();
}
```

There are two steps: first the status and headers arrive, then the body.

The check of `response.ok` is needed: `fetch` fails only when *no* answer comes, for example without a network. A `404` or `500` counts as an answer. Catch both kinds with `try` and `catch`, and show the user a message.

<!-- level: advanced -->

Two requests that do not depend on each other should run side by side. `await a(); await b();` takes the sum of both times. `await Promise.all([a(), b()])` takes the time of the slower one.

Answers can overtake each other. If you type "ca" and then "cat", the answer for "ca" may arrive last, and replace the right one. Cancel the old request with an `AbortController`, or ignore answers that are out of date.

`fetch` has no short time limit of its own. Set one with `AbortSignal.timeout(5000)`. And a page may normally read only answers from its own origin. Other servers must allow it with **CORS** headers.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON), on MDN.
- [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), on MDN.
