---
slug: from-a-story-to-classes
title: From a story to classes
objectives:
- Turn a short story into a few classes, and give each question to the right one
- Find missing parts by walking through one complete use
concepts:
- who-knows-what
- walk-one-use
exercises:
- key: who-knows-what-recall-1
  concept: who-knows-what
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What is the difference between a class and an object?
  typed: true
  text: A {{class}} is the plan for one kind of thing. One thing made from this plan, such as bike 7, is an {{object}}.
  decoys:
  - list
  - answer
  accept:
  - - Class
  - - Object
    - instance
  reference_answer: 'One class, many objects: one plan for bikes, and a hundred bikes.'
  difficulty: 1
- key: who-knows-what-recall-2
  concept: who-knows-what
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have some classes, and a new question comes up. Which class should answer it?
  typed: true
  text: The class that {{holds}} the {{facts}} for the answer.
  decoys:
  - asks
  - names
  accept:
  - - Holds
    - has
    - knows
    - stores
    - keeps
    - owns
    - contains
  - - Facts
    - fact
    - data
    - information
    - info
  reference_answer: Then the answer needs no copies of facts from elsewhere.
  difficulty: 1
- key: who-knows-what-apply-1
  concept: who-knows-what
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A station has 12 places. 5 bikes stand there, and 2 of them are broken. What does `free_places()` from
    the lesson return?
  answer: 7
  tolerance: 0
  unit: places
  reference_answer: A broken bike takes up a place too. So 12 - 5 = 7 places are free.
  difficulty: 2
- key: walk-one-use-recall-1
  concept: walk-one-use
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Your classes are ready. How do you find out what is missing?
  typed: true
  text: Follow {{one}} complete use from its start to its {{end}}.
  decoys:
  - every
  - name
  accept:
  - - One
    - '1'
    - a
    - a single
  - - End
    - finish
  reference_answer: The walk stops where nobody can do the next step.
  difficulty: 1
- key: walk-one-use-recall-2
  concept: walk-one-use
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You walk through one use. What do you ask at each step?
  typed: true
  text: '{{Who}} does this, and which {{facts}} does it need?'
  decoys:
  - Why
  - prices
  accept:
  - - who
    - Which class
    - which class
  - - Facts
    - fact
    - data
    - information
    - info
  reference_answer: If there is no answer to one of the two, something is missing.
  difficulty: 1
- key: walk-one-use-apply-1
  concept: walk-one-use
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A vet has the classes Animal and Owner. At each visit, an animal is weighed. You walk through one use,
    and the vet asks: "What did it weigh in March?" Nobody knows. Where does the weight belong?'
  options:
  - text: In a Visit, with the animal and the date
    correct: true
  - text: In the Animal, as one value that is always up to date
    note: Then each new visit writes over the last weight, and March is gone.
  - text: In the Owner, because the owner pays for the visit
    note: An owner can have several animals. And paying has nothing to do with the weight.
  reference_answer: The weight belongs to one animal on one day, so to the two together.
  difficulty: 2
- key: who-knows-what-connect-1
  concept: who-knows-what
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Ana brings a bike back. Your walk asks: "Is there still a place for it?" Which class answers?'
  options:
  - text: The station where Ana stands
    correct: true
  - text: The hire, because this step ends it
    note: It knows the rider, the bike and the start, but nothing about places.
  - text: The rider, because Ana can see it
    note: Ana is a person who can look. The class Rider has no fact about places.
  reference_answer: The walk finds the question. "Who holds the facts?" finds the class.
  difficulty: 3
- key: who-knows-what-do-1
  concept: who-knows-what
  kind: check
  dimension: application
  format: sort
  prompt: A cinema has the classes Room, Show and Ticket. A show is one film at one time. Each fact gets one home.
    Which class holds it?
  groups:
    Room:
    - How many seats there are
    - If there is a lift to it
    Show:
    - At what time the film begins
    - Which tickets were sold for this film
    Ticket:
    - The one seat that a guest may use
    - What this guest has paid
  replies:
  - piece: How many seats there are
    note: The seats stay the same, whatever film is on.
  - piece: If there is a lift to it
    note: This is about the building, and not about a film.
  - piece: At what time the film begins
    note: In one room, several films begin on the same day.
  - piece: Which tickets were sold for this film
    note: One ticket knows only about itself.
  - piece: The one seat that a guest may use
    note: Each guest has another seat.
  - piece: What this guest has paid
    note: Another guest may have paid less.
  reference_answer: 'Ask of each fact: if I make a second room, show or ticket, for which one can this fact be different?'
  difficulty: 2
