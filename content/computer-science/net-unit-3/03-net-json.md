---
slug: net-json
title: 'JSON: data as text'
objectives:
- Find a value inside a JSON answer
- Explain why a program has to parse an answer first
concepts:
- net-json
exercises:
- key: will-it-parse
  concept: net-json
  kind: check
  dimension: application
  format: sort
  groups:
    Accepted:
    - '`{"temp": 4}`'
    - '`[4, 7, 7]`'
    - '`{"wind": null}`'
    Refused:
    - '`{temp: 4}`'
    - '`{"temp": 4,}`'
    - '`{''temp'': 4}`'
  replies:
  - piece: '`{temp: 4}`'
    note: Fine in JavaScript code, but JSON wants quotes around the name.
  - piece: '`{"temp": 4,}`'
    note: The comma promises another entry, and none comes.
  - piece: '`[4, 7, 7]`'
    note: A list can stand alone, and it may repeat a value.
  prompt: A program reads each of these as JSON. Which ones does it accept?
  reference_answer: Names stand in double quotes, and there is no comma after the last entry.
  difficulty: 2
- key: will-it-parse-2
  concept: net-json
  kind: check
  dimension: application
  format: sort
  groups:
    Accepted:
    - '`{"tags": []}`'
    - '`{"open": true}`'
    - '`{"id": "007"}`'
    Refused:
    - '`{"id": 007}`'
    - '`{"open": yes}`'
    - '`{"a": 1 "b": 2}`'
  replies:
  - piece: '`{"id": 007}`'
    note: A JSON number can’t start with extra zeros. As text in quotes, it’s fine.
  - piece: '`{"open": yes}`'
    note: JSON knows true and false. A bare yes means nothing to it.
  - piece: '`{"tags": []}`'
    note: An empty list is still a list.
  prompt: A program reads each of these as JSON. Which ones does it accept?
  reference_answer: Values are text in double quotes, numbers, true, false, null, lists, or more braces.
  difficulty: 2
  case_of: will-it-parse
- key: find-the-seven
  concept: net-json
  kind: check
  dimension: application
  format: steps
  code:
  - '{'
  - '  "city": "Oslo",'
  - '  "days": ['
  - '    {"day": "Mon", "temp": 4},'
  - '    {"day": "Tue", "temp": 7}'
  - '  ]'
  - '}'
  solved:
  - Read from the outside in. `{ }` is opened with a name, `[ ]` with a position.
  - Positions start at 0. So the second entry has position 1.
  - 'Smaller case: in `{"a": [5, 6]}`, the 6 is at `a[1]`.'
  parts:
  - kind: choice
    ask: Which one gives you the 7?
    right:
    - '`data.days[1].temp`'
    wrong:
    - t: '`data.days[2].temp`'
      note: Positions start at 0, so [2] would be a third day.
    - t: '`data.temp[1]`'
      note: There’s no temp at the top. First go into days.
    - t: '`data.days.temp`'
      note: A list has no temp. Pick one of its days first.
    reply: Into days, second entry, then temp.
  - kind: number
    ask: What does `data.days.length` give?
    right: 2
    slips:
    - t: 3
      note: Count the entries of the list only.
    - t: 1
      note: That’s the last position, not the count.
    reply: Monday and Tuesday.
  - kind: choice
    ask: The program asks for `data.days[2].temp`. What happens?
    right:
    - It stops with an error
    wrong:
    - t: It gets null
      note: null only comes if the service sent null.
    - t: It gets 7, the last one
      note: JavaScript doesn’t look for the nearest one.
    reply: There is no third day, so the program asks “nothing” for its temp.
  prompt: The weather service sends this. After parsing, it’s called `data`.
  reference_answer: '`days` holds a list with two entries, at 0 and 1.'
  difficulty: 2
