---
slug: one-long-booking
title: One long booking
objectives:
- Tell whether two stretches of time overlap
- Merge overlapping stretches in one pass
- Count how many are open at the same time
concepts:
- interval-overlap
- merging-intervals
- interval-events
exercises:
- key: interval-overlap-do-1-reason
  concept: interval-overlap
  kind: check
  dimension: comprehension
  format: choice
  prompt: A room can be handed over on the full hour without a break. Which two bookings get in each other's way?
  options:
  - text: 9 to 10 and 10 to 12
    note: The first leaves at 10, just when the second comes. Is the room ever used by both?
  - text: 8 to 9 and 11 to 12
    note: Two hours lie between them.
  - text: 9 to 12 and 10 to 11
    correct: true
  reference_answer: The second lies completely inside the first. From 10 to 11 both want the room.
  difficulty: 1
- key: interval-overlap-do-2-reason
  concept: interval-overlap
  kind: check
  dimension: application
  format: blanks
  prompt: Ana has the room from 9 to 11, and Ben wants it from 10 to 13. Finish the test.
  text: |-
    Does Ana start before Ben ends? 9 is less than {{13}}: yes
    Does Ben start before Ana ends? {{10}} is less than 11: yes
    Two times yes, so there is {{a clash}}
    Both are there from 10 to {{11}}
  decoys:
  - '9'
  - no clash
  replies:
  - piece: no clash
    gap: 3
    note: Each of them starts before the other one ends. When does that happen?
  - piece: '13'
    gap: 4
    note: The shared time stops as soon as one of them leaves. Who leaves first?
  reference_answer: Each starts before the other ends. The shared time runs from the later start to the earlier
    end.
  difficulty: 1
- key: interval-overlap-do-3-rebuild
  concept: interval-overlap
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Two people have booked the same room, each with a start and an end. Return how many hours they share. If they share nothing, return 0.

    Examples: `shared_hours([9, 11], [10, 13])` returns `1`, and `shared_hours([8, 9], [11, 12])` returns `0`.
  code: true
  text: |-
    def shared_hours(first, second):
        start = {{max}}(first[0], second[0])
        end = {{min}}(first[1], second[1])
        return {{max(0, end - start)}}
  decoys:
  - end - start
  - abs(end - start)
  replies:
  - piece: end - start
    gap: 3
    note: If there is a gap, this gets negative. `shared_hours([8, 9], [11, 12])` returns `-2`.
  - piece: min
    gap: 1
    note: 'The earlier start is too early: only one of them is there. `shared_hours([9, 11], [10, 13])` returns
      `4`.'
  - piece: abs(end - start)
    gap: 3
    note: This counts the hours of the gap as shared. `shared_hours([8, 9], [11, 12])` returns `2`.
  reference_answer: From the later start to the earlier end. If that is negative, there is a gap between them, and
    nothing is shared.
  difficulty: 2
- key: interval-overlap-do-4-reason
  concept: interval-overlap
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program says that two bookings clash if the new one **starts** inside the old one. Which clash does
    it miss?
  options:
  - text: A new booking that starts before the old one and ends after it
    correct: true
  - text: A new booking that starts in the old one and ends after it
    note: This one starts inside the old one, so the program sees it.
  - text: A new booking that lies completely inside the old one
    note: This one starts inside the old one, too.
  reference_answer: If the new booking covers the old one, its start lies before it. The rule "each starts before
    the other ends" covers this case.
  difficulty: 2
- key: merging-intervals-do-1-reason
  concept: merging-intervals
  kind: check
  dimension: comprehension
  format: choice
  prompt: The room is booked from 9 to 11, from 10 to 12 and from 14 to 15. In which blocks is it in use?
  options:
  - text: 9 to 12 and 14 to 15
    correct: true
  - text: 9 to 15
    note: From 12 to 14 nobody is there.
  - text: 9 to 11, 10 to 12 and 14 to 15
    note: These are the bookings. Is there a break between the first two?
  reference_answer: The first two overlap and become one block. Between 12 and 14 the room is empty.
  difficulty: 1
