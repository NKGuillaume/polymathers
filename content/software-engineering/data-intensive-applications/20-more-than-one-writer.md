---
slug: more-than-one-writer
title: More than one writer
objectives:
- Trace two writes that do not know of each other and settle them
- Tell from version vectors whether two values are in conflict
- Work out what overlapping quorums guarantee, and what they do not
concepts:
- write-conflicts
- version-vectors
- quorum-reads-and-writes
exercises:
- key: write-conflicts-do-1b
  concept: write-conflicts
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two branches each have a copy of the same customer card. The line between them is down, and each branch
    changes its copy. In which case can both changes be kept without asking anybody?
  options:
  - text: Both change the address, each to a different street
    note: A customer has one address here. Which of the two streets should stand on the card?
  - text: One changes the address, the other the phone number
    correct: true
  - text: One deletes the card, the other changes the address
    note: Is the card still there or not? One of the two wishes has to give way.
  reference_answer: If two people change different things, both changes fit on one card. If they change the same thing,
    somebody or some rule has to decide.
  difficulty: 1
- key: write-conflicts-do-2b
  concept: write-conflicts
  kind: check
  dimension: application
  format: blanks
  prompt: 'A shop runs in two regions, North and South. Each region accepts orders and has its own copy of the stock.
    Both copies say: 10 lamps. Before they hear of each other, this happens:


    North sells 1 lamp and writes 9 at 10:00:01.

    South sells 3 lamps and writes 7 at 10:00:02.


    Then the regions exchange their values. The rule is "the write with the later time wins".'
  text: 'After the exchange, both regions say {{7}} lamps.

    In fact, {{4}} lamps were sold.

    The stock should be {{6}}.

    The sale in {{North}} has disappeared from the count, and nobody got an error.'
  decoys:
  - '9'
  - '3'
  - South
  replies:
  - piece: '9'
    gap: 1
    note: North wrote 9 at 10:00:01. Is that the later time?
  - piece: '3'
    gap: 2
    note: Only South sold 3. North sold a lamp too.
  - piece: South
    gap: 4
    note: South's write is the one that won.
  - piece: '7'
    gap: 3
    note: That is the value after the exchange. Both sales have to be taken off the 10.
  reference_answer: Both copies are equal again, and both are wrong. The rule chose one of two *results*. What should
    have been combined are the two *sales*.
  difficulty: 3
- key: write-conflicts-do-3b
  concept: write-conflicts
  kind: check
  dimension: application
  format: sort
  prompt: Two regions changed the same data before they heard of each other. In which cases can a program join both
    changes so that nothing is lost and nothing is contradictory?
  groups:
    Join both:
    - Each region put another item into the same basket
    - Each region counted some visitors of the same page
    - Each region added another tag to the same photo
    Something must give way:
    - Each region gave room 12 to another guest for Friday
    - Each region set another title for the same report
  replies:
  - piece: Each region put another item into the same basket
    note: A basket can hold both items.
  - piece: Each region counted some visitors of the same page
    note: The visitors of both regions can be added up.
  - piece: Each region added another tag to the same photo
    note: A photo can have both tags.
  - piece: Each region gave room 12 to another guest for Friday
    note: A list with both guests is easy to make. But where does the second one sleep?
  - piece: Each region set another title for the same report
    note: A report has one title.
  reference_answer: Adding things joins well. A thing that can exist only once does not. For such rules, it is better
    to ask one place before saying yes.
  difficulty: 2
- key: write-conflicts-do-4b
  concept: write-conflicts
  kind: check
  dimension: comprehension
  format: choice
  prompt: The rule is "the write with the later time wins". The clock in South is 5 seconds fast. At 10:00:00, South
    sets the price of a lamp to 20. Three seconds later, North sees this price and corrects it to 25. Both writes
    carry the time of their own clock. Which price remains?
  options:
  - text: 25, because North wrote after South
    note: That is true in the real world. Which times stand on the two writes?
  - text: Neither, because the times cannot be compared
    note: 'They can: 10:00:05 and 10:00:03. The rule simply compares them.'
  - text: 20, although it is the older one
    correct: true
  reference_answer: South's write carries 10:00:05, and North's carries 10:00:03. So the correction is thrown away,
    although North had even seen the older price. The rule is only as good as the clocks.
  difficulty: 3
- key: version-vectors-do-1
  concept: version-vectors
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Three cards lie on a kitchen table. Card A says: "Buy 2 lamps." Card B says: "Buy 3 lamps. I have read
    A." Card C says: "Buy 4 lamps. I have read A." Which cards still count?'
  options:
  - text: Only C, since it asks for the most lamps
    note: A larger number of lamps is not a newer card. C does not say that its writer has read B.
  - text: All three, since each card says something else
    note: The writers of B and C both knew card A and replaced it. So A is out.
  - text: B and C, and they contradict each other
    correct: true
  reference_answer: B and C both contain what A knew, so A is replaced. B and C did not know of each other, so somebody
    has to settle it.
  difficulty: 1