- key: who-knows-what-do-2
  concept: who-knows-what
  kind: check
  dimension: application
  format: blanks
  prompt: 'The same cinema: a Room knows its seats, a Show knows its room and its tickets, and a Ticket knows its
    seat and its price. Who gets the job?'
  text: |-
    "Which seat is mine?" is a job for {{Ticket}}
    "How much money came in at 8 o'clock?" is a job for {{Show}}
    To find the free seats, the show asks its {{Room}} how many there are
  decoys:
  - Film
  - Guest
  replies:
  - piece: Film
    gap: 2
    note: The same film can run several times a day.
  - piece: Room
    gap: 2
    note: The room does not know any tickets.
  - piece: Ticket
    gap: 2
    note: One ticket knows only its own price. Who holds all of them?
  - piece: Guest
    gap: 1
    note: There is no such class here. Who holds the seat?
  reference_answer: A show adds up the prices of its tickets. For the seats, it asks its room and keeps no copy.
  difficulty: 2
- key: who-knows-what-do-3
  concept: who-knows-what
  kind: check
  dimension: application
  format: fix
  prompt: Each room should hold its own list of sold seats. `sold_in([['A', 5], ['B', 7]], 'A')` should be `[5]`,
    but it returns `[5, 7]`. Find the line and repair it.
  code: true
  lines:
  - 'class Room:'
  - '    sold = []'
  - '    def sell(self, seat): self.sold.append(seat)'
  - 'def sold_in(sales, name):'
  - '    rooms = {room: Room() for room, seat in sales}'
  - '    for room, seat in sales: rooms[room].sell(seat)'
  - '    return rooms[name].sold'
  wrong: 1
  fix: '    def __init__(self): self.sold = []'
  decoys:
  - '    def __init__(self): sold = []'
  - '    def __init__(self, sold): self.sold = sold'
  replies:
  - piece: '    def __init__(self): sold = []'
    note: Without `self`, this list is gone when `__init__` ends. The code stops with an `AttributeError`.
  - piece: '    def __init__(self, sold): self.sold = sold'
    note: Now each new room needs a list, but `Room()` gives none. The code stops with a `TypeError`.
  reference_answer: The wrong line makes one list for the class, and all rooms share it. With `self.sold`, each
    object has its own.
  difficulty: 2
- key: who-knows-what-solve-4
  concept: who-knows-what
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A gift card knows how much is left on it. `shop(10, [4, 7, 6])` returns `[True, False, True]`: the 7
    euros are too much, and they are not taken off. Complete the code.'
  code: true
  text: |-
    class Card:
        def __init__(self, euros):
            self.euros = euros
        def pay(self, price):
            if price > {{self.euros}}:
                return False
            {{self.euros -= price}}
            return {{True}}
    def shop(euros, prices):
        card = Card(euros)
        return [card.pay(p) for p in prices]
  decoys:
  - euros
  - euros -= price
  - price
  replies:
  - piece: euros
    gap: 1
    note: This name exists only inside `__init__`. Here the code stops with a `NameError`.
  - piece: euros -= price
    gap: 2
    note: '`euros` is no fact of the card. The code stops with an `UnboundLocalError`.'
  - piece: price
    gap: 3
    note: The caller asks if it worked. For `10` and [4, 7, 6] this returns `[4, False, 6]`.
  reference_answer: The card holds the fact, so the card decides. Nobody else changes the amount.
  difficulty: 2