- key: merging-intervals-do-2-reason
  concept: merging-intervals
  kind: check
  dimension: application
  format: blanks
  prompt: 'The bookings are sorted by start: 9 to 12, 10 to 11, 11 to 14, 16 to 17. Finish the trace.'
  text: |-
    9 to 12 opens a block
    10 to 11 lies inside. The block ends at {{12}}
    11 to 14 begins inside. The block now ends at {{14}}
    16 to 17 begins after the end, so there is {{a new block}}
    In the end there are {{2}} blocks
  decoys:
  - '11'
  - the same block
  replies:
  - piece: '11'
    gap: 1
    note: A short booking inside a block cannot make the block shorter.
  - piece: the same block
    gap: 3
    note: The room is empty from 14 to 16.
  reference_answer: The end of a block only ever grows. A start after this end opens a new block.
  difficulty: 2
- key: merging-intervals-do-3-rebuild
  concept: merging-intervals
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the blocks of time in which the room is in use, from early to late. Bookings that overlap or touch belong to one block.

    Example: `merge([[9, 12], [16, 17], [11, 14], [10, 11]])` returns `[[9, 14], [16, 17]]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def merge(bookings):
        blocks = []
  - '    for start, end in sorted(bookings):'
  - '        if blocks and start <= blocks[-1][1]:'
  - '            blocks[-1][1] = max(blocks[-1][1], end)'
  - |2-
            else:
                blocks.append([start, end])
  - '    return blocks'
  decoys:
  - '            blocks[-1][1] = end'
  - '    for start, end in bookings:'
  replies:
  - piece: '            blocks[-1][1] = end'
    note: A short booking inside the block would make it shorter. `merge([[1, 4], [2, 3]])` returns `[[1, 3]]`.
  - piece: '    for start, end in bookings:'
    note: Without the sort, an early booking can come after a late one. `merge([[5, 6], [1, 2]])` returns `[[5,
      6]]`.
  reference_answer: Sort by start, and compare each booking with the last block only. The maximum keeps a long block
    long.
  difficulty: 3
- key: merging-intervals-do-4-reason
  concept: merging-intervals
  kind: check
  dimension: comprehension
  format: choice
  prompt: The bookings are sorted by start. Why is it enough to compare each one with the **last** block?
  options:
  - text: Because the older blocks are always shorter
    note: Their length does not matter. Could a later booking still reach them?
  - text: Because each booking overlaps at most one other
    note: One booking can overlap many others. Think about the starts instead.
  - text: Because it starts too late to reach an older block
    correct: true
  reference_answer: An older block was closed when a booking started after its end. All later bookings start later
    still.
  difficulty: 2
- key: interval-events-do-1-reason
  concept: interval-events
  kind: check
  dimension: comprehension
  format: choice
  prompt: Visitors are inside from 9 to 11, from 10 to 12 and from 11 to 13. Somebody who leaves at 11 is not inside
    together with somebody who comes at 11. How many are inside at the same time, at most?
  options:
  - text: '3'
    note: Is there any moment at which the first and the third are both inside?
  - text: '1'
    note: What about half past ten?
  - text: '2'
    correct: true
  reference_answer: Between 10 and 11 there are two, and after 11 there are two others. Never all three.
  difficulty: 1
- key: interval-events-do-2-reason
  concept: interval-events
  kind: check
  dimension: application
  format: blanks
  prompt: 'Visits: 9 to 12, 10 to 11, 11 to 13. A counter goes through the events in the order of time. At the same
    time, leaving is counted before coming. Finish the trace.'
  text: |-
    At 9 one comes in: 1 inside
    At 10 one comes in: {{2}} inside
    At 11 one leaves first: {{1}} inside
    Then, still at 11, one comes in: two inside again
    At 12 and at 13 one leaves: {{0}} inside at the end
  decoys:
  - '3'
  - '-1'
  replies:
  - piece: '3'
    gap: 1
    note: Only the visitors from 9 and from 10 have come so far.
  - piece: '-1'
    gap: 3
    note: Each visitor adds 1 and takes 1 away. What is left when all have gone?
  reference_answer: The counter ends at 0, because everybody who comes in also leaves. If it does not, an event
    is missing.
  difficulty: 2
- key: interval-events-do-3-rebuild
  concept: interval-events
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return how many visitors were inside at the same time, at most. If one leaves at the moment when another one comes, they are not inside together.

    Example: `most_at_once([[9, 12], [10, 11], [11, 13]])` returns `2`.
  code: true
  text: |-
    def most_at_once(visits):
        events = []
        for start, end in visits:
            events.append((start, 1))
            events.append({{(end, -1)}})
        inside = 0
        most = 0
        for time, change in {{sorted(events)}}:
            inside += change
            most = {{max(most, inside)}}
        return most
  decoys:
  - (end, 1)
  - events
  - inside
  replies:
  - piece: (end, 1)
    gap: 1
    note: Then nobody ever leaves. `most_at_once([[1, 2]])` returns `2`.
  - piece: events
    gap: 2
    note: Without the sort, the visits are played one after another, and no two ever meet. `most_at_once([[1, 5],
      [2, 4], [3, 6]])` returns `1`.
  - piece: inside
    gap: 3
    note: This keeps the last number, and in the end everybody has left. `most_at_once([[1, 2]])` returns `0`.
  reference_answer: Each visit becomes two events. In the order of time, the running total is the number of people
    inside.
  difficulty: 3
- key: interval-events-do-4-reason
  concept: interval-events
  kind: check
  dimension: comprehension
  format: choice
  prompt: Booking A overlaps B, and B overlaps C. But A and C do not overlap. How many rooms do the three need?
  options:
  - text: Two, because never more than two run at once
    correct: true
  - text: Three, because all are linked by overlaps
    note: Merged, they form one block. But can A and C use the same room?
  - text: One, because they form one block of time
    note: A and B run at the same time for a while. Can they share a room?
  reference_answer: A and C can use the same room one after the other. What counts is the busiest moment, not the
    length of the block.
  difficulty: 3
- key: interval-overlap-recall-1-reason
  concept: interval-overlap
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When do two bookings overlap?
  options:
  - text: When one starts before the other one starts
    note: That is true of almost any two bookings, such as one at 9 and one at 17.
  - text: When each starts before the other one ends
    correct: true
  - text: When both of them have the same length
    note: The length says nothing about the time of day.
  reference_answer: 'The opposite is easier to see: they do not overlap if one has ended before the other starts.'
  difficulty: 1
- key: interval-overlap-recall-2-reason
  concept: interval-overlap
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'Two people share a room one after the other: one until 11, the next from 11. This is allowed. Which comparison
    belongs in the test for a clash?'
  options:
  - text: start < end, so that 11 and 11 are no clash
    correct: true
  - text: start <= end, so that 11 and 11 are no clash
    note: 11 <= 11 is true. So this test would report a clash.
  - text: Either of them, it makes no difference
    note: It matters exactly in this case, when two bookings only touch.
  reference_answer: 11 < 11 is false, so the test reports no clash.
  difficulty: 2
- key: interval-overlap-solve-1-rebuild
  concept: interval-overlap
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return True if a new booking from `start` to `end` fits between all the others, and
    False if it clashes with one. A booking may start when another one ends. `fits_in([[10, 11]], 9, 12)` should
    return `False`, but returns `True`. Find the line to fix.
  code: true
  lines:
  - 'def fits_in(bookings, start, end):'
  - '    for old_start, old_end in bookings:'
  - '        if old_start <= start < old_end:'
  - '            return False'
  - '    return True'
  wrong: 2
  fix: '        if old_start < end and start < old_end:'
  decoys:
  - '        if old_start < start and end < old_end:'
  - '        if old_start < end or start < old_end:'
  replies:
  - piece: '        if old_start < start and end < old_end:'
    note: This sees only a new booking that lies completely inside. `fits_in([[1, 3]], 2, 5)` returns `True`.
  - piece: '        if old_start < end or start < old_end:'
    note: With "or" nearly everything is a clash. `fits_in([[1, 3]], 3, 4)` returns `False`.
  reference_answer: The new booking from 9 to 12 covers the old one. Its start does not lie inside, but each of
    the two starts before the other one ends.
  difficulty: 3
- key: interval-overlap-solve-2-transfer
  concept: interval-overlap
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Two windows on a screen are given by a stretch from left to right and a stretch from top to bottom. Return True if they cover some area together. Windows that only touch share no area.

    Examples: `windows_overlap([[0, 4], [0, 3]], [[3, 8], [2, 5]])` returns `True`, and `windows_overlap([[0, 4], [0, 3]], [[3, 8], [3, 5]])` returns `False`.

    Type the missing parts.
  code: true
  text: |-
    def stretches_overlap(one, other):
        return {{one[0] < other[1] and other[0] < one[1]}}

    def windows_overlap(first, second):
        wide = stretches_overlap(first[0], second[0])
        high = stretches_overlap(first[1], second[1])
        return wide {{and}} high
  typed: true
  accept:
  - - other[0] < one[1] and one[0] < other[1]
    - max(one[0], other[0]) < min(one[1], other[1])
    - min(one[1], other[1]) > max(one[0], other[0])
    - other[1] > one[0] and one[1] > other[0]
    - one[1] > other[0] and other[1] > one[0]
    - not (one[1] <= other[0] or other[1] <= one[0])
  - - '&'
  decoys:
  - one[0] < other[1] or other[0] < one[1]
  - or
  replies:
  - piece: one[0] < other[1] or other[0] < one[1]
    gap: 1
    note: With "or" one condition is enough, and one of the two is always true. `windows_overlap([[0, 2], [0, 2]],
      [[2, 4], [0, 2]])` returns `True`.
  - piece: or
    gap: 2
    note: Then two windows that stand one above the other would overlap. `windows_overlap([[0, 4], [0, 3]], [[3,
      8], [3, 5]])` returns `True`.
  reference_answer: A window is two intervals. The windows share an area only if both the widths and the heights
    overlap.
  difficulty: 4
- key: interval-overlap-solve-3-recognise
  concept: interval-overlap
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Program A reports two people who hold the same seat at the same time, and a seat is free as soon as
    somebody leaves it. Program B wants to know whether a museum was open without any break, and joins opening
    times that touch. Which comparison does each need between
    the start of one and the end of the other?
  options:
  - text: A needs <=, and B needs <
    note: With <= program A complains when one person leaves at 11 and the next comes at 11.
  - text: Both need <, because a time is a number
    note: For program B, 9 to 11 and 11 to 14 is one stretch without a break. Does 11 < 11 hold?
  - text: A needs <, and B needs <=
    correct: true
  reference_answer: Touching is no clash in A, but it is a connection in B. The task decides, so test the case 11
    and 11.
  difficulty: 3
- key: merging-intervals-recall-1-reason
  concept: merging-intervals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You want to merge overlapping bookings in one pass. By what do you sort them first?
  options:
  - text: By their length
    note: A long booking can lie anywhere in the day.
  - text: By their start
    correct: true
  - text: By their end
    note: Then a long booking that comes late can reach back over several blocks.
  reference_answer: Sorted by start, a new booking can only touch the block that was built last.
  difficulty: 1
- key: merging-intervals-recall-2-reason
  concept: merging-intervals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When a booking joins the last block, the new end is the **larger** of the two ends. Why not simply the
    end of the booking?
  options:
  - text: The booking may end before the block does
    correct: true
  - text: The booking may start before the block does
    note: The list is sorted by start, so that cannot happen.
  - text: Two bookings may have the same end
    note: Then both ways give the same result.
  reference_answer: A booking from 10 to 11 inside a block from 9 to 12 must not shorten the block.
  difficulty: 2
- key: merging-intervals-solve-1-rebuild
  concept: merging-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the pauses between the bookings, when nobody uses the room. There is at least
    one booking. Bookings that touch leave no pause between them. `pauses([[1, 8], [2, 3], [9, 10]])` should return `[[8, 9]]`, but returns `[[3, 9]]`. Find the
    line to fix.
  code: true
  lines:
  - |-
    def pauses(bookings):
        ordered = sorted(bookings)
  - |2-
        busy_until = ordered[0][0]
        found = []
  - '    for start, end in ordered:'
  - '        if start > busy_until:'
  - '            found.append([busy_until, start])'
  - '        busy_until = end'
  - '    return found'
  wrong: 5
  fix: '        busy_until = max(busy_until, end)'
  decoys:
  - '        busy_until = min(busy_until, end)'
  - '        busy_until = max(start, end)'
  replies:
  - piece: '        busy_until = min(busy_until, end)'
    note: This takes the earliest end, so the room seems empty too soon. `pauses([[1, 3], [5, 6], [8, 9]])` returns
      `[[1, 5], [1, 8]]`.
  - piece: '        busy_until = max(start, end)'
    note: The end is always later than the start, so this does the same as the faulty line. `pauses([[1, 8], [2, 3],
      [9, 10]])` returns `[[3, 9]]`.
  reference_answer: The room is busy until the latest end so far. A short booking inside a long one must not set
    this back.
  difficulty: 3
- key: merging-intervals-solve-2-transfer
  concept: merging-intervals
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A wall is painted in strips. Each strip goes from one metre mark to another, and strips may lie on top of each other. No strip begins before 0. Return how many metres of the wall have paint.

    Example: `painted_metres([[2, 5], [4, 7], [9, 10]])` returns `6`.

    Type the missing parts.
  code: true
  text: |-
    def painted_metres(strips):
        metres = 0
        painted_to = 0
        for start, end in {{sorted(strips)}}:
            if end > painted_to:
                metres += end - {{max(start, painted_to)}}
                painted_to = {{end}}
        return metres
  typed: true
  accept:
  - []
  - - max(painted_to, start)
  - - max(painted_to, end)
    - max(end, painted_to)
  decoys:
  - strips
  - start
  - painted_to
  replies:
  - piece: strips
    gap: 1
    note: Without the sort, an early strip can come too late, and its paint is never counted. `painted_metres([[4,
      5], [1, 2]])` returns `1`.
  - piece: start
    gap: 2
    note: This counts metres twice if they were painted before. `painted_metres([[2, 5], [4, 7], [9, 10]])` returns
      `7`.
  - piece: start
    gap: 3
    note: Then the paint seems to stop where the strip begins. `painted_metres([[0, 3], [1, 2]])` returns `4`.
  reference_answer: Each strip only adds the part that lies beyond the paint so far. So shared metres count once,
    and you need no list of blocks.
  difficulty: 4
- key: merging-intervals-solve-3-recognise
  concept: merging-intervals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Question A: at which hours is the room in use at all? Question B: which bookings should be accepted,
    so that **as many as possible** fit into one room without a clash? By what do you sort in each case?'
  options:
  - text: Both by the start, because time runs forward
    note: For B, a booking that starts first may last all day and block everything else.
  - text: A by the start, B by the end
    correct: true
  - text: A by the end, B by the start
    note: For A, a late booking could then reach back over several blocks. For B, think of one that starts first
      and lasts all day.
  reference_answer: For A you follow the blocks from left to right. For B you take the one that ends first, because
    it leaves the most room for the others.
  difficulty: 4
- key: interval-events-recall-1-reason
  concept: interval-events
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You want to know how many visitors are inside at each moment. What does each visit turn into?
  options:
  - text: One event at its start that holds its length
    note: Then nobody would tell the counter when to go down.
  - text: 'Two events: plus 1 at the start, minus 1 at the end'
    correct: true
  - text: One event for each hour that it lasts
    note: That works for full hours only, and a long visit makes many events.
  reference_answer: The counter changes only when somebody comes or goes. So two events for each visit are enough.
  difficulty: 1
- key: interval-events-recall-2-reason
  concept: interval-events
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Someone leaves at 11, and someone else comes at 11. They should **not** count as inside together. Which
    event must be handled first?
  options:
  - text: The one of the visitor who came first today
    note: The counter does not know who is who. It only sees plus and minus.
  - text: The one that comes in
    note: Then the counter shows both for a moment, and the largest number may be too high.
  - text: The one that leaves
    correct: true
  reference_answer: First minus 1, then plus 1. If the events are pairs like (11, -1) and (11, 1), sorting does
    this by itself.
  difficulty: 2
- key: interval-events-solve-1-rebuild
  concept: interval-events
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return how many rooms are needed, if no two bookings may use one room at the same time. A room is free again at the moment when a booking ends. This version keeps the starts and the ends in two sorted lists.

    Example: `rooms_needed([[9, 12], [10, 11], [11, 13]])` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def rooms_needed(bookings):
        starts = sorted(start for start, end in bookings)
        ends = sorted(end for start, end in bookings)
  - |2-
        finished = 0
        most = 0
  - '    for begun, start in enumerate(starts, 1):'
  - |2-
            while ends[finished] <= start:
                finished += 1
  - '        most = max(most, begun - finished)'
  - '    return most'
  decoys:
  - |2-
            while ends[finished] < start:
                finished += 1
  - '        most = max(most, begun)'
  replies:
  - piece: |2-
              while ends[finished] < start:
                  finished += 1
    note: With `<`, a room that gets free at this very moment still counts as taken. `rooms_needed([[1, 2], [2,
      3]])` returns `2`.
  - piece: '        most = max(most, begun)'
    note: This counts all bookings so far and forgets that rooms get free again. `rooms_needed([[5, 6], [1, 2]])`
      returns `2`.
  reference_answer: It does not matter which booking ends, only how many have ended. Begun minus finished is the
    number of rooms in use.
  difficulty: 4
- key: interval-events-solve-2-transfer
  concept: interval-events
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Groups want to ride on a bus. Each entry of `rides` holds the number of people, the stop where they get on and the stop where they get off. Return True if there is always a seat for everybody. At a stop, people get off before others get on.

    Examples: `all_can_sit([[3, 1, 5], [2, 3, 7]], 4)` returns `False`, and `all_can_sit([[3, 1, 5], [2, 5, 7]], 4)` returns `True`.

    Type the missing parts.
  code: true
  text: |-
    def all_can_sit(rides, seats):
        events = []
        for people, get_on, get_off in rides:
            events.append((get_on, people))
            events.append({{(get_off, -people)}})
        on_board = 0
        for stop, change in sorted(events):
            on_board = {{on_board + change}}
            if {{on_board > seats}}:
                return False
        return True
  typed: true
  accept:
  - []
  - - change + on_board
  - - seats < on_board
    - on_board >= seats + 1
  decoys:
  - (get_off, people)
  - change
  - on_board >= seats
  replies:
  - piece: (get_off, people)
    gap: 1
    note: Then the bus gets fuller at the stop where the group leaves. `all_can_sit([[2, 1, 2]], 2)` returns `False`.
  - piece: change
    gap: 2
    note: This forgets everybody who sits in the bus already. `all_can_sit([[3, 1, 5], [2, 3, 7]], 4)` returns `True`.
  - piece: on_board >= seats
    gap: 3
    note: A bus with every seat taken is still fine. `all_can_sit([[2, 1, 2]], 2)` returns `False`.
  reference_answer: The events now carry the size of the group. The bus is too full as soon as the running total
    is above the number of seats.
  difficulty: 4
- key: interval-events-solve-3-recognise
  concept: interval-events
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A swimming pool has a list of visits. Question A: for how many hours was at least one person there? Question
    B: how many lockers were needed, if each visitor holds one for the whole visit? Which pattern fits which question?'
  options:
  - text: 'A: merge the visits. B: count plus and minus'
    correct: true
  - text: 'A: count plus and minus. B: merge the visits'
    note: Merged blocks tell when somebody was there. Do they tell how many?
  - text: Merge the visits for both
    note: For B, a block from 9 to 14 looks the same with 2 visitors or with 200.
  reference_answer: Merging asks "somebody or nobody?". Counting asks "how many?".
  difficulty: 3
- key: interval-events-connect-1-transfer
  concept: interval-events
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You give out rooms one booking after another, sorted by start, and want to know at once whether **any**
    room is free. A room is free again when its booking ends. Which tool from the lesson about the podium helps?
  options:
  - text: A heap with the start times, the latest on top
    note: A room gets free when a booking ends. The starts do not tell you that.
  - text: A heap with the end times, the earliest on top
    correct: true
  - text: A heap with the lengths, the shortest on top
    note: A short booking that began late can end after a long one that began early.
  reference_answer: If the earliest end is not later than the new start, that room is free. If even this one is
    busy, all are.
  difficulty: 4
- key: merging-intervals-connect-2-reason
  concept: merging-intervals
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Looking for two weights with a given sum, you sorted the weights first. For bookings you sort by start
    first. What do you gain in both cases?
  options:
  - text: You can rule out many pairs without checking
    correct: true
  - text: The answer always stands at the start of the list
    note: In both cases you still have to go through the list.
  - text: The program needs no loop any more
    note: There is still one pass, and before it there is the sort.
  reference_answer: Order lets you say "nothing further on can matter here". That turns a comparison of all pairs
    into one pass.
  difficulty: 3
---

## Each starts before the other ends {#interval-overlap}
<!-- locator: Idea 1 -->
<!-- concept: interval-overlap -->
<!-- level: beginner -->

A music room can be booked by the hour. Ana has it from 9 to 11. Ben wants it from 10 to 13. Do they get in each other's way?

You could list all the cases: Ben comes in the middle, Ben leaves in the middle, Ben is there the whole time, and so on. It is easy to forget one.

Ask the other way round: when is there **no** problem? Only in two cases. Either Ana has left before Ben comes, or Ben has left before Ana comes.

So there is a clash exactly when **each of them starts before the other one ends**:

- Ana starts at 9, and Ben ends at 13. Yes.
- Ben starts at 10, and Ana ends at 11. Yes.

Two times yes: they clash.

What if Ben comes at 11, just when Ana leaves? Then Ben does not start **before** the end of Ana's booking. They only meet at the door, and all is well.

What the parts stand for:

- a booking is an **interval**, with a start and an end
- the clash is an **overlap**

<!-- level: intermediate -->

```python
def clash(first, second):
    first_start, first_end = first
    second_start, second_end = second
    return first_start < second_end and second_start < first_end