- key: version-vectors-do-2
  concept: version-vectors
  kind: check
  dimension: application
  format: blanks
  prompt: 'Two regions, North and South, may both change the sector of a company. Each value carries two counters:
    [changes made in North, changes made in South]. If a region changes the value, it takes the counters of the value
    that it has seen and adds 1 to its own.


    North sets "Energy": [1, 0]. This is copied to South.'
  text: 'South changes it to "Oil", having seen [1, 0]. The new value carries {{[1, 1]}}.

    Before this reaches North, North changes "Energy" to "Power". The new value carries {{[2, 0]}}.

    Each of the two is higher in one place, so they are {{in conflict}}.

    A person in North sees both and saves "Oil and power". This value carries {{[3, 1]}}.'
  decoys:
  - '[2, 1]'
  - '[0, 1]'
  - one after the other
  replies:
  - piece: '[2, 1]'
    gap: 4
    note: This is the highest of each place. But the save in North is a change too.
  - piece: '[2, 1]'
    gap: 1
    note: South has seen one change by North, not two.
  - piece: '[2, 1]'
    gap: 2
    note: North has not heard of the change in South.
  - piece: '[0, 1]'
    gap: 1
    note: South had seen the change by North, and it must say so.
  - piece: one after the other
    gap: 3
    note: Then one of them would be at least as high in both places.
  reference_answer: '[3, 1] is at least as high as [1, 1] and [2, 0] in both places. So every copy that receives it
    may throw both older values away.'
  difficulty: 4
- key: version-vectors-do-3
  concept: version-vectors
  kind: check
  dimension: application
  format: blanks
  prompt: 'Compare two version vectors of the same length. The vector `a` contains everything that `b` knows if it
    is at least as high in each place.


    Example: `compare([2, 0], [1, 1])` returns `''conflict''`.


    Three pieces in the bank are mistakes.'
  text: "def compare(a, b):\n    a_knows_b = all(x >= y for x, y in zip(a, b))\n    b_knows_a = {{all}}({{y >= x}}\
    \ for x, y in zip(a, b))\n    if a_knows_b and b_knows_a:\n        return 'same'\n    if a_knows_b:\n        return\
    \ {{'a is newer'}}\n    if b_knows_a:\n        return {{'b is newer'}}\n    return {{'conflict'}}"
  decoys:
  - any
  - y > x
  - '''merge a and b'''
  code: true
  replies:
  - piece: any
    gap: 1
    note: Now one higher place is enough to call `b` newer. `compare([2, 0], [1, 1])` returns `'b is newer'`.
  - piece: y > x
    gap: 2
    note: This asks for more in every place, so an equal place spoils it. `compare([1, 0], [1, 1])` returns `'conflict'`.
  - piece: '''merge a and b'''
    gap: 5
    note: This names something to do and not what the vectors show. `compare([2, 0], [1, 1])` returns `'merge a and
      b'`.
  reference_answer: There are four possible answers, and "conflict" is one of them. A comparison of two times would
    always name a winner.
  difficulty: 4
- key: version-vectors-do-4
  concept: version-vectors
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two values of one record carry the vectors [3, 1] and [2, 4]. A developer adds up the counters, gets 4 and
    6, and keeps the second value "because it has more changes". What is lost?
  options:
  - text: Nothing, since the larger sum always contains the smaller one
    note: 'Look at the first place: 3 against 2.'
  - text: A change by the first region that the second value never saw
    correct: true
  - text: Nothing, since values with different sums cannot be in conflict
    note: The sum hides who made the changes. Compare place by place.
  reference_answer: The first region has made 3 changes, and the second value knows of only 2. Each value has something
    that the other lacks. A vector finds the conflict, and a single number hides it.
  difficulty: 3
- key: quorum-reads-and-writes-do-1b
  concept: quorum-reads-and-writes
  kind: check
  dimension: comprehension
  format: choice
  prompt: You tell a piece of news to only 2 of your 5 friends. Later somebody who does not know whom you told wants
    to be sure to meet at least one who knows it. How many friends must they ask?
  options:
  - text: Two, as many as you have told
    note: They may pick two of the three who have not heard it.
  - text: Three, since that is more than half
    note: Three friends have not heard it. They may pick exactly these three.
  - text: Four
    correct: true
  reference_answer: Three friends do not know the news, so only the fourth is certain to help. The fewer you tell,
    the more they must ask.
  difficulty: 1
- key: quorum-reads-and-writes-do-2b
  concept: quorum-reads-and-writes
  kind: check
  dimension: application
  format: blanks
  prompt: 'A store keeps 3 copies, A, B and C, and has no leader. A write must be confirmed by 2 copies, and a read
    must ask 2 copies. All copies hold version 7: ALD = 24. Now version 8, ALD = 25, is written. C is switched off,
    and A and B confirm. Then C comes back. A reader asks B and C.'
  text: 'B answers with version {{8}}, and C answers with version {{7}}.

    The reader takes the higher version and shows {{25}}.

    Then it sends version 8 to copy {{C}}, which was behind.'
  decoys:
  - '24'
  - A
  - '9'
  replies:
  - piece: '24'
    gap: 3
    note: That is the value of version 7. One of the two answers is newer.
  - piece: A
    gap: 4
    note: A has confirmed version 8. Which of the two answers was old?
  - piece: '9'
    gap: 1
    note: No one has written version 9.
  reference_answer: The write was on A and B, and the reader asked B and C. The two groups share B, and that is enough
    to find version 8. Bringing C up to date is called read repair.
  difficulty: 2
