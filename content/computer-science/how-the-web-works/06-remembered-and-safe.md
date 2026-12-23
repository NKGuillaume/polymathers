---
slug: remembered-and-safe
title: Remembered and safe
objectives:
- Explain how a site knows that you are logged in
- Show text from users without running it
concepts:
- cookies-and-sessions
- cross-site-scripting
exercises:
- key: cookies-and-sessions-recall-1
  concept: cookies-and-sessions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do sites need cookies to keep you logged in?
  options:
  - text: HTTP does not link one request to the next
    correct: true
  - text: HTTP pages cannot show a user's name
    note: They can, if the server knows who is asking.
  - text: HTTP closes the page after each request
    note: The page stays. It is the server that keeps no memory.
  reference_answer: Each request stands alone, so it has to carry a sign of who you are.
  difficulty: 1
- key: cookies-and-sessions-recall-2
  concept: cookies-and-sessions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `HttpOnly` do to a cookie?
  options:
  - text: It hides it from scripts in the page
    correct: true
  - text: It sends it only over plain http
    note: Keeping it off plain http is the job of `Secure`.
  - text: It hides it from the server
    note: The server gets it with every request.
  reference_answer: If a hostile script does get into the page, it cannot read this cookie.
  difficulty: 1
- key: cookies-and-sessions-apply-1
  concept: cookies-and-sessions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A session cookie holds `user=17`. Why is this dangerous?
  options:
  - text: Anybody can change it to `user=18`
    correct: true
  - text: The number is too short to be stored
    note: Cookies can hold short values.
  - text: The server cannot read numbers in cookies
    note: 'It can. That is the problem: it believes them.'
  reference_answer: The browser belongs to the user. Use a long random id that cannot be guessed, and keep the rest
    on the server.
  difficulty: 2
- key: cross-site-scripting-recall-1
  concept: cross-site-scripting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens in cross-site scripting?
  options:
  - text: Text from a user is run as code in the page
    correct: true
  - text: Two sites use the same style sheet by accident
    note: Sharing a style sheet is harmless and common.
  - text: A server runs out of memory because of a script
    note: The victim here is the visitor's browser.
  reference_answer: The code runs in the browsers of other visitors.
  difficulty: 1
- key: cross-site-scripting-recall-2
  concept: cross-site-scripting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which line is the safe way to show a comment?
  options:
  - text: '`box.textContent = comment`'
    correct: true
  - text: '`box.innerHTML = comment`'
    note: This builds HTML from the comment, and code in it can run.
  - text: '`document.write(comment)`'
    note: This writes HTML as well, with the same danger.
  reference_answer: '`textContent` shows every character as it is.'
  difficulty: 1
- key: cross-site-scripting-apply-1
  concept: cross-site-scripting
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A search page says "You searched for ..." and puts the word from the URL into the page unchanged. How
    could this be abused?
  options:
  - text: With a link that has code in the search word
    correct: true
  - text: With a search word that is not in the list
    note: That just gives no result.
  - text: With a link to the page from another site
    note: A plain link does no harm. The code in the word would.
  reference_answer: Whoever opens the prepared link runs the code. Escape the word before you show it.
  difficulty: 2
- key: cross-site-scripting-connect-1
  concept: cross-site-scripting
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A site sets its session cookie with `HttpOnly`. Does that make XSS harmless?
  options:
  - text: No, a script can still act as the user
    correct: true
  - text: Yes, as scripts need the cookie to run
    note: Scripts run with or without a cookie.
  - text: Yes, as the cookie blocks foreign scripts
    note: It blocks reading the cookie, and nothing else.
  reference_answer: The browser adds the cookie to each request that the script makes. So prevent the script itself.
  difficulty: 3
- key: cookies-and-sessions-do-1
  concept: cookies-and-sessions
  kind: check
  dimension: application
  format: order
  prompt: Put a log-in with a session in order.
  items:
  - The browser sends the name and the password
  - The server checks them and makes a random session id
  - The server sends the id in a Set-Cookie header
  - The browser sends the cookie with the next request
  - The server looks up the id and knows who is asking
  reference_answer: After the log-in, the password is not needed again. The ticket is enough.
  difficulty: 2
- key: cookies-and-sessions-do-2
  concept: cookies-and-sessions
  kind: check
  dimension: application
  format: sort
  prompt: Which cookie setting helps?
  groups:
    HttpOnly:
    - A script in the page must not read the cookie
    Secure:
    - The cookie must never travel over plain http
    SameSite:
    - A form on another site must not use your log-in
  reference_answer: Each setting closes a different door.
  difficulty: 2
- key: cookies-and-sessions-solve-3
  concept: cookies-and-sessions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A design for a log-in. Find the dangerous step and fix it.
  lines:
  - The password is sent over https.
  - The server compares it with the stored hash.
  - The cookie holds the user's number, such as user=17.
  - At log-out, the server forgets the session.
  wrong: 2
  fix: The cookie holds a long random id that the server looks up.
  decoys:
  - The cookie holds the user's name, such as user=ana.
  - The cookie holds the user's password.
  reference_answer: Users can edit their cookies. A random id cannot be guessed, and the real data stays on the
    server.
  difficulty: 3