```

Test it with Ana from 9 to 11:

- **Ben 10 to 13:** 9 < 13 and 10 < 11. They clash.
- **Ben 8 to 14:** 9 < 14 and 8 < 11. Ana lies completely inside, and the test still sees it.
- **Ben 11 to 12:** 9 < 12, but 11 < 11 is false. No clash.

The shared part begins at the **later start** and stops at the **earlier end**:

```python
start = max(first_start, second_start)
end = min(first_end, second_end)
```

For Ana and Ben (10 to 13) that is 10 to 11. If `start` is not before `end`, nothing is shared.

Always settle what happens when two intervals only touch. With `<`, a booking until 11 and one from 11 do not clash. With `<=` they do. The task decides, not the pattern.

<!-- level: advanced -->

The test is a use of De Morgan's rule. No overlap means: `first_end <= second_start or second_end <= first_start`. Turn this around, and "or" becomes "and", and each `<=` becomes `>` with the sides as they are.

It assumes that each interval has a start before its end. An empty interval, such as 10 to 10, lies "inside" 9 to 11 for this test. If empty bookings can occur, refuse them first.

Times on a clock are best stored as **half-open** intervals: the start belongs to the booking, the end does not. Then 9 to 11 and 11 to 12 fit together without a gap and without a clash, and the length is simply end minus start. Days in a calendar are often meant with both ends included. "From Monday to Wednesday" are three days, so there you need `<=`, and the length is end minus start plus 1.

The same test works in more dimensions. Two rectangles on a screen overlap exactly when their widths overlap **and** their heights overlap. Games use this to notice collisions.

To check one new booking against n old ones, n tests are enough. To compare all pairs would take O(n²) tests. The next part avoids that by sorting.


## Sorted by start, only the last block counts {#merging-intervals}
<!-- locator: Idea 2 -->
<!-- concept: merging-intervals -->
<!-- level: beginner -->

A caretaker wants to know when the music room is in use. The bookings are 9 to 12, 16 to 17, 11 to 14 and 10 to 11. From 9 to 14 somebody is always there. So for the caretaker this is **one long booking**.

The list is in no order, so sort it by the start: 9 to 12, 10 to 11, 11 to 14, 16 to 17. Now go through it and keep the block that you are building.

- 9 to 12 opens the first block.
- 10 to 11 lies inside. Nothing changes.
- 11 to 14 begins before 12. The block now goes to 14.
- 16 to 17 begins after 14. There is a break, so a new block begins.

Two blocks: 9 to 14 and 16 to 17.

Why do you never have to look back at older blocks? Because all later bookings start later still. If this one does not reach an old block, no later one does.

What the parts stand for:

- the caretaker's blocks are the **merged intervals**
- sorting by start makes the last block the only one that matters

<!-- level: intermediate -->

```python
def merge(bookings):
    blocks = []
    for start, end in sorted(bookings):
        if blocks and start <= blocks[-1][1]:
            blocks[-1][1] = max(blocks[-1][1], end)
        else:
            blocks.append([start, end])
    return blocks
