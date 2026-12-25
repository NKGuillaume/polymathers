---
slug: building-a-page
title: Building a page
objectives:
- Mark up content with elements that say what it is
- Predict which CSS rule wins
concepts:
- html-structure
- css-rules
exercises:
- key: html-structure-recall-1
  concept: html-structure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an HTML element describe?
  options:
  - text: What a part of the page is
    correct: true
  - text: What a part of the page looks like
    note: That is the job of CSS.
  - text: What a part of the page costs to load
    note: HTML says nothing about cost.
  reference_answer: 'A heading, a list, a link: the meaning, not the look.'
  difficulty: 1
- key: html-structure-recall-2
  concept: html-structure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the `alt` text of an image for?
  options:
  - text: It replaces the image if it cannot be seen
    correct: true
  - text: It is shown in small print below the image
    note: A visible caption has its own element, `figcaption`.
  - text: It gives a second address for the image
    note: The address is in `src`. The `alt` text is a description.
  reference_answer: It helps people who cannot see the picture, and everyone when it does not load.
  difficulty: 1
- key: html-structure-apply-1
  concept: html-structure
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A page uses `<div onclick="save()">Save</div>`. Some people cannot save. Who, and what is the fix?
  options:
  - text: Keyboard users; use a real `button`
    correct: true
  - text: Mouse users; add a second `onclick`
    note: Clicking with a mouse works here already.
  - text: Mobile users; make the `div` larger
    note: Size may help a little, but a tap works. The Tab key does not reach a `div`.
  reference_answer: A `button` can be reached and pressed with the keyboard, with no extra code.
  difficulty: 2
- key: css-rules-recall-1
  concept: css-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the selector `.price` pick?
  options:
  - text: All elements with the class `price`
    correct: true
  - text: The one element with the id `price`
    note: An id is picked with `#price`.
  - text: All elements that are called `<price>`
    note: A type is picked by its name with no dot.
  reference_answer: A dot means class.
  difficulty: 1
- key: css-rules-recall-2
  concept: css-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two rules with equal specificity set a different colour. Which one wins?
  options:
  - text: The one that comes later
    correct: true
  - text: The one that comes first
    note: Later rules replace earlier ones of the same weight.
  - text: Neither, so it is black
    note: There is always a winner.
  reference_answer: For equal weight, the order decides.
  difficulty: 1
- key: css-rules-apply-1
  concept: css-rules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The CSS has `#top { color: red; }` and, further down, `.big { color: blue; }`. What colour is `<p id="top"
    class="big">`?'
  options:
  - text: Red
    correct: true
  - text: Blue, since that rule comes later
    note: Order only counts if the specificity is equal.
  - text: A mix of the two, which is purple
    note: One rule wins. Colours are not mixed.
  reference_answer: An id is more specific than a class.
  difficulty: 2
- key: css-rules-connect-1
  concept: css-rules
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Someone makes a heading out of `<div class="big">`, since it "looks the same". What is lost?
  options:
  - text: 'The meaning: it is no longer a heading'
    correct: true
  - text: 'The colour: a `div` cannot have a colour'
    note: CSS can style any element.
  - text: 'The order: a `div` always goes to the end'
    note: It stays where it is written.
  reference_answer: CSS only changes the look. Screen readers and search engines need the element.
  difficulty: 3
- key: html-structure-do-1
  concept: html-structure
  kind: check
  dimension: application
  format: blanks
  prompt: 'Fill the gaps: a main heading, and a link that leads to the prices.'
  code: true
  text: |-
    <{{h1}}>Bakery</h1>
    <{{a}} {{href}}="/prices">See the prices</a>
  decoys:
  - src
  - p
  - link
  reference_answer: The closing tags show which element was opened. A link keeps its target in `href`.
  difficulty: 2
- key: html-structure-do-2
  concept: html-structure
  kind: check
  dimension: application
  format: order
  prompt: Put the lines in order to make a list with the heading above it. Milk comes before eggs.
  code: true
  items:
  - <h2>Shopping</h2>
  - <ul>
  - <li>Milk</li>
  - <li>Eggs</li>
  - </ul>
  reference_answer: The items lie inside the list, so `ul` opens before them and closes after them.
  difficulty: 2
