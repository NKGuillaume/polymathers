---
slug: finding-a-site
title: Finding a site
objectives:
- Take a URL apart
- Explain how a name leads to a computer
concepts:
- urls
- domain-name-system
exercises:
- key: urls-recall-1
  concept: urls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which part of `https://news.example/sport?page=2` is the host?
  options:
  - text: '`news.example`'
    correct: true
  - text: '`/sport`'
    note: 'This is the path: what you ask the host for.'
  - text: '`https`'
    note: 'This is the scheme: how to talk to the host.'
  reference_answer: The host comes right after the `//`, and ends at the next `/`.
  difficulty: 1
- key: urls-recall-2
  concept: urls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which part of a URL is not sent to the server?
  options:
  - text: The fragment, after `#`
    correct: true
  - text: The query, after the `?`
    note: The server needs it, for example to know the page number.
  - text: The path, after the host
    note: Without it the server would not know what you want.
  reference_answer: The browser uses the fragment itself, to jump to a place in the page.
  difficulty: 1
- key: urls-apply-1
  concept: urls
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A search box puts the text "cats & dogs" into a URL by joining strings, and the server only finds "cats".
    Why?
  options:
  - text: The `&` was read as the start of a new parameter
    correct: true
  - text: The server allows only one word in each query
    note: A query value can hold many words, if it is encoded.
  - text: The browser removes all words after a space
    note: The space becomes `%20` or `+`. The trouble starts at the `&`.
  reference_answer: 'Encode values: here the `&` has to be written as `%26`.'
  difficulty: 2
- key: domain-name-system-recall-1
  concept: domain-name-system
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does DNS do?
  options:
  - text: It finds the IP address for a name
    correct: true
  - text: It loads a page from the web server
    note: That is the next step, and is done with HTTP.
  - text: It checks whether a site is honest
    note: It says where a name leads, not whether you should trust it.
  reference_answer: Name in, number out.
  difficulty: 1
- key: domain-name-system-recall-2
  concept: domain-name-system
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the TTL of a DNS record say?
  options:
  - text: How long the answer may be kept
    correct: true
  - text: How long the domain name is paid for
    note: That is a matter between the owner and the registrar.
  - text: How long a page takes until it is loaded
    note: The TTL has nothing to do with speed of loading.
  reference_answer: After that time, the resolver has to ask again.
  difficulty: 1
- key: domain-name-system-apply-1
  concept: domain-name-system
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You change the address of your site. An hour later, some visitors still reach the old server. What is
    the most likely reason?
  options:
  - text: Their resolver still holds the old answer
    correct: true
  - text: Their browser is too old for the new address
    note: An address is just a number. Age does not matter here.
  - text: Their computer has to be registered with DNS
    note: Visitors register nothing. They only ask.
  reference_answer: Until the TTL has passed, the kept answer is used. Leave the old server running for that time.
  difficulty: 2
- key: domain-name-system-connect-1
  concept: domain-name-system
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You open `https://blog.example/post/7`. Which part of this URL is used in the DNS question?
  options:
  - text: Only `blog.example`
    correct: true
  - text: Only `/post/7`
    note: The path is for the web server, once it has been found.
  - text: The complete URL
    note: DNS knows names of hosts, and nothing about pages.
  reference_answer: First DNS finds the computer for the host. Then the browser asks that computer for the path.
  difficulty: 3
- key: urls-do-1
  concept: urls
  kind: check
  dimension: application
  format: blanks
  prompt: Build the URL that asks `shop.example` for the page `/shoes`, encrypted, with the size 40.
  code: true
  text: '{{https}}://{{shop.example}}{{/shoes}}?{{size=40}}'
  decoys:
  - '#size'
  - '443'
  - http
  reference_answer: Scheme, host, path, query. Always in this order.
  difficulty: 2
- key: urls-do-2
  concept: urls
  kind: check
  dimension: application
  format: sort
  prompt: Take apart `https://maps.example/city/oslo?zoom=3#station`.
  groups:
    Host:
    - '`maps.example`'
    Path:
    - '`/city/oslo`'
    Stays in the browser:
    - '`#station`'
  reference_answer: The host is asked for the path. The part after `#` is never sent.
  difficulty: 2
