---
slug: pages-that-react
title: Pages that react
objectives:
- Change a page with JavaScript
- Run a function when something happens
concepts:
- dom-manipulation
- event-listeners
exercises:
- key: dom-manipulation-recall-1
  concept: dom-manipulation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the DOM?
  options:
  - text: The page as a tree of objects in memory
    correct: true
  - text: The HTML file as it lies on the server
    note: The DOM is built from it, and can then change.
  - text: The part of the page that sets the colours
    note: That is CSS.
  reference_answer: Scripts work with these objects, not with the file.
  difficulty: 1
- key: dom-manipulation-recall-2
  concept: dom-manipulation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `document.querySelector(".item")` give?
  options:
  - text: The first element with that class
    correct: true
  - text: A list of all with that class
    note: That is `querySelectorAll`.
  - text: The text inside of that class
    note: It gives the element. The text is in its `textContent`.
  reference_answer: One element, or `null` if there is none.
  difficulty: 1
- key: dom-manipulation-apply-1
  concept: dom-manipulation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A script stops with "cannot set properties of null". The element is in the HTML file. What is the best
    repair?
  options:
  - text: Load the script with `defer`
    correct: true
  - text: Give the element a second id
    note: The id is fine. The element did not exist yet when the script ran.
  - text: Run the script twice in a row
    note: Both would run too early.
  reference_answer: With `defer`, the script runs after the whole page has been read.
  difficulty: 2
- key: event-listeners-recall-1
  concept: event-listeners
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a function passed to `addEventListener` run?
  options:
  - text: Each time the event happens
    correct: true
  - text: Once, as soon as the page loads
    note: It is only registered then.
  - text: Once, on the very first event
    note: 'This is so only if you ask for `{ once: true }`.'
  reference_answer: The browser calls it, as often as the event comes.
  difficulty: 1
- key: event-listeners-recall-2
  concept: event-listeners
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `event.preventDefault()` do in the listener for a form?
  options:
  - text: It stops the browser from sending the form
    correct: true
  - text: It stops the user from typing in the form
    note: Typing is not affected.
  - text: It fills in the default values of the form
    note: The word "default" here means the browser's normal action.
  reference_answer: Then your own code can check the data and send it without a new page.
  difficulty: 1
- key: event-listeners-apply-1
  concept: event-listeners
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '`button.addEventListener("click", save())` saves once when the page loads, and never on a click. Why?'
  options:
  - text: The brackets call the function at once
    correct: true
  - text: The word "click" has to be in capitals
    note: Event names are written in small letters.
  - text: The button can save only one time
    note: Nothing limits it. The listener was just never set.
  reference_answer: Pass `save` without brackets. The browser will call it.
  difficulty: 2
- key: event-listeners-connect-1
  concept: event-listeners
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A to-do list gets new items while the page is open. Clicks on the old items work, and clicks on new ones
    do not. What is a good solution?
  options:
  - text: One listener on the list itself
    correct: true
  - text: One more listener on the first item
    note: The new items would still have none.
  - text: A larger font for all the new items
    note: Clicks do not depend on the size of the text.
  reference_answer: Clicks bubble up to the list, whatever items it holds at the time.
  difficulty: 3
- key: dom-manipulation-do-1
  concept: dom-manipulation
  kind: check
  dimension: application
  format: blanks
  prompt: The page holds `<p id="total">0</p>`. Fill the gaps so that it shows 25.
  code: true
  text: |-
    const total = document.{{querySelector}}("{{#total}}");
    total.{{textContent}} = "25";
  decoys:
  - .total
  - getText
  - createElement
  reference_answer: Find the element with a CSS selector, then set its text.
  difficulty: 2
- key: dom-manipulation-do-2
  concept: dom-manipulation
  kind: check
  dimension: application
  format: order
  prompt: The page has a heading and a field for a name. Put the lines in order so that the heading greets the person
    by name.
  code: true
  items:
  - const field = document.querySelector("input");
  - const name = field.value.trim();
  - const greeting = "Hello, " + name;
  - document.querySelector("h1").textContent = greeting;
  reference_answer: Find the field, read it, build the text, and write it into the page. Each line needs the one
    before.
  difficulty: 2