- key: find-the-seven-2
  concept: net-json
  kind: check
  dimension: application
  format: steps
  code:
  - '{'
  - '  "list": "Weather",'
  - '  "songs": ['
  - '    {"title": "Rain"},'
  - '    {"title": "Sun"},'
  - '    {"title": "Snow"}'
  - '  ]'
  - '}'
  solved:
  - Read from the outside in. `{ }` is opened with a name, `[ ]` with a position.
  - Positions start at 0. So the second entry has position 1.
  - 'Smaller case: in `{"a": [5, 6]}`, the 6 is at `a[1]`.'
  parts:
  - kind: choice
    ask: Which one gives you “Rain”?
    right:
    - '`data.songs[0].title`'
    wrong:
    - t: '`data.songs[1].title`'
      note: Positions start at 0. [1] is the second song.
    - t: '`data.title[0]`'
      note: There’s no title at the top. First go into songs.
    - t: '`data.songs.title`'
      note: A list has no title. Pick one of its songs first.
    reply: Into songs, first entry, then title.
  - kind: number
    ask: What does `data.songs.length` give?
    right: 3
    slips:
    - t: 2
      note: That’s the last position. The count is one more.
    reply: Three songs, at 0, 1 and 2.
  - kind: choice
    ask: The program asks for `data.songs[3].title`. What happens?
    right:
    - It stops with an error
    wrong:
    - t: It gets “Snow”
      note: That’s the third song, at position 2.
    - t: It gets an empty text
      note: Nobody sent an empty text.
    reply: There is no fourth song, so the program asks “nothing” for its title.
  prompt: A music service sends this. After parsing, it’s called `data`.
  reference_answer: '`songs` holds a list with three entries, at 0, 1 and 2.'
  difficulty: 2
  case_of: find-the-seven
- key: tomorrow-is-not-a-number
  concept: net-json
  kind: check
  dimension: application
  format: steps
  code:
  - const text = await response.text()
  - const temp = text.temp
  - show(temp + 1)
  solved:
  - '`response.text()` gives plain text. Plain text has no temp.'
  - 'Text plus a number glues them together: "4" + 1 is "41".'
  - 'Smaller case: what is `"2" + 2`? It’s "22".'
  parts:
  - kind: line
    ask: Tap the line that goes wrong.
    right: 2
    miss: On which line does the program read a field of a text?
    reply: '`text` is still a row of characters. It has no field called temp.'
  - kind: fix
    ask: Repair it.
    text: const temp = {{JSON.parse(text)}}.temp
    tiles:
    - t: JSON.stringify(text)
      note: 'That goes the other way: from data to text.'
    - t: Number(text)
      note: The whole text, braces and all, isn’t a number.
    reply: Parsed first, then asked.
  - kind: choice
    ask: 'Next day the server sends `{"temp": "4"}`. What does the screen say?'
    right:
    - '41'
    wrong:
    - t: '5'
      note: Look at the quotes around the 4.
    - t: NaN
      note: The field is there this time.
    reply: In quotes, 4 is text. Text + 1 puts a 1 behind it.
  prompt: 'The app should show tomorrow’s forecast: one degree more than today. The server sends `{"temp": 4}`,
    but the screen says NaN (“not a number”).'
  reference_answer: Parse the text, then read the field. And check what type it has.
  difficulty: 2
- key: tomorrow-is-not-a-number-2
  concept: net-json
  kind: check
  dimension: application
  format: steps
  code:
  - const text = await response.text()
  - const total = text.total
  - show(total + 3)
  solved:
  - '`response.text()` gives plain text. Plain text has no temp.'
  - 'Text plus a number glues them together: "4" + 1 is "41".'
  - 'Smaller case: what is `"2" + 2`? It’s "22".'
  parts:
  - kind: line
    ask: Tap the line that goes wrong.
    right: 2
    miss: On which line does the program read a field of a text?
    reply: '`text` is still a row of characters. It has no field called total.'
  - kind: fix
    ask: Repair it.
    text: const total = {{JSON.parse(text)}}.total
    tiles:
    - t: JSON.stringify(text)
      note: 'That goes the other way: from data to text.'
    - t: text.length
      note: That counts the characters.
    reply: Parsed first, then asked.
  - kind: choice
    ask: 'Next day the server sends `{"total": "20"}`. What does the screen say?'
    right:
    - '203'
    wrong:
    - t: '23'
      note: Look at the quotes around the 20.
    - t: NaN
      note: The field is there this time.
    reply: In quotes, 20 is text. Text + 3 puts a 3 behind it.
  prompt: 'A shop’s app should show the total with 3 euros shipping. The server sends `{"total": 20}`, but the screen
    says NaN (“not a number”).'
  reference_answer: Parse the text, then read the field. And check what type it has.
  difficulty: 2
  case_of: tomorrow-is-not-a-number