- key: quorum-reads-and-writes-do-3b
  concept: quorum-reads-and-writes
  kind: check
  dimension: application
  format: blanks
  prompt: 'A store has 3 copies, A, B and C. Writes and reads each use 2 of them. All hold version 7: ALD = 24. A
    write of version 8, ALD = 25, is under way. It has reached A, but not yet B and C. Now two readers come, one after
    the other. Nobody repairs old copies.'
  text: 'Reader 1 asks A and B and takes the higher version. Reader 1 sees {{25}}.

    Reader 1 is done. Then Reader 2 asks B and C and sees {{24}}.

    So the later reader got the {{older}} price.

    And yet the groups are large enough: 2 + 2 is {{4}}, which is more than 3.'
  decoys:
  - '3'
  - newer
  - 'no'
  replies:
  - piece: '3'
    gap: 4
    note: 3 is the number of copies. Add the two groups.
  - piece: newer
    gap: 3
    note: Compare the prices with their versions.
  - piece: 'no'
    gap: 3
    note: Both readers got a price. Compare the two.
  - piece: '24'
    gap: 1
    note: A already has version 8.
  - piece: '25'
    gap: 2
    note: Have B or C received version 8?
  reference_answer: 'The overlap holds for writes that are complete. This write was not. So an overlap alone does
    not make the store behave like one single copy: there, no reader would see an older value after another has seen
    the newer one.'
  difficulty: 4
- key: quorum-reads-and-writes-do-4b
  concept: quorum-reads-and-writes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A key normally lives on the copies A, B and C, and writes and reads each use 2 of them. A and B cannot be
    reached. To avoid an error, the store lets C and a stand-in, D, confirm a write. Then A and B can be reached again.
    D has not passed the write on yet. A reader asks A and B. What does the reader get?
  options:
  - text: The new value, since 2 + 2 is more than 3
    note: The rule counts only A, B and C. How many of these three have the write?
  - text: The old value, since A and B never saw the write
    correct: true
  - text: The new value, since D is asked as well as A and B
    note: D is only a stand-in. A normal read of this key does not go there.
  reference_answer: Stand-ins keep the store open for writes. But then the groups for writing and reading need not
    share a copy. This is called a sloppy quorum.
  difficulty: 4
- key: write-conflicts-recall-1
  concept: write-conflicts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When are two writes concurrent?
  options:
  - text: When neither knew about the other
    correct: true
  - text: When they happen in the same second
    note: They may be hours apart, if both sides were offline.
  - text: When they are made by the same person
    note: Who made them plays no part.
  reference_answer: Knowledge counts, not the time on the clock.
  difficulty: 1
- key: write-conflicts-recall-2
  concept: write-conflicts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the danger of "last write wins"?
  options:
  - text: The copies never become equal
    note: They do. All of them keep the same winner.
  - text: A change is lost, and nobody is told
    correct: true
  - text: Every write has to wait for a person
    note: It runs by itself, which is its attraction.
  reference_answer: Both writers were told "saved", but only one change survives.
  difficulty: 1
- key: write-conflicts-apply-1
  concept: write-conflicts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A notes app works offline on a phone and a laptop. Two notes were *added*, one on each. What is the best
    way to settle it?
  options:
  - text: Keep both notes
    correct: true
  - text: Keep the one with the later timestamp
    note: This throws away a note for no reason.
  - text: Refuse to sync until one is deleted
    note: The two notes do not get in each other's way.
  reference_answer: Additions merge well. Only changes to the *same* note need a decision.
  difficulty: 2
- key: write-conflicts-solve-3
  concept: write-conflicts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Two copies counted visits while they were apart. Both started at the same number, and then each counted
    its own visits. The result must contain all visits once.


    Now `merged(10, 13, 12)` returns `13`. It should return 15, since 3 and 2 visits were added to 10. Find the line
    to fix.'
  code: true
  lines:
  - 'def merged(start, a, b):'
  - '    from_a = a - start'
  - '    from_b = b - start'
  - '    return max(a, b)'
  wrong: 3
  fix: '    return start + from_a + from_b'
  decoys:
  - '    return a + b'
  - '    return min(a, b)'
  replies:
  - piece: '    return a + b'
    note: This counts the visits from before the split twice. `merged(10, 13, 12)` returns `25`.
  - piece: '    return min(a, b)'
    note: This keeps only the smaller of the two counts. `merged(10, 13, 12)` returns `12`.
  reference_answer: Taking the larger one loses the visits of the other. Adding both counts the first ten twice. What
    must be merged is the *changes*.
  difficulty: 3