- key: who-knows-what-solve-5
  concept: who-knows-what
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A program for a dog school. Which of these is a class, and which is an object?
  groups:
    A class:
    - The plan for what any dog knows and can do
    - 'What every course has: a day and a trainer'
    An object:
    - Bello, three years old
    - The course on Monday with Ms Ito
  replies:
  - piece: The plan for what any dog knows and can do
    note: From this plan, you can make a hundred dogs.
  - piece: 'What every course has: a day and a trainer'
    note: No day is named yet. It only says that each course has one.
  - piece: Bello, three years old
    note: This is one dog, and its facts have values.
  - piece: The course on Monday with Ms Ito
    note: This is one course, and its facts have values.
  reference_answer: The class says which facts there are. The object has a value for each of them.
  difficulty: 3
- key: who-knows-what-solve-6
  concept: who-knows-what
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A sports club has the address of each member on three lists: at the door, in the office and at the till.
    A member moves, and one letter goes to the old address. What do you change?'
  options:
  - text: One list, and the others ask there
    correct: true
  - text: Three lists, with the date beside each address
    note: You see which address is newer, but only if you compare all the lists. The old ones are still in use.
  - text: Three lists, all written again once a month
    note: For up to a month, the lists can still say different things.
  reference_answer: One fact, one home. This holds for paper as well as for classes.
  difficulty: 3
- key: walk-one-use-do-1
  concept: walk-one-use
  kind: check
  dimension: application
  format: order
  prompt: Walk through one ride with Station, Bike, Rider and Hire. Put the steps in order. One piece is left over.
  items:
  - Ana asks the station at the park for a bike
  - The station picks bike 7, because it works
  - A new hire notes Ana, bike 7 and 9:10
  - Ana rides bike 7 to the port and arrives at 9:40
  - The hire works out 30 minutes
  - Ana pays for the 30 minutes
  decoys:
  - Bike 7 works out what Ana must pay
  replies:
  - piece: Bike 7 works out what Ana must pay
    note: The bike does not know when the ride began. Who does?
  - piece: The hire works out 30 minutes
    before: Ana rides bike 7 to the port and arrives at 9:40
    note: Before the end, nobody can know how long the ride takes.
  reference_answer: Each step has a class that does it, and the facts for it are there.
  difficulty: 2
- key: walk-one-use-do-2
  concept: walk-one-use
  kind: check
  dimension: application
  format: blanks
  prompt: 'A shoe repair shop has two classes. A Customer has a name and a phone number, and a Shoe has a size and
    a colour. Walk through one use: Ben brings a pair of shoes that needs new heels.'
  text: |-
    "New heels" is a job to do. {{Neither}} class has a place for it
    So you add a third class, {{Repair}}
    It notes the customer, the shoes and the {{work}}
    The shoes are ready. To call Ben, the repair asks its {{customer}} for the number
  decoys:
  - Phone
  - shoe
  replies:
  - piece: Phone
    gap: 2
    note: A phone number is one value, and the customer holds it already.
  - piece: shoe
    gap: 4
    note: The shoe knows only its size and its colour.
  - piece: customer
    gap: 3
    note: The customer is there already. What did the walk find missing?
  reference_answer: The work belongs to Ben and the shoes together, on this one visit. So it gets a class of its
    own.
  difficulty: 2