- key: dom-manipulation-solve-3
  concept: dom-manipulation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: All the prices should turn green, but only the first one does. Find the line to fix.
  code: true
  lines:
  - const prices = [document.querySelector(".price")];
  - for (const p of prices) {
  - '    p.classList.add("green");'
  - '}'
  wrong: 0
  fix: const prices = document.querySelectorAll(".price");
  decoys:
  - const prices = [document.querySelector("#price")];
  - const prices = document.createElement(".price");
  reference_answer: '`querySelector` stops at the first match. `querySelectorAll` gives all of them.'
  difficulty: 3
- key: event-listeners-do-1
  concept: event-listeners
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that `save` runs at each click on the button.
  code: true
  text: |-
    const button = document.querySelector("button");
    button.{{addEventListener}}("{{click}}", {{save}});
  decoys:
  - save()
  - querySelector
  - defer
  reference_answer: The function is handed over without brackets. The browser calls it later.
  difficulty: 2
- key: event-listeners-do-2
  concept: event-listeners
  kind: check
  dimension: application
  format: order
  prompt: A user types a name and clicks "Send". Put the events in order. The page checks the form by script.
  items:
  - The script registers a listener for the form
  - The user clicks "Send"
  - The browser calls the listener
  - The listener stops the browser's own sending
  - The script checks the name and sends it
  reference_answer: The listener has to be there before the click. It stops the default action first, and then does
    its own work.
  difficulty: 2
- key: event-listeners-solve-3
  concept: event-listeners
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The counter should grow by one with each click, but it always shows 1. Find the line to fix.
  code: true
  lines:
  - const button = document.querySelector("button");
  - let clicks = 0;
  - button.addEventListener("click", () => {
  - '    const now = 0 + 1; button.textContent = now;'
  - '});'
  wrong: 3
  fix: '    clicks = clicks + 1; button.textContent = clicks;'
  decoys:
  - '    let clicks = 1; button.textContent = clicks;'
  - '    button.textContent = clicks + 1;'
  reference_answer: The count has to live outside the function, and each click must change it. `clicks + 1` alone
    shows a sum, but stores nothing.
  difficulty: 3
- key: dom-manipulation-distinguish-1
  concept: dom-manipulation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A script has changed a page. No script removes anything. Where can you find each thing?
  groups:
    Source and inspector:
    - A `<h1>` typed in the HTML file
    - An `alt` text typed in the HTML file
    Inspector only:
    - An `li` from `createElement`, appended
    - A class added with `classList.add`
  replies:
  - piece: A `<h1>` typed in the HTML file
    note: It was sent in the file, and the browser built it into the DOM.
  - piece: An `alt` text typed in the HTML file
    note: It was sent in the file, and the browser built it into the DOM.
  - piece: An `li` from `createElement`, appended
    note: It was made in the browser. The file that was sent has no such line.
  - piece: A class added with `classList.add`
    note: The script changed the object in memory, not the file.
  reference_answer: '"View source" shows the file as it was sent. The inspector shows the DOM as it is now.'
  difficulty: 3
- key: dom-manipulation-transfer-1
  concept: dom-manipulation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A screen at a clinic lists waiting tickets in `<ul class="queue">`. Fill the gaps to add ticket 42 at the end.
  code: true
  text: |-
    const item = document.{{createElement}}("li");
    item.{{textContent}} = "42";
    document.querySelector("{{.queue}}").{{append}}(item);
  decoys:
  - querySelector
  - "#queue"
  - href
  replies:
  - piece: querySelector
    note: This looks for an element that is already there. The new item does not exist yet.
  - piece: "#queue"
    note: "`#` picks by id, and this list has a class."
  - piece: href
    note: "`href` is where a link leads. A list item shows its text."
  reference_answer: Make the element, give it its text, find the list and append.
  difficulty: 3
- key: event-listeners-distinguish-1
  concept: event-listeners
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: One listener sits on the list `<ul><li>Soup</li></ul>`. A user clicks on Soup. What does the listener see?
  code: true
  text: |-
    event.target.tagName         is  {{"LI"}}
    event.currentTarget.tagName  is  {{"UL"}}
  decoys:
  - '"BODY"'
  - "null"
  replies:
  - piece: '"BODY"'
    note: The click may travel on up to the body, but neither value points there in this listener.
  - piece: "null"
    note: Both are set while the listener runs.
  reference_answer: "`target` is where the event happened. `currentTarget` is the element whose listener is running."
  difficulty: 3
- key: event-listeners-transfer-1
  concept: event-listeners
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A notes app saves a draft only after no key has been pressed for 2 seconds (debouncing). Keys are pressed
    at 0, 1, 4, 5, 6 and 9 seconds, and then no more. How many times does it save?
  answer: 3
  tolerance: 0
  unit: saves
  reference_answer: The pauses of 2 seconds or more come after the keys at 1, 6 and 9. It saves at 3, 8 and 11 seconds.
  difficulty: 3
---

## A page that you can move around {#dom-manipulation}
<!-- locator: Idea 1 -->
<!-- concept: dom-manipulation -->
<!-- level: beginner -->

An HTML file is like a plan for a room. The browser reads the plan and builds the room.

From now on you live in the room, not in the plan. You can move a chair, or put up a picture. The plan on paper stays as it was.

**JavaScript** is the language that can move things in this room. It says: "Find the box with the total. Write 25 in it."

The room is called the **DOM**. Change the DOM, and you see it at once on the screen.

<!-- level: intermediate -->

The **DOM** (Document Object Model) is a tree of objects. Each element is a node with a parent and children.

```html
<p id="total">0</p>
```

```js
const total = document.querySelector("#total");
total.textContent = "25";
total.classList.add("ready");
```

- `querySelector` takes a CSS selector and gives the *first* match, or `null`.
- `querySelectorAll` gives all of them.
- `document.createElement("li")` makes a new element, and `list.append(item)` puts it into the page.

If you use the result while it is `null`, you get an error. The usual cause: the script ran before that part of the page existed. Load it with `<script src="app.js" defer>`.

<!-- level: advanced -->

"View source" shows the file as it was sent. The inspector shows the DOM as it is now. With many modern sites the two have little in common, since scripts build the page.

Changing the DOM can be costly. If you write a style and then read a size, the browser has to calculate the layout at once. In a loop this is called layout thrashing. Read everything first, then write.

Libraries such as React let you describe the page you want for the present data, and then work out the changes. It is the DOM all the same. The gain is less about speed than about not having to keep page and data in step by hand.


## Do not call us, we call you {#event-listeners}
<!-- locator: Idea 2 -->
<!-- concept: event-listeners -->
<!-- level: beginner -->

You leave your number at the garage: "Call me when the car is ready." Then you go home. You do not stand there and ask every minute.

A page does the same. You tell the browser: "*When* somebody clicks this button, run this function." Then the program goes on, or simply rests.

The click is an **event**. Typing, scrolling and sending a form are events too.

Be careful: you leave your number. You do not call yourself right now!

<!-- level: intermediate -->

`addEventListener` takes the name of the event and a function:

```js
let count = 0;
const button = document.querySelector("#more");
button.addEventListener("click", () => {
  count = count + 1;
  button.textContent = "Clicked " + count;
});
```

You pass the function *itself*. `addEventListener("click", save)` is right. With `save()`, the function runs at once, and its result is passed instead.

The function can take the **event object**. `event.target` is the element where it happened. `event.preventDefault()` stops the browser's own action, such as sending a form and loading a new page.

<!-- level: advanced -->

An event travels. After the target, it **bubbles** up through all the parents. So one listener on a list can serve a thousand items, even those added later. This is **event delegation**: look at `event.target.closest("li")` to see which item it was.

JavaScript in a page runs on one main thread. While a listener works, the page can neither draw nor react. Keep listeners short, and move long calculations to a worker or cut them into pieces.

Some events come very often: `scroll`, `input`. **Debouncing** waits until they pause, for example 300 ms after the last key, before it starts a search.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [DOM scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting), on MDN.
- [Introduction to events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events), on MDN.