- key: write-conflicts-solve-4
  concept: write-conflicts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A data company has a leader in Europe and one in Asia. It wants no conflicts in its company profiles. Find
    the line that lets conflicts in, and fix it.
  lines:
  - Each company profile belongs to one of the two regions.
  - A profile can be read in both regions.
  - A change is accepted by the region that is nearest to the user.
  - Each region sends its changes to the other one.
  wrong: 2
  fix: A change is sent to the region that owns the profile.
  decoys:
  - A change is sent to both regions by the user at the same moment.
  - A change is accepted by the region with the later clock.
  replies:
  - piece: A change is sent to both regions by the user at the same moment.
    note: Two users may do this at once, and the changes arrive in a different order in each region.
  - piece: A change is accepted by the region with the later clock.
    note: Then two users can still change the same profile in two places.
  reference_answer: 'If all changes to one record go through one leader, they stand in one order. The price: a user
    in Asia may have to wait for Europe. And if the owner region fails, its records need a new owner, and in that
    moment conflicts are possible again.'
  difficulty: 3
- key: version-vectors-recall-1
  concept: version-vectors
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does each number in a version vector count?
  options:
  - text: The seconds since the last change at one of the copies
    note: There is no time in it at all. That is its strength.
  - text: The readers who have seen the value at one of the copies
    note: Reading changes nothing. Only writing counts.
  - text: The changes that were made at one of the copies
    correct: true
  reference_answer: There is one counter for each copy that accepts writes. Together they say which changes a value
    already contains.
  difficulty: 1
- key: version-vectors-recall-2
  concept: version-vectors
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two values carry version vectors. What do the vectors tell you?
  options:
  - text: Whether one value was written with knowledge of the other
    correct: true
  - text: Which of the two values is the right one for the users of the data
    note: They know nothing about the meaning. If there is a conflict, a program or a person must decide.
  - text: At what time of day each of the two values was written
    note: A vector holds counters and no times.
  reference_answer: They sort values into "replaces" and "in conflict". Settling the conflict is another task.
  difficulty: 1
- key: version-vectors-solve-1
  concept: version-vectors
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Two copies of a basket carry the version vectors X and Y. How do they relate?
  groups:
    X is newer:
    - X = [2, 1], Y = [1, 1]
    - X = [4, 3], Y = [3, 3]
    Y is newer:
    - X = [1, 2], Y = [1, 3]
    In conflict:
    - X = [2, 0], Y = [1, 1]
    - X = [0, 3], Y = [2, 1]
  replies:
  - piece: X = [2, 1], Y = [1, 1]
    note: 'Compare place by place: 2 with 1, and 1 with 1.'
  - piece: X = [4, 3], Y = [3, 3]
    note: The second place is equal. The first decides.
  - piece: X = [1, 2], Y = [1, 3]
    note: The first place is equal. The second decides.
  - piece: X = [2, 0], Y = [1, 1]
    note: X is higher in the first place. Who is higher in the second?
  - piece: X = [0, 3], Y = [2, 1]
    note: Y is higher in the first place. Who is higher in the second?
  reference_answer: If one vector is at least as high everywhere, it replaces the other. If each is higher somewhere,
    both have to be kept.
  difficulty: 2
- key: version-vectors-solve-2
  concept: version-vectors
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Three copies of a database accept writes. A reader finds two values for the same key, with the vectors [4,
    1, 0] and [4, 0, 3]. Type the missing parts.
  typed: true
  accept:
  - - In conflict
    - IN CONFLICT
    - concurrent
    - Concurrent
    - CONCURRENT
    - conflicting
    - Conflicting
    - CONFLICTING
    - a conflict
    - A conflict
    - A CONFLICT
    - siblings
    - Siblings
    - SIBLINGS
    - in a conflict
    - In a conflict
    - IN A CONFLICT
    - simultaneous
    - Simultaneous
    - SIMULTANEOUS
  - - one
    - One
    - ONE
  - - three
    - Three
    - THREE
  - - five
    - Five
    - FIVE
  text: 'The two values are {{in conflict}}.

    The reader merges them. The highest number in the second place is {{1}}, and in the third place it is {{3}}.

    The merged value is saved at the first copy, so the number in the first place becomes {{5}}.'
  decoys:
  - '4'
  - '0'
  - '8'
  - one after the other
  replies:
  - piece: one after the other
    gap: 1
    note: The first is higher in the second place. The other one is higher in the third.
  - piece: '4'
    gap: 4
    note: 4 was the highest before. Saving is one more change at this copy.
  - piece: '0'
    gap: 2
    note: Take the higher of 1 and 0.
  - piece: '8'
    gap: 4
    note: The numbers are not added. Both 4s count the same four changes.
  reference_answer: '[5, 1, 3] covers both older vectors. When it reaches the other copies, they drop the two old
    values.'
  difficulty: 4
- key: version-vectors-solve-3
  concept: version-vectors
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A store keeps both values when two writes of a basket are in conflict. Put in order how the conflict is
    found and settled.
  items:
  - Two regions change the basket before they hear of each other
  - A copy receives both values and sees that neither vector covers the other
  - It keeps both values
  - A reader gets both values and joins the items
  - The reader saves the joined basket with a vector that covers both
  - The copies throw the two old values away
  replies:
  - piece: It keeps both values
    before: A copy receives both values and sees that neither vector covers the other
    note: Until the vectors are compared, it might be a normal newer version.
  - piece: The reader saves the joined basket with a vector that covers both
    before: A reader gets both values and joins the items
    note: What would be saved?
  - piece: The copies throw the two old values away
    before: The reader saves the joined basket with a vector that covers both
    note: Before that, each old value still contains something that is nowhere else.
  reference_answer: The database can find the conflict. How to join two baskets is known only to the program that
    understands baskets.
  difficulty: 3