- key: json-recall-1
  concept: net-json
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Text on the way, data in the program.
  difficulty: 1
  text: An answer travels as {{text}}. `JSON.parse` turns it into {{data}} with fields you can read. Names have
    to stand in {{double quotes}}.
  decoys:
  - pictures
  - a file
  - brackets
- key: json-recall-2
  concept: net-json
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: '`data` is `{"scores": [10, 20, 30]}`. What does `data.scores[1]` give?'
  reference_answer: Positions start at 0, so [1] is the second entry.
  difficulty: 1
  answer: 20
  tolerance: 0
- key: json-apply-1
  concept: net-json
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A settings file is refused. Find the line that isn’t JSON and repair it.
  reference_answer: JSON accepts only double quotes.
  difficulty: 2
  code: true
  lines:
  - '{'
  - '  "theme": "dark",'
  - '  ''size'': 14,'
  - '  "sound": false'
  - '}'
  wrong: 2
  fix: '  "size": 14,'
  decoys:
  - '  size: 14,'
  - '  "size": 14'
  replies:
  - piece: '  size: 14,'
    note: Without quotes, the name is refused, too.
  - piece: '  "size": 14'
    note: Now the comma before the next entry is missing.
- key: json-apply-2
  concept: net-json
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: '`data` is `{"a": {"b": [3, {"c": 8}]}}`. What does `data.a.b[1].c` give?'
  reference_answer: Into a, into b, second entry, then c.
  difficulty: 3
  answer: 8
  tolerance: 0
- key: json-distinguish-1
  concept: net-json
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want to send each of these as JSON. Which values fit as they are, and which need another form first?
  reference_answer: JSON has text, numbers, true and false, null, lists and objects. Anything else has to be written
    as one of these.
  difficulty: 3
  groups:
    Fits as it is:
    - A list of names
    - The fact that a lamp is on
    - No value at all
    Needs another form:
    - A date
    - A photo
  replies:
  - piece: A date
    note: There’s no date type. People agree on a text such as "2027-01-02".
  - piece: No value at all
    note: That’s `null`.
  - piece: A photo
    note: Send its address as text, for example.
- key: json-transfer-1
  concept: net-json
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A club exports its members. Afterwards, every postcode such as 01067 reads 1067. What is the best repair?
  reference_answer: A postcode isn’t an amount. Nobody adds two of them. So it should be text, and every character
    is kept.
  difficulty: 3
  options:
  - text: Export postcodes as text
    correct: true
  - text: Add a zero in front of every postcode
    note: Then postcodes that never had one become wrong.
  - text: Export them with more decimal places
    note: The lost zero was at the front.
---

## Characters or data {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: net-json -->
<!-- short -->

<!-- figure: 1 -->

### One character apart
<!-- figure: 2 -->

### Right there, and not there
<!-- figure: 3 -->

<!-- task: will-it-parse -->

<!-- task: find-the-seven -->

## The right kind of value {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: net-json -->
<!-- short -->

### The wrong video
<!-- figure: 4 -->

<!-- task: tomorrow-is-not-a-number -->

### Tell a friend
JSON is a letter that describes a box. To take something out of the box, you have to unpack it first.

Next puzzle: who decides **which** addresses a server answers, and what you may do with them?

## What JSON looks like {#full-1}
<!-- locator: Full text -->

JSON is a way to write data as text, so that programs in different languages can exchange it.

```json
{
  "city": "Oslo",
  "temp": 4,
  "windy": false,
  "gust": null,
  "days": [4, 7, 7]
}
```

Braces hold names with values. Square brackets hold a list. A value is text, a number, `true`, `false`, `null`, a list, or more braces. Names and text stand in double quotes, entries are separated by commas, and comments aren’t allowed.

`JSON.parse(text)` turns the text into data. `JSON.stringify(data)` goes the other way, before you send something.

## Don’t trust the shape {#full-2}
<!-- locator: Full text -->

That a text is correct JSON says nothing about what’s in it. A field can be missing, be null, or hold text where you expect a number. In JavaScript, none of that stops the program at once. It goes on with `NaN` or “41” and fails somewhere else, or not at all.

So check an answer where it arrives: is the field there, and does it have the right type?

Some things need an agreement, since JSON has no form for them. A date is usually sent as text such as `"2027-01-02"`. Ids with many digits are sent as text, because JavaScript rounds very large numbers.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON) on MDN: reading a longer answer, step by step.
- [JSON.org](https://www.json.org/json-en.html) shows the whole grammar on one page.
