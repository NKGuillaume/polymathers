---
slug: data-that-outlives-code
title: Data that outlives code
objectives:
- Compare a text format with a binary one
- Change a data format without breaking old programs
concepts:
- data-encoding
- schema-evolution
exercises:
- key: data-encoding-recall-1
  concept: data-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does encoding do?
  options:
  - text: It turns data in memory into bytes
    correct: true
  - text: It hides data from strangers
    note: That is encryption, which is a different thing.
  - text: It checks that the data is correct
    note: A schema can help with this, but encoding is only the packing.
  reference_answer: Bytes can be written to a file or sent over a network.
  difficulty: 1
- key: data-encoding-recall-2
  concept: data-encoding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are records in Protocol Buffers smaller than in JSON?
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
  - text: Send the id as text
    correct: true
  - text: Send the id twice, to compare them
    note: Both would be rounded in the same way.
  - text: Round the id on the server first
    note: Then the id is wrong before it is even sent.
  reference_answer: The number is above $2^{53}$, where 64-bit floating point can no longer hold every whole number.
  difficulty: 2
- key: schema-evolution-recall-1
  concept: schema-evolution
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "backward compatible" mean?
  options:
  - text: New code can read old data
    correct: true
  - text: Old code can read new data
    note: That is forward compatible.
  - text: New code can be replaced by old code
    note: This is a rollback, which *needs* compatible data.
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
  reference_answer: New code would read the old value as if it were the new field.
  difficulty: 1
- key: schema-evolution-apply-1
  concept: schema-evolution
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You add a field `phone` and mark it as required. What breaks?
  options:
  - text: New code fails on the records that exist already
    correct: true
  - text: Old code fails on all the records that exist already
    note: Old code goes on reading old records as before.
  - text: Nothing, as long as every new form has a phone
    note: Records from before the change do not have it.
  reference_answer: Give it a default value, and handle the case that it is missing.
  difficulty: 2
- key: schema-evolution-connect-1
  concept: schema-evolution
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team renames the field `mail` to `email` during a rolling upgrade. With JSON it breaks, but with Protocol
    Buffers it does not. Why?
  options:
  - text: JSON sends the name, Protocol Buffers only a number
    correct: true
  - text: JSON cannot have fields that are missing
    note: It can. The old code simply looks for the wrong name.
  - text: Protocol Buffers changes the old records by itself
    note: The bytes stay as they are. They never held the name.
  reference_answer: What is in the bytes is what both sides must agree on.
  difficulty: 3
- key: data-encoding-do-1
  concept: data-encoding
  kind: check
  dimension: application
  format: order
  prompt: A program saves a record, and another one loads it. Put the steps in order.
  items:
  - The record is an object in the memory of the first program
  - The first program encodes it as bytes
  - The bytes are written to a file
  - The second program reads the bytes
  - It decodes them into an object of its own
  reference_answer: Encode, store, read, decode. Only bytes can leave a program.
  difficulty: 2
- key: data-encoding-do-2
  concept: data-encoding
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the program prints 36.
  code: true
  text: |-
    import json
    text = json.{{dumps}}({"name": "Ada", "age": 36})
    person = json.{{loads}}(text)
    print(person[{{"age"}}])
  decoys:
  - '"name"'
  - encode
  - print
  reference_answer: '`dumps` packs into text, and `loads` unpacks it again.'
  difficulty: 2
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
  reference_answer: '`pickle` ties the data to Python, and loading a file from a stranger can run their code.'
  difficulty: 2
- key: schema-evolution-do-1
  concept: schema-evolution
  kind: check
  dimension: application
  format: sort
  prompt: Which direction is it?
  groups:
    Backward compatible:
    - New code reads a file from last year
    - An updated app opens a note saved by the old app
    Forward compatible:
    - Old code skips a field that it does not know
    - A server that is not yet updated reads a message from an updated one
  reference_answer: Look at who is reading. New code reading old data is backward, old code reading new data is
    forward.
  difficulty: 2
- key: schema-evolution-do-2
  concept: schema-evolution
  kind: check
  dimension: application
  format: sort
  prompt: A format uses field numbers, as Protocol Buffers does. Is the change safe while old and new code run together?
  groups:
    Safe:
    - Add an optional field with a new number
    - Change the name of a field but keep its number
    Not safe:
    - Give field 3 the number 7
    - Use the number of a deleted field for something else
  reference_answer: The number is what stands in the bytes. Names do not.
  difficulty: 2