```

`blocks[-1][1]` is the end of the last block.

- **9 to 12:** no block yet. Blocks: [9, 12]
- **10 to 11:** 10 <= 12. The end is max(12, 11) = 12. Nothing changes.
- **11 to 14:** 11 <= 12. The end is max(12, 14) = 14. Blocks: [9, 14]
- **16 to 17:** 16 <= 14 is false. Blocks: [9, 14], [16, 17]

Two details cause most mistakes:

- **The maximum.** If you write only `end`, the short booking from 10 to 11 would cut the block back to 11.
- **The `<=`.** Here two bookings that touch belong together, because the room is never empty. If a task wants them apart, use `<`.

The clue: stretches with a start and an end, and a question about what they cover together. A different question, how many bookings fit into one room, is the greedy task from Data Structures and Algorithms, where you sort by the end.

<!-- level: advanced -->

**Cost:** O(n log n) for the sort and O(n) for the pass. If the list is sorted by start already, the pass alone is enough.

**Why it is right.** Take a gap between two blocks, say from 14 to 16. When the block that starts at 16 was opened, all bookings before it had ended by 14, because the last block keeps the largest end. All later ones start at 16 or after. So nothing covers the gap, and the two blocks are really apart.

Sorting by the **end** does not work with this loop. With 1 to 3, 5 to 6 and 2 to 8, sorted by end, the last one reaches back over two blocks. You would have to join older blocks again.

Related tasks use the same pass:

- **Total time in use:** add up the lengths of the blocks. Adding up the bookings counts shared hours twice.
- **Free time:** the gaps between the blocks.
- **Insert one booking** into a list that is merged already: O(n), without a new sort.

`sorted(bookings)` makes a new list, but its entries are the old ones. The code above builds new entries, `[start, end]`, so the caller's bookings are not changed.


## Plus one at the door, minus one at the exit {#interval-events}
<!-- locator: Idea 3 -->
<!-- concept: interval-events -->
<!-- level: beginner -->

A small museum wants to know how many visitors were inside at the same time, at most. Each visitor has a ticket with a start and an end: 9 to 12, 10 to 11, 11 to 13.

Comparing every visitor with every other one is a lot of work. The guard at the door has a better idea, with a counter in one hand:

- somebody comes in: **plus 1**
- somebody goes out: **minus 1**

The guard does not care who it is. Only the number counts.

- 9: plus 1. One inside.
- 10: plus 1. Two inside.
- 11: one leaves and one comes. Minus 1, plus 1: still two.
- 12: minus 1. One inside.
- 13: minus 1. Nobody.

The largest number on the counter was 2.

What the parts stand for:

- coming and going are **events**, two for each visitor
- the events are sorted by **time**
- the counter is a running total

<!-- level: intermediate -->

```python
def most_at_once(visits):
    events = []
    for start, end in visits:
        events.append((start, 1))
        events.append((end, -1))
    inside = 0
    most = 0
    for time, change in sorted(events):
        inside += change
        most = max(most, inside)
    return most