- key: walk-one-use-do-3
  concept: walk-one-use
  kind: check
  dimension: application
  format: fix
  prompt: 'One walk shows the mistake: a bike goes from the park to the port. `day([1, 2], [3], 1)` should be `([1],
    [3, 2])`, but it returns `([1, 2], [3])`. The park always has enough bikes. Find the line and repair it.'
  code: true
  lines:
  - 'class Station:'
  - '    def __init__(self, bikes): self.bikes = bikes'
  - '    def give(self): return self.bikes.pop()'
  - '    def take(self, bike): self.bikes.append(bike)'
  - 'def day(at_park, at_port, rides):'
  - '    park, port = Station(at_park), Station(at_port)'
  - '    for ride in range(rides): park.take(park.give())'
  - '    return park.bikes, port.bikes'
  wrong: 6
  fix: '    for ride in range(rides): port.take(park.give())'
  decoys:
  - '    for ride in range(rides): park.take(port.give())'
  - '    for ride in range(rides): port.take(port.give())'
  replies:
  - piece: '    for ride in range(rides): park.take(port.give())'
    note: This is the way back, from the port to the park. For `[1, 2]`, [3] and 1 this returns `([1, 2, 3], [])`.
  - piece: '    for ride in range(rides): port.take(port.give())'
    note: Now the bike only leaves the port and comes back to it. For `[1, 2]`, [3] and 1 this still returns `([1,
      2], [3])`.
  reference_answer: At each step ask who acts. The park gives the bike, and the port takes it.
  difficulty: 2
- key: walk-one-use-solve-4
  concept: walk-one-use
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A cloakroom gives a number for each coat: 1, 2, 3 and so on. `evening([''red'', ''blue''], [2, 1, 2])`
    returns `[''blue'', ''red'', None]`, because a coat can be picked up only once. Complete the code.'
  code: true
  text: |-
    class Cloakroom:
        def __init__(self):
            self.coats, self.last = {}, 0
        def hand_in(self, coat):
            {{self.last += 1}}
            self.coats[{{self.last}}] = coat
        def pick_up(self, number):
            return self.coats.{{pop}}(number, None)
    def evening(coats, numbers):
        room = Cloakroom()
        for coat in coats: room.hand_in(coat)
        return [room.pick_up(n) for n in numbers]
  decoys:
  - self.last = 1
  - coat
  - get
  replies:
  - piece: self.last = 1
    gap: 1
    note: Then all guests get the same number. For `['red', 'blue']` and [2, 1, 2] this returns `[None, 'blue',
      None]`.
  - piece: coat
    gap: 2
    note: Guests come back with a number, and not with the name of a coat. For `['red', 'blue']` and [2, 1, 2] this
      returns `[None, None, None]`.
  - piece: get
    gap: 3
    note: Then the coat still hangs there after it was picked up. For `['red', 'blue']` and [2, 1, 2] this returns
      `['blue', 'red', 'blue']`.
  reference_answer: 'Walk with one coat: hand it in, get a number, pick it up. After that, the hook must be empty.'
  difficulty: 2
- key: walk-one-use-solve-5
  concept: walk-one-use
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A school has the classes Student and Course. Which facts can stay in one of the two, and which need a
    class of their own?
  groups:
    Stays in one of the two:
    - The birthday of a student
    - The title of a course
    Needs its own class:
    - The mark that Ana got in maths
    - The day on which Ben joined the choir
  replies:
  - piece: The birthday of a student
    note: No course changes a birthday.
  - piece: The title of a course
    note: It is the same for all who take the course.
  - piece: The mark that Ana got in maths
    note: Ana has other marks elsewhere, and others have other marks in maths. So it belongs to the two together.
  - piece: The day on which Ben joined the choir
    note: Ben joined other courses on other days, and others joined the choir on other days.
  reference_answer: A fact about two things together gets a class of its own, such as `Enrolment`.
  difficulty: 3
- key: walk-one-use-solve-6
  concept: walk-one-use
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'Before a new café opens, the team plays one guest: come in, order, eat, pay, leave. At "pay", nobody
    can give change. What do you know now?'
  options:
  - text: Change is missing, and other gaps may still hide
    correct: true
  - text: With some change in the till, the café is ready to open
    note: You have played one guest. What about a guest with a pram, or a full house?
  - text: The guest should have paid by card, so all is fine
    note: Many guests will bring cash. The gap is in the café, and not in the guest.
  reference_answer: One walk shows the gaps on one way. Then play an awkward guest.
  difficulty: 3
---

## Who holds the facts? {#who-knows-what}
<!-- locator: Idea 1 -->
<!-- concept: who-knows-what -->
<!-- level: beginner -->

Mia: "People hire bikes at stations. Which classes do you need?"

A **class** is the plan for one kind of thing: what it knows and what it can do. An **object** is one thing made from this plan, such as bike 7.

Sam looks for the things in the story: Bike, Station, Rider. Then Sam gives each fact **one** home. A bike knows if it is broken. A station knows its places, and which bikes stand there.

Now a question: "How many places are free here?" The station holds both facts for the answer. So this is a job for the station.

It is like giving out jobs before a party: whoever has a car fetches the drinks. But friends notice a forgotten job. Classes do not.

<!-- level: intermediate -->

A **class** is the plan for one kind of thing: what it knows and what it can do. An **object** is one thing made from it, such as `Bike(7)`. **Each fact gets one home. Each question goes to the class that holds the facts for the answer.**

```python
class Bike:
    def __init__(self, number):
        self.number = number
        self.broken = False