- key: quorum-reads-and-writes-recall-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must be true so that reads and writes overlap?
  options:
  - text: $w + r > n$
    correct: true
  - text: $w + r = n$
    note: Then the two groups can be entirely separate.
  - text: $w > r$
    note: With $n = 5$, $w = 2$ and $r = 1$ they can miss each other.
  reference_answer: Then there are not enough copies for two separate groups.
  difficulty: 1
- key: quorum-reads-and-writes-recall-2
  concept: quorum-reads-and-writes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is read repair?
  options:
  - text: A reader waits until all of the copies are equal
    note: The answer is given without waiting for this.
  - text: A reader asks the leader for the correct value
    note: There is no leader in this design.
  - text: A reader brings an old copy up to date
    correct: true
  reference_answer: The reader saw both the old and the new value, so it can pass on the new one.
  difficulty: 1
- key: quorum-reads-and-writes-apply-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A store keeps 5 copies, and each write waits for 4 of them. How many copies must a read ask, at least, so
    as to meet the latest write?
  answer: 2
  tolerance: 0
  unit: copies
  reference_answer: $4 + 2 = 6$, which is more than 5. Only one copy can be missing the write, so two cannot both
    be old.
  difficulty: 2
- key: quorum-reads-and-writes-solve-3
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'This read has asked several copies and returns the value with the highest version.


    Example: `newest([{''version'': 6, ''value'': ''old''}, {''version'': 7, ''value'': ''new''}])` returns `''new''`.


    Three pieces in the bank are mistakes.'
  text: "def newest(answers):\n    best = answers[0]\n    for a in answers:\n        if a[{{'version'}}] {{>}} best['version']:\n\
    \            best = {{a}}\n    return best['value']"
  decoys:
  - <
  - '''value'''
  - answers
  code: true
  replies:
  - piece: <
    gap: 2
    note: 'This keeps the lowest version. `newest([{''version'': 6, ''value'': ''old''}, {''version'': 7, ''value'':
      ''new''}])` returns `''old''`.'
  - piece: '''value'''
    gap: 1
    note: 'This compares a word with a number. `newest([{''version'': 6, ''value'': ''old''}, {''version'': 7, ''value'':
      ''new''}])` stops with a `TypeError`.'
  - piece: answers
    gap: 3
    note: 'This takes the whole list and not one answer. `newest([{''version'': 6, ''value'': ''old''}, {''version'':
      7, ''value'': ''new''}])` stops with a `TypeError`.'
  reference_answer: The highest version wins, however many copies are still behind.
  difficulty: 3
- key: quorum-reads-and-writes-solve-4
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A store has 3 copies and needs 2 confirmations for a write. A write of ALD = 26 reaches only copy A, because
    B and C do not answer. The program is told "failed". B and C still hold 25, and soon they answer again. Nobody
    writes again. What can later reads, which ask 2 copies each, return?
  options:
  - text: 25 in every case, since the write was reported as failed
    note: A has stored the 26, and nobody has told A to take it back.
  - text: 25 or 26, depending on the copies that are asked
    correct: true
  - text: 26 in every case, since 2 + 2 is more than 3
    note: A read that asks B and C does not see it.
  reference_answer: '"Failed" means here: not enough confirmations. It does not mean that nothing was written. So
    the program should treat such a write as undecided and may repeat it.'
  difficulty: 4
- key: quorum-reads-and-writes-solve-5
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A store keeps 5 copies. A reader must meet the latest complete write. Reads and writes must both go on if
    one copy is down. And as there are very many reads, each should ask as few copies as possible. Which setting fits?
  options:
  - text: Writes wait for 5 copies, reads for 1
    note: If one copy is down, no write can get 5 confirmations.
  - text: Writes wait for 4 copies, reads for 2
    correct: true
  - text: Writes wait for 3 copies, reads for 2
    note: 3 + 2 is just 5. The reader may ask exactly the two copies that lack the write.
  - text: Writes wait for 2 copies, reads for 4
    note: This overlaps and survives one loss. But each read has to ask 4 copies.
  reference_answer: 4 + 2 = 6 is more than 5. With one copy down, 4 are left, which is enough for both. You move the
    work from the many reads to the few writes.
  difficulty: 3
- key: quorum-reads-and-writes-solve-6
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A store keeps 5 copies. Each write waits for 3 confirmations, and each read waits for 3 answers. Type the
    missing numbers.
  typed: true
  accept:
  - - one
    - One
    - ONE
  - - two
    - Two
    - TWO
  - - three
    - Three
    - THREE
  text: 'A write and a read share at least {{1}} copy.

    Writes still work if {{2}} copies are switched off.

    If {{3}} or more are switched off, neither writes nor reads get enough answers.'
  decoys:
  - '0'
  - '4'
  - '5'
  replies:
  - piece: '0'
    gap: 1
    note: 5 copies are not enough for two separate groups of 3.
  - piece: '4'
    gap: 2
    note: Then only one copy is left, and 3 confirmations are needed.
  - piece: '5'
    gap: 2
    note: Then nobody is left.
  - piece: '4'
    gap: 3
    note: It starts earlier. How many are left with one fewer switched off?
  reference_answer: 3 + 3 - 5 = 1 copy in common. And 5 - 3 = 2 copies may be missing.
  difficulty: 2
- key: quorum-reads-and-writes-connect-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A store uses $n = 3$, $w = 2$, $r = 2$. Two clients write different values for the same key at the same
    moment, and each copy keeps every version that it receives. Both writes succeed. What does the overlap guarantee?
  options:
  - text: That the second write is refused by the copies
    note: No copy knows about the other write in time.
  - text: That both values are merged into a single one by the copies
    note: Merging is an extra step, which someone has to define.
  - text: That a reader can see the conflict, not who is right
    correct: true
  reference_answer: The overlap helps to *find* the newest versions. Settling a conflict is a separate task.
  difficulty: 3
- key: quorum-reads-and-writes-connect-2
  concept: quorum-reads-and-writes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A store has 3 copies, and reads and writes use 2 each. A write of version 8 has reached only copy A. Reader
    1 asks A and B and finds version 8. Afterwards, Reader 2 asks B and C and finds version 7. Which extra step prevents
    this?
  options:
  - text: Reader 1 brings B to version 8 before it answers
    correct: true
  - text: Reader 1 waits one second before it answers
    note: B and C may still lack the write after a second, or after an hour.
  - text: Reader 2 asks the same two copies a second time to be sure
    note: B and C would give the same answer again.
  reference_answer: Then version 8 is on two copies before anybody has seen it, and every later group of two meets
    it. A classic paper of 1995 builds a register out of majorities in this way. The price is a second round of messages
    for such a read.
  difficulty: 5
- key: write-conflicts-distinguish-1
  concept: write-conflicts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: North and South both accept writes and send them to each other. Which cases are a write conflict, and which
    are only replication lag?
  groups:
    Write conflict:
    - Each region renames the same file while the line is down
    - Each region sells seat 7 before it hears from the other
    Only lag:
    - South does not yet show a file that North just added
    - South shows North's old price for 2 seconds
  replies:
  - piece: Each region renames the same file while the line is down
    note: Neither write knew of the other. Waiting settles nothing.
  - piece: Each region sells seat 7 before it hears from the other
    note: Two writes of one thing, made without knowing of each other.
  - piece: South does not yet show a file that North just added
    note: There is one write. It is still on its way.
  - piece: South shows North's old price for 2 seconds
    note: Only North wrote. South catches up by itself.
  reference_answer: A conflict needs two writes that did not know of each other. A copy that is just behind becomes right
    by waiting.
  difficulty: 3
- key: write-conflicts-transfer-1
  concept: write-conflicts
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A store room shows 40 boxes on two tablets, which then go offline. On A, 12 boxes arrive and 5 leave. Later,
    on B, 8 leave and 2 arrive. Each tablet saves its new total. On reconnecting, the later total wins. By how many boxes
    is the count wrong?
  answer: 7
  tolerance: 0
  unit: boxes
  reference_answer: A saves 47 and B saves 34. All changes together give 40 + 12 - 5 - 8 + 2 = 41, so 34 is 7 boxes short.
  difficulty: 3
- key: version-vectors-distinguish-1
  concept: version-vectors
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The vectors are [North, South]. North saves a price of 20 with [1, 0], at 10:09 by its clock, which runs fast.
    South receives it and saves 25 with [1, 1], at 10:02 by its clock.
  text: The vectors show that {{25}} is the newer price. A rule that keeps the later clock time keeps {{20}}. By their
    vectors, the two values are {{not in conflict}}.
  decoys:
  - in conflict
  - '45'
  replies:
  - piece: '20'
    gap: 1
    note: '[1, 1] contains everything that [1, 0] does, and one change more.'
  - piece: '25'
    gap: 2
    note: 10:02 is earlier than 10:09.
  - piece: in conflict
    gap: 3
    note: '[1, 1] is at least as high as [1, 0] in both places.'
  reference_answer: A version vector says who had seen what. A clock time says only what some clock showed.
  difficulty: 3
- key: version-vectors-transfer-1
  concept: version-vectors
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A notes app syncs a phone, a laptop and a tablet. The vectors are [phone, laptop, tablet]. The server holds
    five versions of a note: [1,0,0], [2,0,0], [2,1,0], [0,0,1] and [1,0,1]. A version may be deleted if another contains
    all its changes. Which must stay?'
  options:
  - text: '[2,1,0] and [1,0,1]'
    correct: true
  - text: Only [2,1,0]
    note: It has not seen the tablet change that [1,0,1] holds.
  - text: '[2,1,0], [1,0,1] and [0,0,1]'
    note: '[1,0,1] is at least as high as [0,0,1] in every place.'
  reference_answer: '[2,1,0] covers [1,0,0] and [2,0,0], and [1,0,1] covers [0,0,1]. Of the two that remain, each has
    a change that the other lacks.'
  difficulty: 3
- key: quorum-reads-and-writes-distinguish-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: No write is under way, and there are no stand-ins. n is the number of copies, w the confirmations for a write
    and r the copies that a read asks. In which settings does every read meet the latest complete write?
  groups:
    Always:
    - n = 3, w = 2, r = 2
    - n = 5, w = 4, r = 2
    - n = 5, w = 3, r = 3
    Not always:
    - n = 5, w = 2, r = 3
    - n = 4, w = 2, r = 2
    - n = 7, w = 4, r = 3
  replies:
  - piece: n = 3, w = 2, r = 2
    note: 2 + 2 is more than 3.
  - piece: n = 5, w = 4, r = 2
    note: 4 + 2 is more than 5.
  - piece: n = 5, w = 3, r = 3
    note: 3 + 3 is more than 5.
  - piece: n = 5, w = 2, r = 3
    note: 2 + 3 is only 5. The read can ask exactly the other three.
  - piece: n = 4, w = 2, r = 2
    note: 2 + 2 is only 4. The two groups can be apart.
  - piece: n = 7, w = 4, r = 3
    note: 4 + 3 is only 7.
  reference_answer: What counts is w + r > n. Neither many copies nor a large w is enough by itself.
  difficulty: 3
- key: quorum-reads-and-writes-transfer-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A store keeps 6 copies of each record, 2 in each of 3 buildings. A write needs 4 confirmations and a read needs
    3 answers. There are no stand-ins.
  text: With one building dark, {{4}} copies are left and writes {{go on}}. If one more copy then fails, reads work and
    writes {{stop}}. With two buildings dark, reads {{fail as well}}.
  decoys:
  - '5'
  - '3'
  - still work
  replies:
  - piece: '5'
    gap: 1
    note: A building holds 2 of the 6 copies.
  - piece: '3'
    gap: 1
    note: Only one building, with 2 copies, is dark.
  - piece: still work
    gap: 4
    note: 2 copies are left, and a read needs 3.
  reference_answer: Count the copies that are left and compare with 4 and with 3.
  difficulty: 3
---

## Two branches, one card {#write-conflicts}
<!-- locator: Idea 1 -->
<!-- concept: write-conflicts -->
<!-- level: beginner -->

A firm has two branches. Each has a copy of every customer card. Until now, only one office was allowed to change cards. But the line to it was often down, so both branches may now write.

One day the line between the branches is broken. Branch 1 changes Ana's address to Harbour Street. Branch 2 changes it to Mill Lane.

In the evening, the line works again. Two cards, two addresses. Which is right?

Neither branch made a mistake. Neither could know of the other. This is a **conflict**.

In a database, the branches are two machines that both accept writes, for example one in Europe and one in Asia.

What do you gain? Writing goes on when the line is down, and users write to a machine near them.

What do you pay? Sooner or later, two changes collide. You need a rule for that *before* it happens.

<!-- level: intermediate -->

The two branches are two leaders, here the regions North and South. Both hold a stock of 10 lamps. Trace what happens:

1. North sells 1 lamp and writes 9.
2. South has not heard of it, sells 3 lamps and writes 7.
3. The regions exchange their writes. Now they must agree.

The two writes are **concurrent**: neither knew of the other. The time on the clock does not matter.

Four ways to deal with it:

- **Avoid.** All changes to one record go to one region. No conflict can arise.
- **Last write wins.** Keep the write with the later time: 7. Simple, but the sale in North is lost without an error. 6 would be right.
- **Merge.** Combine the *changes*: 10 - 1 - 3 = 6. This works for counters and sets.
- **Keep both** and let the program or a person decide.

Whatever you choose, all copies must end with the same value. They have to **converge**. But equal does not mean right, as the 7 shows.

<!-- level: advanced -->

**Last write wins depends on clocks.** If the clock in South is 5 seconds fast, a correction that North makes 3 seconds later loses. Cassandra works with this rule: each column value carries a timestamp, and the highest one stays. Its documentation says that correct results depend on synchronised clocks. The rule is harmless if each key is written only once.

**Data types that merge.** Counters, sets and texts can be built so that merging gives the same result in any order. They are called CRDTs. For a counter, each region keeps its own number, and the sum is shown. Deletions need care, since a merge can bring back an item that one side removed.

**What merging cannot do.** It cannot protect a rule. If each region sells the last lamp, the merged stock is -1. If each books room 12, the merged list has two guests. Such rules need an agreement before the write.

**Several leaders are more common than they sound.** Each phone with a calendar that works offline is a leader. The line is down for hours, and conflicts are normal.


## Who knew what? {#version-vectors}
<!-- locator: Idea 2 -->
<!-- concept: version-vectors -->
<!-- level: beginner -->

On the kitchen table lie two cards. One says "Buy 2 lamps". The other says "Buy 3 lamps".

There are two possible stories:

- Ben saw the first card and corrected it. Then only the second card counts.
- Ben and Ana wrote at the same time, each in another room. Then the cards contradict each other, and you have to ask.

A time on the cards does not help. Ben may have written later and still not have seen Ana's card.

But if Ben's card says "I have read Ana's first card", all is clear.

Databases do this with small counters. Each writer has its own counter. A value carries the list of all counters: "I contain 2 changes by North and 1 by South."

If one list contains all that the other does, it is newer. If each has something that the other lacks, there is a conflict.

This list is called a **version vector**.

<!-- level: intermediate -->

The note "I have read your card" becomes a list of counters, one for each copy that accepts writes. Here it is [North, South].

1. North sets the sector to "Energy": **[1, 0]**. It is copied to South.
2. South has seen [1, 0] and writes "Oil": **[1, 1]**.
3. North has not heard of this and writes "Power": **[2, 0]**.

Now compare place by place:

- [1, 1] against [1, 0]: at least as high everywhere. "Oil" **replaces** "Energy".
- [1, 1] against [2, 0]: the first is higher for South, the second for North. They are **in conflict**, and both are kept. Such values are called **siblings**.

4. A person in North reads both and saves "Oil and power". Take the highest of each place, [2, 1], and add 1 for the write in North: **[3, 1]**.

[3, 1] covers both older vectors. So every copy may now drop them.

For step 4 it matters that the writer sends back the vector that they have read. Otherwise the database would see one more conflict.

<!-- level: advanced -->

**One counter for each copy, not one for each key.** With a single copy, one version number is enough. With several, a single number hides conflicts: [3, 1] and [2, 4] have the sums 4 and 6, and still the first contains a change that the second lacks.

**Names.** "Vector clock" is often used for the same thing. Strictly, vector clocks order events in a system, and version vectors compare copies of data. Texts often mix the two. The Dynamo paper speaks of vector clocks.

**Many clients at one copy.** If two clients write through the same copy, and both had read the same old value, a plain vector cannot always tell which sibling came from which write. Riak added *dotted* version vectors for this, which also record the single write that made each value.

**The cost.** The vector grows with the number of copies that write. And programs must be able to handle several values. If nobody merges the siblings, they pile up.

**What a vector cannot do:** it says that two values are in conflict. It never says which one is right.


## Ask more than one {#quorum-reads-and-writes}
<!-- locator: Idea 3 -->
<!-- concept: quorum-reads-and-writes -->
<!-- level: beginner -->

You tell a piece of news to 3 of your 5 friends. The other two were not there.

Later somebody wants to hear the news. If they ask only *one* friend, they may pick one who does not know.

If they ask *three*, at least one of them knows. Why? Only two do not know. So three people cannot all be without the news.

They may hear old news and new news. Then they take the newer one. That is why each piece of news needs a number.

A database can work like this without a leader:

- The friends are the **copies**.
- A write goes to several copies.
- A read asks several copies and takes the highest version.

If the two groups are large enough, they must share a copy.

But be careful. While you are still telling the news, some know it and some do not. In that moment, two people who ask can get different answers.

<!-- level: intermediate -->

The five friends are $n$ copies. A write counts as done when $w$ copies have confirmed it. A read waits for $r$ answers and takes the highest version. If

$$w + r > n$$

the two groups share at least one copy.

Take A, B, C with $n = 3$, $w = 2$, $r = 2$. All hold version 7, the price 24.

1. Version 8, the price 25, reaches A and B. C is switched off. Two confirmations: done.
2. A reader asks B and C and gets versions 8 and 7. It takes 8 and shows 25.
3. It sends version 8 to C. This is **read repair**.

**But the overlap covers only complete writes.** Say that version 9, the price 26, has so far reached only A. Reader 1 asks A and B: 26. Before B is repaired, Reader 2 asks B and C: 25. The later reader sees the older price, although $2 + 2 > 3$.

A single copy would never do this. The promise "as if there were one copy" is called **linearizability**. An overlap alone does not give it.

<!-- level: advanced -->

**Where old values still come from, with $w + r > n$:**

- A write is under way, as with version 9.
- A write reached fewer than $w$ copies. It is reported as failed but is not undone. Later reads may see it.
- Two writes are concurrent. If clocks decide, the newer one can lose.
- A **sloppy quorum**, as in the Dynamo paper: stand-ins confirm for copies out of reach, and hand the write over later.

**Closing the gap.** A reader can write the newest version back to a majority *before* it answers. This is how a well-known algorithm of 1995 builds a linearizable register. With several writers, each first asks a majority for the highest version. Cassandra repairs a mismatch before it answers a quorum read, so a second quorum read does not go back in time. For a safe "change only if unchanged", it still needs a consensus protocol.

**Where the picture breaks down:** friends who hear two versions can talk about which is newer. Copies compare numbers only. If the numbers come from bad clocks, all of them agree on the wrong one.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on replication with several leaders or none.
- [Dynamo](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf): the paper that made stores without a leader popular, with vector clocks and sloppy quorums.
- [Dynamo in Cassandra](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html): what Cassandra took over and what it does in another way.
- [Version vectors are not vector clocks](https://haslab.wordpress.com/2011/07/08/version-vectors-are-not-vector-clocks/): a short note on two words that are often mixed.
