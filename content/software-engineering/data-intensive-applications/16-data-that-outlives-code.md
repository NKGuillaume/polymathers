---
slug: data-that-outlives-code
title: Forms that change
objectives:
- Compare a text format with binary ones, byte by byte
- Say which old and new readers can read which records
- Plan a rollout for a change that would break readers
concepts:
- data-encoding
- schema-evolution
- rolling-schema-changes
exercises:
- key: data-encoding-do-1b
  concept: data-encoding
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two offices send each other only the answers of a form, without labels: "Costa, Ben, Oslo". Both know the
    order: last name, first name, town. One day the first office puts the town first and tells nobody. What happens?'
  options:
  - text: The other office takes Oslo for a last name
    correct: true
  - text: The other office sees at once that the labels are wrong
    note: There are no labels in what it gets. It sees three words and trusts the order that it knows.
  - text: Nothing, since all three answers are still there
    note: They are there, but in other places. Costa is now read as a first name.
  reference_answer: Without labels, the meaning lies only in the list that both sides share. If one side changes this
    list alone, the other side reads nonsense. Such a list is the schema.
  difficulty: 1
- key: data-encoding-do-2
  concept: data-encoding
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A price event has two fields: `ticker` is "ALD" and `price` is 2200, in cents. In the schema, `ticker` has the number 1 and `price` the number 2. Protocol Buffers makes these 8 bytes of it, written here as pairs of digits and letters:

    0a 03 41 4c 44 10 98 11

    The byte 0a means "field 1, a text". The byte 10 means "field 2, a whole number".
  text: |-
    After 0a comes 03. It says that the text has {{3}} bytes.
    The bytes 41 4c 44 are the text {{ALD}}.
    After 10, the bytes {{98 11}} hold the number 2200.
    The word `ticker` appears {{0}} times in these bytes.
  decoys:
  - '8'
  - 44 10
  - '1'
  replies:
  - piece: '8'
    gap: 1
    note: The whole event has 8 bytes. How many of them belong to the text?
  - piece: 44 10
    gap: 3
    note: 44 is the letter D, and 10 announces the second field.
  - piece: '1'
    gap: 4
    note: The number 1 stands for this field. The name itself stands only in the schema.
  reference_answer: Without the schema, a reader sees "field 1 is ALD, field 2 is 2200" and does not know what that
    means.
  difficulty: 2