- key: urls-solve-3
  concept: urls
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The search text is "salt & pepper", but the server receives only "salt". Find the line to fix.
  code: true
  lines:
  - const text = "salt & pepper";
  - const url = "https://shop.example/search?q=" + text;
  - console.log(new URL(url).searchParams.get("q"));
  wrong: 1
  fix: const url = "https://shop.example/search?q=" + encodeURIComponent(text);
  decoys:
  - const url = "https://shop.example/search?q=" + text.trim();
  - const url = "https://shop.example/search#q=" + text;
  reference_answer: The `&` started a new parameter. Encoded as `%26`, it is part of the value.
  difficulty: 3
- key: domain-name-system-do-1
  concept: domain-name-system
  kind: check
  dimension: application
  format: order
  prompt: Your resolver knows nothing yet about `www.example.com`. Put its questions in order.
  items:
  - Ask a root server who looks after .com
  - Ask the .com server who looks after example.com
  - Ask the server of example.com for the address of www
  - Give the address to your computer and keep a copy
  reference_answer: It works through the name from right to left.
  difficulty: 2
- key: domain-name-system-do-2
  concept: domain-name-system
  kind: check
  dimension: application
  format: sort
  prompt: 'Which system does the job: DNS or the web server?'
  groups:
    DNS:
    - Turns a name into an IP address
    - Says for how long the address may be kept
    Web server:
    - Sends the page
    - Answers with 404
  reference_answer: DNS only finds the computer. Everything about pages comes afterwards.
  difficulty: 2
- key: domain-name-system-solve-3
  concept: domain-name-system
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A site moves to a new server. The TTL is one day. Put the steps in order so that no visitor is lost.
  items:
  - Lower the TTL to 5 minutes
  - Wait for a day, until the old TTL has run out
  - Change the address in DNS
  - Watch until no visitors reach the old server
  - Switch off the old server
  reference_answer: The low TTL only helps once nobody holds an answer with the long one.
  difficulty: 2
- key: urls-distinguish-1
  concept: urls
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An address on a documentation site is changed as shown. Is the server now asked for something different?
  groups:
    Different request:
    - "`/a?tab=1` to `/a?tab=2`"
    - "`/a%23top` to `/a%23end`"
    Same request:
    - "`/a#top` to `/a#end`"
    - "`/a#x?tab=1` to `/a#x?tab=2`"
  replies:
  - piece: "`/a?tab=1` to `/a?tab=2`"
    note: The query is sent to the server.
  - piece: "`/a%23top` to `/a%23end`"
    note: An encoded `#`, written `%23`, is just a character in the path. It starts no fragment.
  - piece: "`/a#top` to `/a#end`"
    note: Only the fragment changes, and the browser keeps that to itself.
  - piece: "`/a#x?tab=1` to `/a#x?tab=2`"
    note: This `?` comes after the `#`, so it is part of the fragment and not a query.
  reference_answer: Everything from the first `#` on stays in the browser. The path and the query before it are sent.
  difficulty: 3
- key: urls-transfer-1
  concept: urls
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A QR code in a museum should open an exhibit page in French. The server picks the language, with no help
    from scripts, but always sends English. Fix the wrong line.
  lines:
  - The visitor scans the code.
  - It opens `https://museum.example/room/12#lang=fr`.
  - The server reads the language and picks the text.
  wrong: 1
  fix: It opens `https://museum.example/room/12?lang=fr`.
  decoys:
  - It opens `https://museum.example/room/12/#lang=fr`.
  - It opens `https://museum.example/room/12%3Flang=fr`.
  replies:
  - piece: It opens `https://museum.example/room/12/#lang=fr`.
    note: The language is still in the fragment, which is never sent.
  - piece: It opens `https://museum.example/room/12%3Flang=fr`.
    note: An encoded `?` starts no query. It becomes part of the path, so this asks for another page.
  reference_answer: What the server must know goes in the query. The fragment never reaches it.
  difficulty: 3