```

For the visits 9 to 12, 10 to 11 and 11 to 13, the sorted events are:

- (9, 1): 1 inside
- (10, 1): 2 inside
- (11, -1): 1 inside
- (11, 1): 2 inside
- (12, -1): 1 inside
- (13, -1): 0 inside

At 11, two things happen at once. Python sorts pairs by the first part and then by the second, and -1 comes before 1. So the leaving visitor is counted first. That is right here: who leaves at 11 makes room for somebody who comes at 11.

If the two should count as present together, the plus must come first.

The same number answers another question: how many rooms do you need, if no two bookings may share one? Exactly as many as there are bookings at the busiest moment.

<!-- level: advanced -->

**Cost:** 2n events, O(n log n) for the sort and O(n) for the pass.

Why are as many rooms enough as there are bookings at the busiest moment? Take the bookings in the order of their starts, and give each one any free room. Suppose there are m rooms and none is free. Then m bookings are running, and with the new one it would be m + 1 at once, more than the busiest moment allows. So there is always a free room.

If you must also say **which** room, use a heap with the end times of the running bookings. The smallest end is on top. If it is not later than the new start, that room is free.

The events can carry more than plus and minus 1. A bus with groups uses the size of the group. A server log uses the memory that each job needs.

If the times are small whole numbers, you need no sort: keep one cell per hour, add the changes there, and take running totals. This is a **difference array**, the running totals of an earlier lesson turned around.

**Where the picture breaks down:** a real guard sees the visitors in the order in which they come. A program gets a list in any order, so sorting the events is the main part of the work.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interval scheduling](https://en.wikipedia.org/wiki/Interval_scheduling) on Wikipedia, with related questions about stretches of time.
- [Sweep line algorithm](https://en.wikipedia.org/wiki/Sweep_line_algorithm) on Wikipedia, the idea behind the third part.
- On LeetCode: Merge Intervals, Insert Interval, Meeting Rooms II.