- key: data-encoding-do-3
  concept: data-encoding
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Small numbers should take fewer bytes than large ones. So Protocol Buffers cuts a whole number into pieces of 7 bits, the lowest piece first. If another piece follows, 128 is added to the byte. Return the list of bytes.

    Example: `varint(2200)` returns `[152, 17]`, because 2200 = 17 × 128 + 24, and 24 + 128 = 152.

    Three pieces in the bank are mistakes.
  text: |-
    def varint(number):
        out = []
        while number > 127:
            out.append({{number % 128 + 128}})
            number = {{number // 128}}
        return out + [number]
  decoys:
  - number % 128
  - number // 256
  - number // 10
  code: true
  replies:
  - piece: number % 128
    gap: 1
    note: The sign that another piece follows is missing. A reader would stop after 24. `varint(2200)` returns `[24,
      17]`.
  - piece: number // 256
    gap: 2
    note: Only 7 bits were written, but 8 are thrown away. `varint(2200)` returns `[152, 8]`.
  - piece: number // 10
    gap: 2
    note: This removes a decimal digit, not 7 bits. `varint(2200)` returns `[152, 220, 22]`.
  reference_answer: The number 5 takes one byte, and 2200 takes two. In JSON, 2200 takes four, one for each digit.
  difficulty: 4
- key: data-encoding-do-4
  concept: data-encoding
  kind: check
  dimension: comprehension
  format: choice
  prompt: A company offers price data to thousands of outside developers with all kinds of tools. Inside, its own
    services exchange 200,000 events per second. Somebody wants one format for both, and the smallest one. What do
    you say?
  options:
  - text: Take the smallest one, since fewer bytes are better for everybody
    note: An outsider would first need the schema and the right tool. That costs them more than a few bytes.
  - text: Take JSON for outside, and a binary format with a schema inside
    correct: true
  - text: Take the format of your programming language, as it needs no schema
    note: Then only programs in this language can read it, and loading such data from strangers can be dangerous.
  reference_answer: Outside, what counts is that everybody can read it at once. Inside, 200,000 events per second
    make size and speed matter, and one team can hand out the schema.
  difficulty: 3
- key: schema-evolution-do-1b
  concept: schema-evolution
  kind: check
  dimension: comprehension
  format: choice
  prompt: The head office prints a new form without the line "Fax number". One branch has not heard of this and still
    expects the line. Then it gets a new form. What lets the branch go on working?
  options:
  - text: It sends the form back, because a line is missing
    note: Then the branch cannot work with any new form until it has learnt of the change.
  - text: It treats the fax number as unknown
    correct: true
  - text: It writes in the fax number from the last form it had
    note: That number belongs to somebody else. Later nobody could tell that it is wrong.
  reference_answer: Here an old reader meets new data. This works if the reader can do without the missing line. It
    is the direction called forward compatible.
  difficulty: 1
- key: schema-evolution-do-2
  concept: schema-evolution
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A price event gets a third field. The old schema has `ticker` and `price`. The new one also has `currency`, with the number 3 in Protocol Buffers. Old and new programs run side by side.

    With Protocol Buffers (proto3) the field has no special setting. With Avro, the new schema gives it the default "USD".
  text: |-
    Protocol Buffers, new writer and old reader: the reader gets ticker and price, and it {{skips field 3}}.
    Protocol Buffers, old writer and new reader: for currency the reader gets {{an empty text}}.
    Avro, old writer and new reader: for currency the reader gets {{the text USD}}.
    Avro, the same case, but without a default in the schema: the reader gets {{an error}}.
  decoys:
  - stops at field 3
  - the text currency
  replies:
  - piece: stops at field 3
    gap: 1
    note: The byte before the field says how to find its end. So a reader can walk past it.
  - piece: the text currency
    gap: 2
    note: That is the name of the field. The reader needs a value.
  reference_answer: Old readers ignore what they do not know. New readers need an answer to the question "and if it
    is missing?"
  difficulty: 3
- key: schema-evolution-do-3
  concept: schema-evolution
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    An Avro reader compares two schemas and builds the record that its program expects. It takes a field from the data if it is there, and otherwise the default.

    Example: `read({'ticker': 'ALD', 'price': 2200}, ['ticker', 'currency'], {'currency': 'USD'})` returns `{'ticker': 'ALD', 'currency': 'USD'}`. This program does not know the field `price`.

    Three pieces in the bank are mistakes.
  text: |-
    def read(data, fields, defaults):
        result = {}
        for name in {{fields}}:
            if name in data:
                result[name] = {{data[name]}}
            else:
                result[name] = {{defaults[name]}}
        return result
  decoys:
  - data
  - None
  - name
  code: true
  replies:
  - piece: data
    gap: 1
    note: 'This goes through the fields of the writer. The program gets one that it does not know, and the one that
      it needs is missing. `read({''ticker'': ''ALD'', ''price'': 2200}, [''ticker'', ''currency''], {''currency'':
      ''USD''})` returns `{''ticker'': ''ALD'', ''price'': 2200}`.'
  - piece: None
    gap: 3
    note: 'The schema has a default for this case. `read({''ticker'': ''ALD'', ''price'': 2200}, [''ticker'', ''currency''],
      {''currency'': ''USD''})` returns `{''ticker'': ''ALD'', ''currency'': None}`.'
  - piece: name
    gap: 2
    note: 'This stores the name of the field, not its value. `read({''ticker'': ''ALD'', ''price'': 2200}, [''ticker'',
      ''currency''], {''currency'': ''USD''})` returns `{''ticker'': ''ticker'', ''currency'': ''USD''}`.'
  reference_answer: The reader's own list of fields decides what comes out. What the writer has in addition is ignored,
    and what is missing comes from the defaults.
  difficulty: 3
- key: schema-evolution-do-4
  concept: schema-evolution
  kind: check
  dimension: comprehension
  format: choice
  prompt: In Protocol Buffers, the field `volume` has the type int32, which ends at 2,147,483,647. A team changes
    it to int64. The documentation calls the two types compatible. A new writer sends 3,000,000,000. What does an
    old reader get?
  options:
  - text: A wrong number, and no error
    correct: true
  - text: An error, because the number does not fit
    note: The reader cuts the number down to 32 bits without a word.
  - text: The right number, since the types are compatible
    note: Compatible means that the bytes can be read. A number that is too large still loses its upper part.
  reference_answer: The old reader gets -1,294,967,296. The change is safe only as long as writers send numbers that
    fit the old type. Update all readers first, and send larger numbers after that.
  difficulty: 4
- key: rolling-schema-changes-do-1
  concept: rolling-schema-changes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A company with 30 branches wants a new form. First, each branch has to learn to read both forms, the old
    one and the new one. So far 28 have done so. The boss wants to send the new form to all branches today. What happens?
  options:
  - text: Nothing bad, since nearly all branches are ready
    note: The post does not ask who is ready. The new form also reaches the other two branches.
  - text: The 28 branches can no longer read the old form
    note: They have learnt to read both. The old form is no problem for them.
  - text: Two branches get a form that they cannot read
    correct: true
  reference_answer: 'The new form may go out only when the last reader is ready. The same holds for programs: first
    all readers, then the writers.'
  difficulty: 1
- key: rolling-schema-changes-do-2
  concept: rolling-schema-changes
  kind: check
  dimension: application
  format: blanks
  prompt: A price event has the field `price` in dollars, such as 22.5. A team wants `price_cents`, 2250, in its place.
    Consumer A already reads the new field and falls back to the old one. Consumer B knows only `price`.
  text: |-
    If the producer now writes only `price_cents`, consumer {{B}} finds no price.
    So for some weeks the producer writes {{both fields}}.
    Then B is updated as well, and the producer stops writing {{the old field}}.
    Events from before the change have only `price`. So the consumers still need {{the fallback}} when they read them.
  decoys:
  - A
  - only the old field
  - a restart
  replies:
  - piece: A
    gap: 1
    note: Consumer A reads the new field first.
  - piece: only the old field
    gap: 2
    note: Then nobody could ever move to the new field.
  - piece: a restart
    gap: 4
    note: A restart changes neither the old events nor the code.
  reference_answer: Add, move everybody, remove. The pattern is called expand and contract.
  difficulty: 3
- key: rolling-schema-changes-do-3
  concept: rolling-schema-changes
  kind: check
  dimension: application
  format: order
  prompt: A table stores a price in dollars in the field `price`. The team wants to replace it by `price_cents`, while
    12 programs go on reading and writing. All programs write through one shared service. Put the steps in order.
    Two pieces are mistakes. Leave them out.
  items:
  - Add `price_cents`, and let the service write both fields
  - Fill in `price_cents` for all older rows
  - Switch every reader to `price_cents`
  - Check in the logs that nobody reads `price` any more
  - Stop writing `price` and remove it
  decoys:
  - Rename `price` to `price_cents` in one step
  - Store cents in `price` and keep its name
  replies:
  - piece: Rename `price` to `price_cents` in one step
    note: At this moment, all programs that ask for `price` fail.
  - piece: Store cents in `price` and keep its name
    note: Readers that do not know this would show 2250 dollars for a price of 22.50. Nothing would warn them.
  - piece: Fill in `price_cents` for all older rows
    before: Add `price_cents`, and let the service write both fields
    note: Rows that are added meanwhile would be missed.
  - piece: Switch every reader to `price_cents`
    before: Fill in `price_cents` for all older rows
    note: The readers would find no price in older rows.
  - piece: Stop writing `price` and remove it
    before: Check in the logs that nobody reads `price` any more
    note: One forgotten program would break.
  reference_answer: Each step can be undone, and at every moment all running programs find what they need. Only the
    last step cannot be taken back easily.
  difficulty: 4
- key: rolling-schema-changes-do-4
  concept: rolling-schema-changes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A new version runs for one hour and writes events with a new field. Then a bug shows up in another place,
    and the team goes back to the old version. What had to be true of the new events so that this works?
  options:
  - text: The old version can read them
    correct: true
  - text: The new version can read the old events
    note: That was needed in the hour before. Now the old version is running again.
  - text: They had to be deleted before the old version starts
    note: They contain real prices from this hour. Deleting them would lose data.
  reference_answer: 'The way back needs forward compatibility: old code meets new data. If you test only the way forward,
    you find this out at the worst moment.'
  difficulty: 3
- key: data-encoding-recall-1
  concept: data-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does encoding do?
  options:
  - text: It hides data from strangers
    note: That is encryption, which is a different thing.
  - text: It checks that the data is correct
    note: A schema can help with this, but encoding is only the packing.
  - text: It turns data in memory into bytes
    correct: true
  reference_answer: Bytes can be written to a file or sent over a network.
  difficulty: 1
- key: data-encoding-recall-2
  concept: data-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are records in Protocol Buffers usually smaller than in JSON?
  options:
  - text: Field numbers replace the field names
    correct: true
  - text: Empty spaces in the text are removed
    note: You can do this with JSON as well, and it saves little.
  - text: Long texts are cut off at a fixed length
    note: No data is lost.
  reference_answer: The names stand in the schema, once, in place of in every record.
  difficulty: 1
- key: data-encoding-apply-1
  concept: data-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A web page receives the id 9007199254740993 as a JSON number and shows 9007199254740992. What is the best
    repair?
  options:
  - text: Send the id twice, to compare them
    note: Both would be rounded in the same way.
  - text: Send the id as text
    correct: true
  - text: Round the id on the server first
    note: Then the id is wrong before it is even sent.
  reference_answer: The number is above 2 to the power of 53, where 64-bit floating point can no longer hold every
    whole number.
  difficulty: 2
- key: data-encoding-solve-1
  concept: data-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    A gym stores each check-in in three ways. The member is 7 and the gate is "B".

    JSON: {"member":7,"gate":"B"}
    With field numbers: field 1 = 7, field 2 = "B"
    Values only, in the order of the schema: 7, "B"

    Type the missing parts.
  typed: true
  accept:
  - - the first
    - The first
    - THE FIRST
    - json format
    - Json format
    - JSON FORMAT
    - the first form
    - The first form
    - THE FIRST FORM
  - - two
    - Two
    - TWO
    - field 2
    - Field 2
    - FIELD 2
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
  text: |-
    The form that a person can read without any schema is {{JSON}}.
    In the second form, the name `gate` is replaced by the number {{2}}.
    In the third form, a reader without the schema cannot tell where a field begins. It has {{0}} names or numbers of fields.
  decoys:
  - values only
  - '1'
  - '7'
  replies:
  - piece: values only
    gap: 1
    note: It shows 7 and "B". What does 7 mean?
  - piece: '1'
    gap: 2
    note: Field 1 is the member.
  - piece: '7'
    gap: 3
    note: 7 is the value of a field, the member. It is not the number of a field.
  reference_answer: The second form is the idea of Protocol Buffers, and the third is the idea of Avro. The less the
    data explains itself, the more the reader depends on the schema.
  difficulty: 2
- key: data-encoding-solve-2
  concept: data-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An archive finds a file from years ago. It holds millions of records in Avro's binary form, without the
    schema that they were written with. The records have a name, a date and four numbers. What can the archive do?
  options:
  - text: Read it with any Avro library, since the library knows the format
    note: The library knows how a number or a text is packed. It does not know which of them comes next.
  - text: Read the texts and numbers, but not the names of the fields
    note: Without the schema, not even the border between two values is certain. A byte could be part of a text or
      a number.
  - text: Little, until it finds or guesses the schema of the writer
    correct: true
  reference_answer: Avro writes only the values, one after another. That is why Avro files carry the schema of the
    writer at the beginning. Whoever stores single records must keep the schema somewhere else.
  difficulty: 3
- key: data-encoding-solve-3
  concept: data-encoding
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team has noted some rules for its data. One of them will cause trouble. Find it and fix it.
  lines:
  - Public answers are sent as JSON.
  - Ids above 2 to the power of 53 are sent as text.
  - Files for other teams are written with Python's pickle.
  - The meaning of each field is described in a schema.
  wrong: 2
  fix: Files for other teams are written in a format that every language can read.
  decoys:
  - Files for other teams are written with pickle and then compressed.
  - Files for other teams are written with the newest version of pickle.
  replies:
  - piece: Files for other teams are written with pickle and then compressed.
    note: Smaller, but still readable only by Python.
  - piece: Files for other teams are written with the newest version of pickle.
    note: The version is not the problem. Other languages cannot read it, and an older Python may fail too.
  reference_answer: '`pickle` ties the data to Python, and loading a file from a stranger can run their code.'
  difficulty: 2
- key: schema-evolution-recall-1
  concept: schema-evolution
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "backward compatible" mean?
  options:
  - text: New code can be replaced by old code
    note: This is a rollback, which *needs* compatible data.
  - text: Old code can read new data
    note: That is forward compatible.
  - text: New code can read old data
    correct: true
  reference_answer: You know the old format when you write the new code, so this direction is the easier one.
  difficulty: 1
- key: schema-evolution-recall-2
  concept: schema-evolution
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why may the number of a deleted field not be used again?
  options:
  - text: Old records may still contain it
    correct: true
  - text: The numbers have to stay in order
    note: Gaps are allowed.
  - text: The file would become longer
    note: The size is not the problem.
  reference_answer: New code would read the old value as if it were the new field. In Protocol Buffers you can mark
    such a number as `reserved`.
  difficulty: 1
- key: schema-evolution-apply-1
  concept: schema-evolution
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You add a field `phone` to a customer record and mark it as required. What breaks?
  options:
  - text: Old code fails on all the records that exist already
    note: Old code goes on reading old records as before.
  - text: New code fails on the records that exist already
    correct: true
  - text: Nothing, as long as every new form has a phone
    note: Records from before the change do not have it.
  reference_answer: Give it a default value, and handle the case that it is missing.
  difficulty: 2
- key: schema-evolution-solve-1
  concept: schema-evolution
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A format uses field numbers, as Protocol Buffers does. Many programs read and write it, and they are updated
    on different days. Which changes are safe?
  groups:
    Safe:
    - Add a field with a new number
    - Change the name of field 4 and keep its number
    - Delete a field and reserve its number
    Not safe:
    - Give field 3 the number 7
    - Use the number of a deleted field for a new one
    - Change field 5 from a number to a text
  replies:
  - piece: Add a field with a new number
    note: Old readers skip it, and new readers get a default when it is missing.
  - piece: Change the name of field 4 and keep its number
    note: What do the bytes contain, the name or the number?
  - piece: Delete a field and reserve its number
    note: Readers that still ask for it get a default. Nothing is mixed up.
  - piece: Give field 3 the number 7
    note: For a reader, 3 has disappeared and 7 is unknown.
  - piece: Use the number of a deleted field for a new one
    note: Old records still hold the old value under this number.
  - piece: Change field 5 from a number to a text
    note: The bytes of old records hold a number. A new reader does not find a text there.
  reference_answer: The number and the type are what stands in the bytes. The name does not.
  difficulty: 3
- key: schema-evolution-solve-2
  concept: schema-evolution
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A taxi app uses Avro. The old schema for a trip has the fields `driver` and `km`. The new schema has `driver`,
    `km` and `tip`, and `tip` has the default 0. A trip was written with the old schema: driver 7, km 12. Another
    was written with the new one: driver 9, km 5, tip 3. Type what each reader gets.'
  typed: true
  accept:
  - - zero
    - Zero
    - ZERO
    - the default
    - The default
    - THE DEFAULT
    - the default 0
    - The default 0
    - THE DEFAULT 0
    - default
    - Default
    - DEFAULT
    - default 0
    - Default 0
    - DEFAULT 0
  - - two
    - Two
    - TWO
    - 2 fields
    - 2 FIELDS
  - - three
    - Three
    - THREE
  text: |-
    A new reader reads the trip of driver 7. For `tip` it gets {{0}}.
    An old reader reads the trip of driver 9. It gets {{2}} fields.
    A new reader reads the trip of driver 9. For `tip` it gets {{3}}.
  decoys:
  - '12'
  - '1'
  - '5'
  replies:
  - piece: '12'
    gap: 1
    note: 12 is the distance. Fields are matched by name, so it cannot end up in `tip`.
  - piece: '1'
    gap: 2
    note: Which fields does the old schema list?
  - piece: '5'
    gap: 3
    note: 5 is the distance of this trip.
  - piece: '3'
    gap: 2
    note: The data has 3 fields. How many of them does the old schema know?
  reference_answer: The old reader uses the writer's schema to walk past the tip, and then ignores it. The default
    is needed only when the data does not have the field.
  difficulty: 3
- key: schema-evolution-solve-4
  concept: schema-evolution
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Old and new programs exchange data. Which kind of compatibility does each case need?
  groups:
    Backward compatible:
    - A new app opens a note that was saved two years ago
    - New code replays all events since the start of the company
    Forward compatible:
    - A server that is not yet updated gets a message from an updated one
    - After a rollback, the old code finds records of the new version
  replies:
  - piece: A new app opens a note that was saved two years ago
    note: The reader is new, and the data is old.
  - piece: New code replays all events since the start of the company
    note: The events were written by older programs.
  - piece: A server that is not yet updated gets a message from an updated one
    note: The reader is old, and the data is new.
  - piece: After a rollback, the old code finds records of the new version
    note: The old code runs again. Who wrote these records?
  reference_answer: Ask who reads. New code with old data is backward, and old code with new data is forward.
  difficulty: 2
- key: rolling-schema-changes-recall-1
  concept: rolling-schema-changes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is special about the data format during a rolling upgrade?
  options:
  - text: The database is locked until the last server is done
    note: The point of a rolling upgrade is that the service goes on.
  - text: Old and new code run at the same time and read each other's data
    correct: true
  - text: All servers change to the new format at the same moment
    note: They change one after another. That is what "rolling" means.
  reference_answer: So for a while, compatibility is needed in both directions.
  difficulty: 1
- key: rolling-schema-changes-recall-2
  concept: rolling-schema-changes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A field `price` keeps its name and its type, but from now on it means cents, not dollars. Why is this dangerous?
  options:
  - text: Whole numbers need more space than decimals
    note: The space is not the problem. What does an old reader make of 2250?
  - text: The schema gets a new version, and old readers refuse it
    note: The schema looks the same as before. That is why nobody refuses anything.
  - text: No check notices it, and readers use wrong numbers
    correct: true
  reference_answer: A schema describes names and types, not what a number means. A new meaning needs a new field.
  difficulty: 1
- key: rolling-schema-changes-solve-1
  concept: rolling-schema-changes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An event has the field `status` with the values "open" and "closed". A new version of the producer will
    also send "paused". Two of the five consumers stop with an error when they meet a value that they do not know.
    What comes first?
  options:
  - text: Change the producer first, since it is the source of the events
    note: The first "paused" would stop two consumers.
  - text: Teach the consumers to handle unknown values, then change the producer
    correct: true
  - text: Send "closed" for paused items, and explain it in the documentation
    note: Then nobody can tell the two cases apart, and the consumers draw wrong conclusions.
  reference_answer: No field was added, and still the change can break readers. A new value in a list of values is
    a change of the format too.
  difficulty: 3
- key: rolling-schema-changes-solve-2
  concept: rolling-schema-changes
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team plans to replace the field `name` by `first_name` and `last_name` in the customer record. Several
    programs read it. One step is too early. Find it and fix it.
  lines:
  - 'Week 1: write `name` and also the two new fields.'
  - 'Week 2: stop writing `name`.'
  - 'Week 3: switch the last readers to the new fields.'
  - 'Week 4: remove `name` from the schema.'
  wrong: 1
  fix: 'Week 2: fill in the two new fields for older records.'
  decoys:
  - 'Week 2: remove `name` from the schema.'
  - 'Week 2: stop writing the two new fields.'
  replies:
  - piece: 'Week 2: remove `name` from the schema.'
    note: 'Even worse: readers that still use `name` would find nothing at all.'
  - piece: 'Week 2: stop writing the two new fields.'
    note: Then the readers would have nothing to switch to in week 3.
  reference_answer: In week 2 some readers still use `name`. Writing it can stop only after week 3. And without filling
    in, older records would have no first and last name.
  difficulty: 3
- key: rolling-schema-changes-solve-3
  concept: rolling-schema-changes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A log keeps each event for 7 days and then deletes it. The producer has written the old format until 2 March,
    12:00, and since then only the new one. The consumers have a piece of code that can still read the old format.
    They read the log from its oldest event after each restart. Type the missing parts.
  typed: true
  accept:
  - - two
    - Two
    - TWO
    - old and new
    - Old and new
    - OLD AND NEW
    - both the old and the new
    - Both the old and the new
    - BOTH THE OLD AND THE NEW
    - mixed
    - Mixed
    - MIXED
  - - 9th
    - 9TH
    - the 9th
    - The 9th
    - THE 9TH
    - nine
    - Nine
    - NINE
    - 9 march
    - 9 MARCH
  - - not
    - Not
    - NOT
    - not ever
    - Not ever
    - NOT EVER
  text: |-
    On 5 March, the log contains {{both}} formats.
    The code for the old format can be removed on {{9}} March, after 12:00.
    If the log kept its events forever, this code could {{never}} be removed.
  decoys:
  - only new
  - '2'
  - '5'
  replies:
  - piece: only new
    gap: 1
    note: Events from 1 March are 4 days old on 5 March. They are still there.
  - piece: '2'
    gap: 2
    note: On this day the last old event was written. How long does it stay in the log?
  - piece: '5'
    gap: 2
    note: The newest old event is then 3 days old and still in the log.
  reference_answer: 2 March plus 7 days is 9 March. The life of the data decides, not the day on which the last program
    was updated.
  difficulty: 3
- key: rolling-schema-changes-solve-4
  concept: rolling-schema-changes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A price event is to change completely: other names, other units, one event per trade in place of one per
    day. Eight teams consume it. No default value can turn the old form into the new one. Which plan can you defend
    best?'
  options:
  - text: Publish the new events as a second stream beside the old one, with an end date for the old
    correct: true
  - text: Send the new events into the same stream and tell all teams by email a day before
    note: The teams that are not ready would fail on the first new event, or misread it.
  - text: Keep the old form for good, because a change of this size is never possible
    note: It is possible, only not in place. The two forms can exist side by side for a time.
  reference_answer: Each team moves when it is ready, and you can see who still reads the old stream. The price is
    that the producer has to feed two streams for some months.
  difficulty: 3
- key: schema-evolution-connect-1
  concept: schema-evolution
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team renames the field `mail` to `email` during a rolling upgrade. With JSON it breaks, but with the binary
    form of Protocol Buffers it does not. Why?
  options:
  - text: JSON cannot have fields that are missing
    note: It can. The old code simply looks for the wrong name.
  - text: JSON sends the name, Protocol Buffers only a number
    correct: true
  - text: Protocol Buffers changes the old records by itself
    note: The bytes stay as they are. They never held the name.
  reference_answer: What is in the bytes is what both sides must agree on.
  difficulty: 3
- key: rolling-schema-changes-connect-2
  concept: rolling-schema-changes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop stores all order events for ever and builds its read models by replaying them from the first event.
    The format has changed five times in ten years. Each new version could read the version just before it. Is that
    enough for a replay with today's code?
  options:
  - text: Yes, because each step was backward compatible
    note: Each step looked back one version only. Today's code also meets events that are five versions old.
  - text: Yes, because the read models are derived and can be deleted
    note: They can be deleted. But the replay has to read every event to build them again.
  - text: No, today's code must read all versions that are still in the log
    correct: true
  reference_answer: 'Example: version 2 added a field with a default, and version 5 removed the default because version
    4 always had the field. Then version 5 fails on events of version 1. Test new code against every version that
    is stored, or convert old events step by step while reading.'
  difficulty: 4
- key: data-encoding-distinguish-1
  concept: data-encoding
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A program treats its data in several ways. Is each step encoding into a form for storing or sending, compression,
    or encryption?
  code: true
  groups:
    Encoding:
    - json.dumps(order)
    - base64.b64encode(photo)
    Compression:
    - gzip.compress(report)
    - zlib.compress(log_bytes)
    Encryption:
    - AES on the file with a secret key
    - Sealing a message with Ana's public key
  replies:
  - piece: json.dumps(order)
    note: It turns an object into text that any JSON reader understands.
  - piece: base64.b64encode(photo)
    note: It writes bytes as letters, hides nothing and makes them longer.
  - piece: gzip.compress(report)
    note: It removes repetition so that the data gets smaller.
  - piece: zlib.compress(log_bytes)
    note: It shrinks the bytes, and anyone can unpack them.
  - piece: AES on the file with a secret key
    note: Without the key the bytes cannot be read.
  - piece: Sealing a message with Ana's public key
    note: Only the matching private key can open it.
  reference_answer: Encoding gives data a byte or text form that others can read back. Compression makes it smaller. Encryption
    hides it from anyone without the key.
  difficulty: 3
- key: data-encoding-transfer-1
  concept: data-encoding
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A radio receiver must decode numbers sent as variable-length integers: 7 bits in each byte, smallest part first,
    and 128 added when more bytes follow. `decode([152, 17])` must give 2200. One line is wrong.'
  code: true
  lines:
  - 'def decode(data):'
  - '    number, shift = 0, 0'
  - '    for byte in data:'
  - '        number += (byte % 128) << shift'
  - '        shift += 8'
  - '    return number'
  wrong: 4
  fix: '        shift += 7'
  decoys:
  - '        shift += 1'
  - '        shift += 128'
  replies:
  - piece: '        shift += 1'
    note: This moves the next part by one bit only and gives 58.
  - piece: '        shift += 128'
    note: A shift counts bits, not values. The second part lands far too high.
  reference_answer: 'Each byte carries 7 bits of the number, so the next part is shifted 7 places further: 24 + 17 × 128
    = 2200.'
  difficulty: 3
- key: schema-evolution-distinguish-1
  concept: schema-evolution
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In a proto3 message, `currency` is a plain string. Writer A sets it to the empty string. Writer B does not set
    it at all. What can a reader tell apart?
  options:
  - text: Nothing, both arrive as an empty string
    correct: true
  - text: A sends an empty string, B arrives as null
    note: A plain string field is never null. An unset one reads as the empty string.
  - text: B's message is rejected as incomplete
    note: Proto3 has no required fields, so leaving one out is allowed.
  reference_answer: A plain proto3 scalar does not record whether it was set, and the default is not sent. Declaring the
    field `optional` would keep the difference.
  difficulty: 3
- key: schema-evolution-transfer-1
  concept: schema-evolution
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A game converts old save files step by step: version 1 to 2, then 2 to 3. A version 1 save must end as `{''version'':
    3, ''health'': 300}`. One line is wrong. Find it and fix it.'
  code: true
  lines:
  - 'def upgrade(save):'
  - '    if save[''version''] == 1:'
  - '        save = {''version'': 2, ''lives'': 3}'
  - '    elif save[''version''] == 2:'
  - '        save = {''version'': 3, ''health'': save[''lives''] * 100}'
  - '    return save'
  wrong: 3
  fix: '    if save[''version''] == 2:'
  decoys:
  - '    else:'
  - '    if save[''version''] == 1:'
  replies:
  - piece: '    else:'
    note: A save that is already version 3 has no `lives`, so it raises a `KeyError`.
  - piece: '    if save[''version''] == 1:'
    note: After the first step the version is 2, so this is never true.
  reference_answer: The second step must also run on a save that the first step has just upgraded, so it needs its own
    `if`.
  difficulty: 3
- key: rolling-schema-changes-distinguish-1
  concept: rolling-schema-changes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Writers and readers cannot be updated at the same moment. For each change, who should be updated first?
  text: |-
    New readers need a field with no default. Old readers ignore extras: update the {{writers}} first.
    New readers take old and new values. Old readers fail on new ones: update the {{readers}} first.
    The new field has a default and old readers skip it: {{either}} may go first.
  decoys:
  - neither
  replies:
  - piece: neither
    gap: 3
    note: Both orders work here, so one side can simply go first.
  reference_answer: Update first the side that keeps working with the other side still old. Which that is depends on what
    old readers and new readers can accept.
  difficulty: 3
- key: rolling-schema-changes-transfer-1
  concept: rolling-schema-changes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: Jobs go through a queue called `resize`. It must be replaced by a queue called `images` while jobs keep arriving,
    and no job may be lost. Put the steps in order. One step is wrong. Leave it out.
  items:
  - Workers start reading both `resize` and `images`
  - Senders are switched to `images`
  - Wait until `resize` is empty and its jobs are done
  - Workers stop reading `resize`, and it is deleted
  decoys:
  - Delete `resize`, then switch the senders
  replies:
  - piece: Delete `resize`, then switch the senders
    note: Jobs sent in between have no queue to go to.
  - piece: Senders are switched to `images`
    before: Workers start reading both `resize` and `images`
    note: Jobs would pile up in a queue that no worker reads.
  - piece: Wait until `resize` is empty and its jobs are done
    before: Senders are switched to `images`
    note: Senders still add to `resize`, so it can fill up again.
  - piece: Workers stop reading `resize`, and it is deleted
    before: Wait until `resize` is empty and its jobs are done
    note: Jobs still waiting in `resize` would be lost.
  reference_answer: Somebody must be listening on a queue before anything is sent there, and the old queue may go only
    when it can get no new jobs and is empty.
  difficulty: 3
---

## Labels, numbers or nothing {#data-encoding}
<!-- locator: Idea 1 -->
<!-- concept: data-encoding -->
<!-- level: beginner -->

Two offices send each other filled-in forms. There are three ways to do it.

1. Send the whole form with its labels: "Last name: Costa. First name: Ben." Anybody can read it. But the labels are copied every time.
2. Send numbers for the labels: "1: Costa. 2: Ben." That is shorter. Both offices need the list that says what 1 and 2 mean.
3. Send only the answers in order: "Costa, Ben." That is the shortest. Without the empty form, nobody knows what is what.

A program has the same choice. In memory its data is spread out and linked. To store or send it, the program packs it into a row of bytes. This is called **encoding**. The other side unpacks it, which is **decoding**.

The list of fields that both sides share is the **schema**.

<!-- level: intermediate -->

The three ways to send a form exist as real formats. Take a price event: `ticker` is "ALD", and `price` is 2200 cents.

**JSON** sends the labels: `{"ticker":"ALD","price":2200}`. That is 29 bytes. The names stand in every record.

**Protocol Buffers** sends numbers. The schema says `string ticker = 1; int32 price = 2;`. The result has 8 bytes:

`0a 03 41 4c 44 10 98 11`

- `0a`: field 1, a text. `03`: 3 bytes long. `41 4c 44`: ALD.
- `10`: field 2, a whole number. `98 11`: 2200.

**Avro** sends only the values, in the order of the schema: `06 41 4c 44 b0 22`. That is 6 bytes: a length, ALD, and the number.

The shorter the data, the more the reader depends on the schema. In JSON a person can guess. In Protocol Buffers a program can at least find where each field ends. In Avro, without the writer's schema, even that is impossible.

<!-- level: advanced -->

JSON is vague about numbers. JavaScript reads them as 64-bit floating point, which holds every whole number only up to 2 to the power of 53. Larger ids can change silently, so they are often sent as text. JSON also has no type for raw bytes. They are usually turned into Base64 text, which makes them a third longer.

Many languages have a format of their own, such as `pickle` in Python. Avoid it for anything that is stored or shared. It ties the data to one language, and loading data from a stranger can run their code.

A few bytes per record are not always worth a new tool. JSON that is compressed in large blocks loses much of its disadvantage, because the repeated names are exactly what a compressor removes. Measure size and time with your own data.

Encoding is not encryption. Binary data looks unreadable, but anybody with a little patience can take it apart. It protects nothing.

Between organisations, a format on which everybody can agree is usually worth more than the smallest one.


## Old forms, new offices {#schema-evolution}
<!-- locator: Idea 2 -->
<!-- concept: schema-evolution -->
<!-- level: beginner -->

An office changes its form. The new one has one more line: "Phone number".

Some branches still use the old form. The office must accept it, though the phone number is missing. It writes "unknown".

Other branches have not heard of the change. When a new form arrives, they should skip the line that they do not know. They should not throw the form away.

So there are two directions:

- New people read old forms.
- Old people read new forms.

Both must work, since not everybody changes on the same day.

Programs have the same problem. The form is the data format, and the branches are programs of different versions. The first direction is called **backward compatible**, and the second is **forward compatible**.

<!-- level: intermediate -->

The new line on the form is now a new field. The old schema has `ticker` and `price`. The new one adds `currency`. Go through it reader by reader.

**Protocol Buffers**, `currency = 3`:

- New data, old reader: it knows fields 1 and 2. It skips 3, because the byte before it says how to find the end.
- Old data, new reader: 3 is missing, so `currency` is an empty text. In proto3, that is the default for texts.

**Avro** sends no numbers. The reader needs the writer's schema as well as its own and matches the fields by name.

- New data, old reader: the field is ignored.
- Old data, new reader: the reader takes the default from its own schema, such as "USD". Without a default it reports an error.

So the rules differ:

- Protocol Buffers: never change a field's number, and never use a deleted one again. The name may change in the binary form.
- Avro: add or remove only fields with a default. A new name needs an **alias** in the reader's schema.

<!-- level: advanced -->

**Compatible does not mean harmless.** In Protocol Buffers, int32 and int64 can read each other's bytes. But an old reader cuts 3,000,000,000 down to 32 bits and gets -1,294,967,296, without an error.

**Missing or empty?** A plain proto3 field does not say whether the writer sent an empty text or nothing. Mark it `optional` if the difference matters. Then the reader can ask.

**Required** sounds safe and is a trap. If one program leaves the field out one day, others can no longer read the record at all. Proto3 dropped the keyword.

**Where does the Avro reader get the writer's schema?** A file has it at its beginning. For single events, a small number in front of each event points to a **schema registry**, which stores all versions. A registry can also refuse a new version that breaks the rule that was agreed on.

**Where the picture breaks down:** a clerk sees that a form looks odd and asks. A program does not ask. If the number of a deleted field is used again, it reads an old currency as a new exchange code and carries on.


## A change in small steps {#rolling-schema-changes}
<!-- locator: Idea 3 -->
<!-- concept: rolling-schema-changes -->
<!-- level: beginner -->

A company has 30 branches and wants a completely new form. It cannot be done in one night. So it goes like this:

1. Every branch learns to read *both* forms.
2. The new form is sent out. For some time, both are around.
3. When no old form comes in any more, the branches forget the old one.

At no moment is there a branch that gets a form it cannot read.

If something goes wrong in step 2, the company goes back to the old form. The branches can still read it.

Programs are changed in the same way. First make the change bigger: old *and* new. Then move everybody. At the end make it smaller again: only new. People call this **expand and contract**.

<!-- level: intermediate -->

The branches read both forms for a while. Here the form is a price event. Its field `price` holds dollars, 22.5. It is to be replaced by `price_cents`, 2250. Consumers A and B read it.

1. **Expand.** The producer writes both fields. A and B still read `price` and ignore the other.
2. **Move.** A is updated: it reads `price_cents`, and if that is missing, `price`. A few days later B follows.
3. **Wait.** The log still holds events from before step 1. They have only `price`. The fallback stays until these events are gone.
4. **Contract.** Nobody reads `price` any more. The producer stops writing it. The number of the field is reserved.

After each step, every running program can read everything that it meets. And until step 4, you can go back one version.

Compare the short way: rename the field on Monday. At this moment A, B and all stored events are on the wrong side.

This also holds for a **rolling upgrade** of a single service, where ten servers are updated one by one and share a database.

<!-- level: advanced -->

**Who goes first?** That depends on which direction is safe. If new readers can read old data, but old readers cannot read new data, update the consumers first. If it is the other way round, start with the producers. If both work, the order is free. The documentation of Confluent's Schema Registry has a table for this.

**One version back is not always enough.** A check against only the previous version lets small steps add up. Data that is stored for years needs a check against *all* stored versions. Registries call this "transitive".

**Meaning is not checked.** No tool notices when dollars become cents, or when a time changes its time zone. A new meaning needs a new field.

**The last step is the one that people skip.** Then every record carries two prices for years, and nobody knows whether they may be deleted. Note an end date when you start, and measure who still reads the old field.

If the change is too large for one record, publish a second stream. Both run side by side until the last consumer has moved.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on encoding and evolution.
- [Protocol Buffers: language guide](https://protobuf.dev/programming-guides/proto3/), with its rules for updating a message type.
- [Apache Avro: specification](https://avro.apache.org/docs/1.12.0/specification/), with its rules for matching two schemas.
- [Schema evolution and compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) in Confluent's Schema Registry: which side to upgrade first.