class Station:
    def __init__(self, places):
        self.places = places
        self.bikes = []

    def free_places(self):
        return (self.places
                - len(self.bikes))

    def ready(self):
        return [b.number
                for b in self.bikes
                if not b.broken]
```

`self` is the object itself. So each station has its own list. For `ready`, the station asks each of its bikes.

At a party, whoever has a car fetches the drinks. But friends notice a forgotten job, and classes do not.

<!-- level: advanced -->

**Not every noun is a class.** The colour of a bike is one value, and nobody asks it anything. So it stays a fact inside `Bike`.

**Why only one home?** Say that bike 7 also notes its station. After a ride, somebody changes one note and forgets the other. Now two answers are possible, and nobody knows which one is right.

**A question about many stations**, such as "Which one has a bike for me?", needs a class that holds all stations, perhaps `City`.

**Settle the size first.** Ask Mia: "Do prices belong to the task? Can a rider book in advance?" Then say what you leave out.

**Start with three or four classes.** Say one sentence for each: "A station knows its places and its bikes."


## One ride, start to end {#walk-one-use}
<!-- locator: Idea 2 -->
<!-- concept: walk-one-use -->
<!-- level: beginner -->

Sam has Bike, Station and Rider. Now Sam plays one ride from start to end.

Ana takes bike 7 at the park at 9:10. The station gives it out. At 9:40, Ana brings it to the port. That station takes it in. Now Ana wants to pay for 30 minutes. But who knows that the ride began at 9:10? **Nobody.**

So something is missing: a **Hire**. It notes the rider, the bike and the start.

Follow **one complete use**. At each step ask: "**Who** does this, and which **facts** does it need?"

It is like playing a day in a shop before it opens. You notice that there are no bags. But one play shows one day, and not all of them.

<!-- level: intermediate -->

Ana takes bike 7 at 9:10 and brings it back at 9:40. **Follow one complete use from start to end. At each step ask: who does this, and which facts does it need?**

1. Give out bike 7: the station can do it.
2. Take it in: the other station can do it.
3. Work out the price: **nobody knows the start.**

The start belongs neither to the bike nor to Ana alone, but to **the two together**. A fact about two things together gets a class of its own:

```python
class Hire:
    def __init__(self, rider, bike,
                 start):
        self.rider = rider
        self.bike = bike
        self.start = start

    def minutes(self, end):
        return end - self.start
```

Before a shop opens, you can play one day in it, and notice that there are no bags. But one play shows only one day.

<!-- level: advanced -->

**Why not note the start in the bike?** It has room for one start. The next ride writes over it, and then nobody can check an old bill. With a Hire for each ride, all rides stay.

**Then walk an awkward use.** Ana comes to the port, and all places are taken. Who notices? The station, because it knows its places and its bikes. What happens then? That is a question for Mia, and not for you to guess.

**Good second walks:** the thing is full, it is empty, somebody comes twice, somebody never comes back.

**In the round:** walk aloud, and point at the class that acts. A sentence such as "then the system does it" hides a gap. Ask yourself which class that is.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Class-responsibility-collaboration card](https://en.wikipedia.org/wiki/Class-responsibility-collaboration_card), on Wikipedia: planning classes with paper cards.
- [Classes and Methods](https://allendowney.github.io/ThinkPython/chap15.html), in Think Python by Allen Downey: how to write classes in Python.
- The lesson "Leading an open question" in [System Design Interview](/pathways/system-design-interview) shows how to settle what belongs to the task. "Tables with keys" in [Databases and SQL](/pathways/databases-and-sql) gives facts a home in tables.