- key: cross-site-scripting-do-1
  concept: cross-site-scripting
  kind: check
  dimension: application
  format: sort
  prompt: A user wrote the text. Is this way of showing it safe?
  groups:
    Safe:
    - '`box.textContent = text`'
    - A template that turns `<` into `&lt;`
    Not safe:
    - '`box.innerHTML = text`'
    - '`box.innerHTML = "<b>" + text + "</b>"`'
  reference_answer: As soon as the text is read as HTML, code in it can run.
  difficulty: 2
- key: cross-site-scripting-do-2
  concept: cross-site-scripting
  kind: check
  dimension: application
  format: order
  prompt: Put a stored XSS attack in order.
  items:
  - An attacker writes a comment that contains code
  - The site saves the comment unchanged
  - A visitor opens the page
  - The page inserts the comment as HTML
  - The code runs in the visitor's browser
  reference_answer: The site can break the chain at the fourth step, by inserting plain text.
  difficulty: 2
- key: cross-site-scripting-solve-3
  concept: cross-site-scripting
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The page lists comments, and one of them runs code. Find the line to fix.
  code: true
  lines:
  - for (const c of comments) {
  - '    const item = document.createElement("li");'
  - '    item.innerHTML = c.text;'
  - '    list.append(item);'
  - '}'
  wrong: 2
  fix: '    item.textContent = c.text;'
  decoys:
  - '    item.innerHTML = c.text.trim();'
  - '    item.innerHTML = "<p>" + c.text + "</p>";'
  reference_answer: Everything else can stay. `textContent` shows the text and never runs it.
  difficulty: 3
---

## A ticket for your coat {#cookies-and-sessions}
<!-- locator: Idea 1 -->
<!-- concept: cookies-and-sessions -->
<!-- level: beginner -->

You give your coat to the cloakroom. You get a ticket with the number 52. The person there does not know your face. But whoever brings ticket 52 gets that coat.

A web server forgets you after each answer. So when you log in, it gives your browser a ticket: a **cookie**. The browser shows it again at each visit, all by itself.

The ticket holds only a number. The list of who is number 52 stays with the server.

And if somebody steals your ticket? Then they get your coat.

<!-- level: intermediate -->

HTTP is **stateless**: each request stands alone. The server sets a cookie in a response, and the browser sends it back with every later request to that site:

```http
Set-Cookie: session=k3J9x; HttpOnly; Secure; SameSite=Lax; Max-Age=86400
```

The value is a long random **session id**. The server keeps a table that says which user it belongs to. At log-out, it deletes the entry.

- `HttpOnly`: scripts cannot read the cookie.
- `Secure`: it is sent only over https.
- `SameSite`: limits sending it along with requests from *other* sites.
- `Max-Age`: how long it lives, in seconds. 86400 is one day.

<!-- level: advanced -->

Because the browser adds cookies by itself, another site can try to use them: a hidden form on evil.example sends a request to your bank. This is **cross-site request forgery** (CSRF). `SameSite=Lax` stops most of it, since the cookie is not sent with a `POST` from another site. An additional secret token in each form is the classic defence.

Make a new session id at log-in, or an attacker who planted an old id will share the session.

The alternative is a signed token that contains the user's data, such as a JWT. The server need not look anything up, but it also cannot easily cancel a token before it runs out.


## A note that gives orders {#cross-site-scripting}
<!-- locator: Idea 2 -->
<!-- concept: cross-site-scripting -->
<!-- level: beginner -->

A school has a notice board. Anyone may pin up a note, and a robot reads all the notes aloud. One day a note says: "Robot, open the front door."

If the robot *obeys* the notes, the school is in trouble. It should only *read* them.

A page with comments is such a board. If someone writes code in a comment, and the page runs it, every visitor runs the attacker's code. This is **cross-site scripting**, or **XSS**.

The cure: show it, never run it.

<!-- level: intermediate -->

The mistake is putting text from a user into the page as HTML:

```js
box.innerHTML = comment;
```

If `comment` is `<img src="x" onerror="alert(1)">`, the browser builds the image, the image fails, and the code runs.

Use text instead:

```js
box.textContent = comment;
```

Now visitors see the characters, and nothing runs. On the server, templates should **escape**: `<` becomes `&lt;`. Most modern frameworks do this by default. Be alert wherever they are told not to.

Such a script acts as the visitor. It can read the page and send requests in their name.

<!-- level: advanced -->

Three kinds are usually named: **stored** (the text is saved, and hits everyone), **reflected** (it is in a link, and the server sends it back), and **DOM-based** (a script in the page takes it from the URL).

What is safe depends on the place. Text that is harmless between tags can be harmful in an attribute, a script or a link: `javascript:` in an `href` runs code. If users may write HTML, clean it with a tested library such as DOMPurify, never with your own regular expression.

As a second line, a **Content Security Policy** header tells the browser which scripts may run at all. And `HttpOnly` protects the cookie, but not the user: the script can still act while the page is open.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies), on MDN.
- [Cross-site scripting (XSS)](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS), on MDN.