- key: schema-evolution-solve-3
  concept: schema-evolution
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The new code has to read old records too, which have no phone. Fill the gaps so that the program prints
    555 and then unknown.
  code: true
  text: |-
    def phone(record):
        return record.{{get}}("phone", {{"unknown"}})
    new = {"name": "Ada", "phone": "555"}
    old = {"name": "Ben"}
    print(phone({{new}}))
    print(phone(old))
  decoys:
  - keys
  - '"Ben"'
  - record
  reference_answer: A default value stands in for a field that older data does not have.
  difficulty: 3
---

## Packing the suitcase {#data-encoding}
<!-- locator: Idea 1 -->
<!-- concept: data-encoding -->
<!-- level: beginner -->

At home, your things are all over the place: shirts in the wardrobe, a toothbrush in the bathroom. To travel, you pack them into one suitcase. When you arrive, you unpack.

A program does this too. In memory, data is spread out and linked together. A file or a network can only take a row of bytes. So the program *packs* the data, and the other side *unpacks* it.

Both sides must agree on how to pack. Otherwise you open the suitcase and cannot tell what is what.

<!-- level: intermediate -->

Packing is called **encoding** (or serialisation), and unpacking is **decoding**.

**Text formats** such as JSON are easy to read and work everywhere:

```python
import json
text = json.dumps({"name": "Ada", "age": 36})
print(text)       # {"name": "Ada", "age": 36}
print(len(text))  # 26
```

Note that the names of the fields are inside *every* record.

**Binary formats with a schema**, such as Protocol Buffers and Avro, leave the names out. The **schema** is a description that both sides have. In Protocol Buffers, each field has a number, and only this number is sent. Records get smaller and are quicker to read, but you need the schema to make sense of them.

<!-- level: advanced -->

JSON is vague about numbers. JavaScript reads them as 64-bit floating point, which is exact for whole numbers only up to $2^{53}$. Larger ids can change silently, so they are often sent as text. JSON also has no type for raw bytes, which are usually turned into Base64 text, a third longer.

Many languages have their own format, such as `pickle` in Python. Avoid it for anything that is stored or shared. It ties the data to one language, and unpacking data from a stranger can run their code.

Between organisations, the format on which everyone can agree usually matters more than the smallest one.


## Old readers, new writers {#schema-evolution}
<!-- locator: Idea 2 -->
<!-- concept: schema-evolution -->
<!-- level: beginner -->

A club changes its form. The new one has an extra line: "Phone number".

Some members still send in the old form. The office must accept it, though the phone number is missing.

And some helpers still work with the old instructions. When a new form arrives, they should just skip the line they do not know, and not throw the form away.

So there are two directions. New people read old forms. Old people read new forms. Both must work, since not everybody changes on the same day.

<!-- level: intermediate -->

When you update ten servers one after the other, old and new code run at the same time. This is a **rolling upgrade**. It needs both directions:

- **Backward compatible**: *new* code can read data written by *old* code.
- **Forward compatible**: *old* code can read data written by *new* code.

Rules for Protocol Buffers:

- A new field gets a **new number**. Old code skips numbers that it does not know.
- A new field must not be required, since old data lacks it. Reading then gives a default.
- Never use the number of a deleted field again. Old data may still contain it.
- The *name* may change, as it is not in the bytes.

<!-- level: advanced -->

Data lives longer than code. A program is replaced in minutes, while a record written five years ago is still in the old format, unless somebody rewrote it.

There is a trap in "read, change, write back". Old code reads a new record, drops the field that it does not know, and saves the rest. The new field is lost, without any error. So unknown fields have to be kept.

Avro has no field numbers. The reader gets the **writer's schema** and its own, and matches the fields by name. A field may be added or removed only if it has a default value. This suits schemas that are generated, for example from database tables.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on encoding and evolution.
- [Protocol Buffers: language guide](https://protobuf.dev/programming-guides/proto3/), with its rules for updating a message type.
- [Apache Avro: specification](https://avro.apache.org/docs/1.12.0/specification/), with its rules for matching two schemas.