- key: html-structure-solve-3
  concept: html-structure
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: People who use a screen reader cannot tell what the picture shows. Find the line to fix.
  code: true
  lines:
  - <h1>Our bread</h1>
  - <img src="loaf.jpg">
  - <p>Baked each morning.</p>
  wrong: 1
  fix: <img src="loaf.jpg" alt="A round loaf with seeds">
  decoys:
  - <img src="loaf.jpg" class="round-loaf">
  - <img src="loaf.jpg" alt="loaf.jpg">
  reference_answer: The `alt` text describes the picture. A class is not read out, and a file name says little.
  difficulty: 3
- key: css-rules-do-1
  concept: css-rules
  kind: check
  dimension: application
  format: blanks
  prompt: 'Fill the gaps: elements with the class `price` become green, and the element with the id `total` becomes
    bold.'
  code: true
  text: |-
    {{.price}} { {{color}}: green; }
    {{#total}} { {{font-weight}}: bold; }
  decoys:
  - price
  - total
  - text-size
  reference_answer: A dot for a class, and `#` for an id. Then the property, a colon and the value.
  difficulty: 2
- key: css-rules-do-2
  concept: css-rules
  kind: check
  dimension: application
  format: sort
  prompt: All these rules want to set the colour of `<p id="intro" class="note">`. How specific is each selector?
  groups:
    Strongest:
    - '`#intro`'
    Middle:
    - '`.note`'
    Weakest:
    - '`p`'
  reference_answer: An id beats a class, and a class beats a type.
  difficulty: 2
- key: css-rules-solve-3
  concept: css-rules
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The warning should be red, but it is black. The HTML is `<p class="warning">`. Find the line to fix.
  code: true
  lines:
  - 'p { color: black; }'
  - '#warning { color: red; }'
  - 'h1 { color: black; }'
  wrong: 1
  fix: '.warning { color: red; }'
  decoys:
  - 'warning { color: red; }'
  - 'p { color: inherit; }'
  reference_answer: The element has a class, so the selector needs a dot. The class then beats the rule for `p`.
  difficulty: 3
- key: html-structure-distinguish-1
  concept: html-structure
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A cafe builds its page. Link or button?
  groups:
    "Link: `a`":
    - Opens the page with the menu
    - Jumps to "Contact" lower down
    "Action: `button`":
    - Adds a coffee to the basket
    - Closes a pop-up
  replies:
  - piece: Opens the page with the menu
    note: It leads to another address.
  - piece: Jumps to "Contact" lower down
    note: It leads to a place, given by a fragment in `href`.
  - piece: Adds a coffee to the basket
    note: It does something and leads nowhere.
  - piece: Closes a pop-up
    note: It does something on this page. There is no address to go to.
  reference_answer: A link takes you somewhere. A button does something.
  difficulty: 3
- key: html-structure-transfer-1
  concept: html-structure
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A park's page has a list of maps. Build one list item that holds a link to `/north`, with a picture inside
    the link that a screen reader can describe. One line is not needed.
  code: true
  items:
  - <li>
  - <a href="/north">
  - <img src="north.png" alt="Map of the north trail">
  - </a>
  - </li>
  decoys:
  - <img src="north.png">
  replies:
  - piece: <img src="north.png">
    note: With no `alt` text, a screen reader cannot say where this picture link leads.
  reference_answer: The item holds the link, and the link holds the picture. Close them in the reverse order.
  difficulty: 3
- key: css-rules-distinguish-1
  concept: css-rules
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Each button on a page has a blue background. Which property does each wish need?
  text: |-
    More blue on all four sides of the text: {{padding}}
    More empty space between two buttons: {{margin}}
    A line around the edge of each button: {{border}}
  decoys:
  - width
  - color
  replies:
  - piece: width
    note: "`width` only changes how wide the content is. It adds no room above or below the text."
  - piece: color
    note: "`color` sets the colour of the text."
  reference_answer: "From inside to outside: content, `padding`, `border`, `margin`. The background reaches under the
    padding, not the margin."
  difficulty: 3
- key: css-rules-transfer-1
  concept: css-rules
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: "A bus company shows three ticket cards side by side. Each has `width: 100px`, 8 px of padding and a 2 px
    border on each side, no margin, and the default `box-sizing`. How many pixels wide are the three together, with
    no gaps?"
  answer: 360
  tolerance: 0
  unit: px
  reference_answer: Each card is $100 + 2 \times 8 + 2 \times 2 = 120$ px, and three make 360 px.
  difficulty: 3
---

## Labels on the boxes {#html-structure}
<!-- locator: Idea 1 -->
<!-- concept: html-structure -->
<!-- level: beginner -->

You are moving house. You put a label on each box: "kitchen", "books", "lamp". A label does not say how a box looks. It says what is in it.

**HTML** puts labels on the parts of a page. "This is a heading." "This is a paragraph." "This is a link."

A label opens before the content and closes after it: `<p>Hello</p>`.

Boxes can lie inside boxes. A list holds items, and an item can hold a link.

<!-- level: intermediate -->

An **element** has an opening tag, content and a closing tag. **Attributes** add details:

```html
<h1>Bakery</h1>
<p>We open at <strong>7</strong>.</p>
<a href="/prices">See the prices</a>
<img src="bread.jpg" alt="A round loaf">
```

- `href` says where a link leads.
- `alt` describes the picture, for people who cannot see it and for when it does not load.
- `img` has no content, so it has no closing tag.

Close elements in the reverse order: `<p><strong>hot</strong></p>`.

Pick the element by its *meaning*: `button` for an action, `a` for a link, `h1` to `h6` for headings, `nav` for the menu.

<!-- level: advanced -->

This is called **semantic HTML**, and it is more than style. A real `button` can be reached with the Tab key, reacts to Enter and Space, and is announced as a button by a screen reader. A `div` with a click handler does none of this until you rebuild it by hand.

Browsers never refuse bad HTML. They repair it by fixed rules, which are part of the standard. So a missing closing tag gives no error, but may put half the page inside a link. Check with a validator.

Heading levels should follow the outline of the page, not the size of the text. Many people who use screen readers move from heading to heading.


## Dress code {#css-rules}
<!-- locator: Idea 2 -->
<!-- concept: css-rules -->
<!-- level: beginner -->

A school makes a rule: "All pupils wear blue." Then another one: "The choir wears white." And a third: "Mia wears red today."

Mia sings in the choir. What does Mia wear? Red. The rule that speaks about just one person beats the more general ones.

**CSS** says how a page looks, with rules like these. A rule picks some elements, and says: this colour, this size. If two rules disagree, the more exact one wins.

<!-- level: intermediate -->

A rule has a **selector** and **declarations**:

```css
p { color: black; }
.note { color: green; }
#intro { color: blue; }
```

- `p` picks all elements of a type.
- `.note` picks all with `class="note"`.
- `#intro` picks the one with `id="intro"`.

If rules conflict, **specificity** decides: an id beats any number of classes, and a class beats any number of types. If they are equal, the rule that comes *later* wins.

Every element is also a box: content, then `padding`, then `border`, then `margin`. Some properties, such as `color`, are **inherited** from the parent.

<!-- level: advanced -->

Specificity is only one step in the **cascade**. Before it come the origin of the rule and `!important`. Reaching for `!important` ends one argument and starts a longer one, since only another `!important` can beat it. Many teams use single classes nearly everywhere, so that order alone decides.

By default, `width` covers the content only. A box with `width: 200px`, 20 px of padding and a 1 px border on each side is 242 px wide. `box-sizing: border-box` makes the width include padding and border.

For layout, `flex` arranges things along one line, and `grid` in rows and columns. Let widths follow the screen, and add media queries where the design breaks.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Structuring content with HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content), on MDN.
- [Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity), on MDN.