- key: domain-name-system-distinguish-1
  concept: domain-name-system
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Which DNS record type does each job?
  text: |-
    IPv4 address of shop.example: {{A}}
    IPv6 address of shop.example: {{AAAA}}
    www is another name for shop.example: {{CNAME}}
    Which host takes its mail: {{MX}}
  decoys:
  - TTL
  - URL
  replies:
  - piece: TTL
    note: The TTL is not a record type. It is the time for which any record may be kept.
  - piece: URL
    note: A URL is a whole web address. DNS only deals in names.
  reference_answer: "`A` and `AAAA` hold addresses, `CNAME` points to another name, and `MX` is for mail."
  difficulty: 3
- key: domain-name-system-transfer-1
  concept: domain-name-system
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A game studio moves its score server. At 14:00 a resolver fetched the old address, with a TTL of 3600
    seconds. The record was changed at 14:20. For how many minutes after the change may this resolver still give
    out the old address?
  answer: 40
  tolerance: 0
  unit: minutes
  reference_answer: The kept answer lasts 60 minutes from 14:00, so until 15:00. That is 40 minutes after the change.
  difficulty: 3
---

## An address with several parts {#urls}
<!-- locator: Idea 1 -->
<!-- concept: urls -->
<!-- level: beginner -->

To send a letter, you write a city, a street and a flat. Each part leads a bit closer.

A web address works like this. Look at `https://shop.example/shoes?size=40`.

- `https` says *how* to talk: with encryption.
- `shop.example` says *which computer* to ask.
- `/shoes` says *what* you want from it.
- `?size=40` adds a detail to your wish.

This address is called a **URL**. A link is just a URL that you can click.

<!-- level: intermediate -->

The parts of a **URL** have names:

`https://shop.example:443/shoes?size=40#reviews`

- **scheme:** `https`
- **host:** `shop.example`
- **port:** `443`. It is the default for https (80 for http), so it is usually left out.
- **path:** `/shoes`
- **query:** `size=40`, as names and values, joined with `&`
- **fragment:** `reviews`, a place *inside* the page

```js
const u = new URL("https://shop.example/shoes?size=40#reviews");
console.log(u.pathname); // /shoes
console.log(u.searchParams.get("size")); // 40
```

The fragment stays in the browser. The server never sees it.

<!-- level: advanced -->

Some characters have a job in a URL, such as `&`, `?`, `#` and `/`. If they are part of a *value*, they must be **percent-encoded**: "salt & pepper" becomes `salt%20%26%20pepper`. Let a library do this, for example `encodeURIComponent`. Joining strings by hand works until the first `&`.

URLs end up in the browser's history, in server logs, and at times in the `Referer` header of the next request. So never put a password or a secret token into a query.

"Clean" paths are a promise too. If you change them, old links break. Keep them, or redirect.


## A phone book for computers {#domain-name-system}
<!-- locator: Idea 2 -->
<!-- concept: domain-name-system -->
<!-- level: beginner -->

You want to call Ben. You look for "Ben" in your phone, and the phone finds the number. You remember the name, and the phone uses the number.

Computers on the internet have numbers too, called **IP addresses**. People prefer names. So before your browser can open a site, it asks: "What is the number of `example.com`?"

The system that answers is called **DNS**. It is a phone book spread over many computers.

Your computer notes the answer, so that it need not ask again the next minute.

<!-- level: intermediate -->

**DNS** stands for Domain Name System. Your computer asks a **resolver**, often run by your internet provider. If the resolver does not know the answer, it goes down from the right end of the name:

1. A **root** server says who is responsible for `.com`.
2. The `.com` server says who is responsible for `example.com`.
3. That **authoritative** server gives the address.

Common records: `A` holds an IPv4 address, `AAAA` an IPv6 address, `CNAME` says "same as that other name", and `MX` says where mail goes.

Each record has a **TTL** in seconds. For that time, the answer may be kept and used again.

<!-- level: advanced -->

Because of the TTL, a change is not seen by everybody at once. Before moving a site, lower the TTL, wait until the *old* TTL has passed, and then change the address. Keep the old server alive for a while.

Classic DNS is neither encrypted nor signed. DNSSEC adds signatures against forged answers, and DNS over HTTPS hides the question from the network, though not from the resolver.

DNS can also spread load, by giving different addresses to different people. But it reacts slowly to a failure, since old answers live on in caches. The name is only the first step, too: the certificate that proves "this is example.com" is checked later, by TLS.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL), on MDN.
- [What is a domain name?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name), on MDN.
