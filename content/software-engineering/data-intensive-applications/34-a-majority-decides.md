---
slug: a-majority-decides
title: A majority decides
objectives:
- Explain why a decision needs a majority and when a group has to stop
- Follow an election through terms and votes, as in Raft
- Say when an entry in a replicated log is final and who may become the leader
concepts:
- consensus
- leader-election-terms
- replicated-logs
exercises:
- key: consensus-do-1b
  concept: consensus
  kind: check
  dimension: comprehension
  format: choice
  prompt: A committee has 7 members. A decision counts if more than half of *all* members vote for it. Today 3 members
    are absent. Can the committee decide anything today?
  options:
  - text: Yes, if all 4 who are present agree
    correct: true
  - text: Yes, if 3 of the 4 who are present agree
    note: 3 of 7 is less than half. The absent members count too.
  - text: No, not before all 7 are present again
    note: More than half is enough. That is the point of the rule.
  reference_answer: More than half of 7 is 4. The size of the committee does not shrink when members are absent. Otherwise
    two small groups could each decide something else.
  difficulty: 1
- key: consensus-do-2b
  concept: consensus
  kind: check
  dimension: application
  format: blanks
  prompt: 'A cluster has 5 servers: A, B, C, D and E. Each server has one vote. Look at what would happen if a decision
    needed only 2 votes, and then at 3 votes.'
  text: 'With 2 votes, A and B could choose "Monday". At the same time, C and D could choose {{"Friday"}}. There would
    be two decisions.

    With 3 votes, A, B and C choose "Monday". The servers left over are only {{2}}, too few for a second decision.

    Two groups of 3 among 5 servers always share at least {{1}} server.

    With 3 votes needed, {{2 servers may fail}} and the cluster still decides.'
  decoys:
  - '3'
  - '"Monday"'
  - 3 servers may fail
  replies:
  - piece: '3'
    gap: 2
    note: 5 servers minus the 3 that have voted.
  - piece: '"Monday"'
    gap: 1
    note: Then both groups would agree by chance. Where is the danger?
  - piece: 3 servers may fail
    gap: 4
    note: Then 2 are left, and 3 votes are needed.
  - piece: '3'
    gap: 3
    note: 3 + 3 = 6 seats for 5 servers. By how many is that too many?
  reference_answer: The shared server is the key. It has already voted and does not vote for a second result. So there
    can never be two.
  difficulty: 2
- key: consensus-do-3
  concept: consensus
  kind: check
  dimension: application
  format: sort
  prompt: A broken line cuts a cluster of 5 servers into a group of 3 and a group of 2. All servers are running. What
    can each group do?
  groups:
    The group of 3:
    - Elect a leader
    - Accept and confirm new writes
    The group of 2:
    - Wait until the line works again
    - Refuse new writes
  replies:
  - piece: Elect a leader
    note: For this, a candidate needs 3 votes.
  - piece: Accept and confirm new writes
    note: A write is confirmed when 3 servers have it.
  - piece: Wait until the line works again
    note: A group that can collect 3 votes has no reason to wait.
  - piece: Refuse new writes
    note: Where can a write still reach 3 servers?
  reference_answer: The two servers are healthy and still have to stop. They cannot know whether the other three are
    dead or are electing a leader at this moment.
  difficulty: 2
- key: consensus-do-4
  concept: consensus
  kind: check
  dimension: comprehension
  format: choice
  prompt: A cluster of 3 servers is often short of computing power. A developer wants 9 servers, "so that three times
    as many writes get through". The cluster uses consensus for each write. What do you say?
  options:
  - text: Writes get three times faster, since the work is shared
    note: The work is not shared. Each server receives *every* write.
  - text: Writes get slower, since more servers must confirm each
    correct: true
  - text: Nothing changes, since only the leader has any work to do
    note: The leader must now send each write to 8 others and wait for 4 of them.
  reference_answer: More servers make consensus safer against failures, not faster. To speed up writes, you split
    the data into shards, and each shard has its own small group.
  difficulty: 3
- key: leader-election-terms-do-1
  concept: leader-election-terms
  kind: check
  dimension: comprehension
  format: choice
  prompt: A committee of 5 elects its chair. Each member has one vote in each election, and 3 votes are needed. In
    election number 6, Ana gets 2 votes and Ben gets 2. The fifth member is absent. What now?
  options:
  - text: Ana becomes chair, since the name comes first
    note: Then a chair could win with 2 votes, and two groups could have two chairs.
  - text: Two members vote again in election number 6
    note: Each member has one vote in each election. A second vote could give two winners.
  - text: They hold a new election with number 7
    correct: true
  reference_answer: 'Nobody has 3 votes, so number 6 ends without a chair. A new number gives everybody a fresh vote.
    This keeps the rule simple: at most one winner for each number.'
  difficulty: 1
- key: leader-election-terms-do-2
  concept: leader-election-terms
  kind: check
  dimension: application
  format: blanks
  prompt: Servers A to E use Raft. A is the leader in term 4 and crashes. The others hear no heartbeat. C is the first
    to lose patience and becomes a candidate.
  text: 'C raises its term to {{5}} and votes for {{itself}}.

    B and D have not voted in this term and give C their votes. E does not answer.

    With {{3}} votes out of 5, C becomes the leader.

    A comes back and sends a heartbeat with term 4. The others answer with the higher term, and A becomes a {{follower}}.'
  decoys:
  - '4'
  - A
  - '2'
  - leader
  replies:
  - piece: '4'
    gap: 1
    note: Each election gets a new number, one higher than the last.
  - piece: A
    gap: 2
    note: A is silent. That is why there is an election at all.
  - piece: '2'
    gap: 3
    note: Do not forget the vote of C for itself.
  - piece: leader
    gap: 4
    note: There is a leader for term 5 already. What does a server with a lower term do?
  - piece: '4'
    gap: 3
    note: E did not vote, and A is down.
  reference_answer: Nobody had to shut A down. The higher term was enough to tell it that its time is over.
  difficulty: 2
- key: leader-election-terms-do-3
  concept: leader-election-terms
  kind: check
  dimension: application
  format: order
  prompt: A cluster of 5 servers elects a new leader with Raft. Put the events in order.
  items:
  - The old leader crashes
  - Server C hears no heartbeat until its time limit is over
  - C raises the term and votes for itself
  - C asks the other servers for their votes
  - C has 3 votes
  - C sends heartbeats as the new leader
  decoys:
  - C sends heartbeats and asks whether it may lead
  replies:
  - piece: C sends heartbeats and asks whether it may lead
    note: Heartbeats are for elected leaders. A candidate asks for votes.
  - piece: C sends heartbeats as the new leader
    before: C has 3 votes
    note: Without a majority, there could be another leader in the same term.
  - piece: C asks the other servers for their votes
    before: C raises the term and votes for itself
    note: The request must carry the new term, or the others will refuse.
  - piece: C raises the term and votes for itself
    before: Server C hears no heartbeat until its time limit is over
    note: While heartbeats arrive, there is no reason for an election.
  reference_answer: The first heartbeats also tell the other servers that the election is over, before one of them
    starts another.
  difficulty: 2
- key: leader-election-terms-do-4
  concept: leader-election-terms
  kind: check
  dimension: comprehension
  format: choice
  prompt: In Raft, each server waits for a *random* time, for example between 150 and 300 ms, before it starts an
    election. Why not exactly 200 ms for all?
  options:
  - text: All would start at once and split the votes
    correct: true
  - text: A random time is safer against attackers from outside
    note: Attackers are not the topic. Raft assumes that no server lies.
  - text: 200 ms is too short for any message to reach the others
    note: In one data centre, a message takes about a millisecond.
  reference_answer: If all start at the same time, each one votes for itself, and nobody gets 3 votes. With random
    times, one is usually clearly ahead of the others.
  difficulty: 2
- key: replicated-logs-do-1
  concept: replicated-logs
  kind: check
  dimension: comprehension
  format: choice
  prompt: A committee of 5 keeps minutes. The chair numbers each decision and sends it to all members. A decision
    is *final* when 3 members have it in their minutes, counting the chair. The chair writes down decision 8, and
    only Ben receives it. Then the chair falls ill. Can decision 8 get lost?
  options:
  - text: No, since the chair had already written it down
    note: The chair is away with the minutes. Only Ben still has decision 8.
  - text: No, since every decision of a chair counts at once
    note: 'The rule says: when 3 members have it. Here there were 2.'
  - text: Yes, it was not final yet
    correct: true
  reference_answer: It *can* get lost, and it need not. If Ben becomes the next chair, decision 8 may still become
    final. Until then, nobody may rely on it.
  difficulty: 2
- key: replicated-logs-do-2
  concept: replicated-logs
  kind: check
  dimension: application
  format: blanks
  prompt: Five servers, A to E, use Raft. C is the leader in term 5. A program sends the write "ALD = 26". It becomes
    the entry at position 7 of the log.
  text: 'C writes the entry to its own log. Now it is stored on {{1}} server.

    B stores it and confirms. That makes 2 servers, and the entry is {{not committed yet}}.

    D stores it and confirms. That makes {{3}} servers. The entry is {{committed}}.

    C tells the program "saved". E was slow and gets the entry later.'
  decoys:
  - '5'
  - lost
  - '0'
  replies:
  - piece: '5'
    gap: 3
    note: E has not stored it yet, and A has not been mentioned.
  - piece: lost
    gap: 2
    note: It is on two servers, and the leader keeps sending it. What is still missing?
  - piece: '0'
    gap: 1
    note: The leader is one of the five as well.
  - piece: committed
    gap: 2
    note: 2 of 5 is not a majority.
  reference_answer: 'The leader does not wait for the slowest server. That is an advantage over waiting for all: E
    may be slow or switched off, and the write is confirmed all the same.'
  difficulty: 2
- key: replicated-logs-do-3
  concept: replicated-logs
  kind: check
  dimension: application
  format: blanks
  prompt: 'A Raft server gives its vote only if the log of the candidate is at least as up to date as its own. A log
    is described by its last entry, as a pair of term and position. The higher term counts first. If the terms are
    equal, the position counts. Return whether the voter may vote for the candidate.


    Example: `log_ok((4, 7), (5, 6))` returns `False`.


    Three pieces in the bank are mistakes.'
  text: "def log_ok(candidate, voter):\n    c_term, c_position = candidate\n    v_term, v_position = voter\n    if\
    \ c_term != v_term:\n        return {{c_term > v_term}}\n    return {{c_position >= v_position}}"
  decoys:
  - c_term < v_term
  - c_position > v_position
  - c_position <= v_position
  code: true
  replies:
  - piece: c_term < v_term
    gap: 1
    note: This prefers the older term. `log_ok((4, 7), (5, 6))` returns `True`.
  - piece: c_position > v_position
    gap: 2
    note: Two equal logs would refuse each other. `log_ok((5, 6), (5, 6))` returns `False`.
  - piece: c_position <= v_position
    gap: 2
    note: This prefers the shorter log. `log_ok((5, 7), (5, 6))` returns `False`.
  reference_answer: A committed entry is on a majority. A winner needs votes from a majority. So at least one voter
    knows the entry, and this voter refuses every candidate without it.
  difficulty: 4
- key: replicated-logs-do-4
  concept: replicated-logs
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program sends a write to the leader and gets a timeout, because the leader crashes. Later there is a new
    leader. What does the program know about its write?
  options:
  - text: It may be in the log or not
    correct: true
  - text: It is lost, since the old leader has crashed
    note: It may already have been on 3 servers. Then the new leader has it.
  - text: It is saved, since consensus never loses writes
    note: Consensus never loses *confirmed* writes. This one was not confirmed to the program.
  reference_answer: Consensus makes the servers agree with each other. It does not remove the doubt of the client.
    A request with its own key can be sent again without harm.
  difficulty: 3
- key: consensus-recall-1
  concept: consensus
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a decision need a majority?
  options:
  - text: Any two majorities share at least one node
    correct: true
  - text: A majority is quicker to reach than one node
    note: It is slower. The point is safety.
  - text: The nodes in a minority are probably faulty
    note: They may be perfectly well, but cut off.
  reference_answer: The shared node prevents two different decisions.
  difficulty: 1
- key: consensus-recall-2
  concept: consensus
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How many of 5 nodes may fail with decisions still possible?
  options:
  - text: '1'
    note: Three nodes tolerate one. Five do better.
  - text: '4'
    note: One node alone is no majority of five.
  - text: '2'
    correct: true
  reference_answer: Three must remain, since three is a majority of five.
  difficulty: 1
- key: consensus-apply-1
  concept: consensus
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A cluster of 4 nodes is split into 2 and 2. What happens?
  options:
  - text: Both sides carry on
    note: Then they could make different decisions.
  - text: Neither side can decide anything
    correct: true
  - text: The side with the old leader carries on
    note: Being the leader is worth nothing without a majority.
  reference_answer: 'A majority of 4 is 3. This is why odd numbers are usual: 4 nodes tolerate no more failures than
    3.'
  difficulty: 2
- key: consensus-solve-3
  concept: consensus
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Order these clusters by how many failed nodes they tolerate, from the fewest to the most.
  items:
  - 2 nodes
  - 3 nodes
  - 5 nodes
  - 7 nodes
  replies:
  - piece: 3 nodes
    before: 2 nodes
    note: With 2 nodes, a majority is 2. Not one may fail.
  - piece: 5 nodes
    before: 3 nodes
    note: 5 nodes go on with 3 left, and 3 nodes with 2 left.
  - piece: 7 nodes
    before: 5 nodes
    note: 7 nodes still have a majority when 3 are gone.
  reference_answer: They tolerate 0, 1, 2 and 3. More than half must remain.
  difficulty: 2
- key: consensus-solve-4
  concept: consensus
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A cluster has 7 nodes. Every decision needs a majority of all 7.
  typed: true
  accept:
  - - four
    - Four
    - FOUR
  - - three
    - Three
    - THREE
  - - Wait
    - WAIT
    - stop
    - Stop
    - STOP
    - pause
    - Pause
    - PAUSE
    - halt
    - Halt
    - HALT
    - stand still
    - Stand still
    - STAND STILL
    - refuse
    - Refuse
    - REFUSE
    - stop deciding
    - Stop deciding
    - STOP DECIDING
    - do nothing
    - Do nothing
    - DO NOTHING
    - stop working
    - Stop working
    - STOP WORKING
    - block
    - Block
    - BLOCK
  text: 'The smallest majority has {{4}} nodes.

    So the cluster can go on if at most {{3}} nodes have failed.

    If more have failed, the others must {{wait}}, although they are healthy.'
  decoys:
  - '5'
  - '2'
  - decide
  replies:
  - piece: '5'
    gap: 1
    note: It would be enough. But is there a smaller group that is more than half of 7?
  - piece: '2'
    gap: 2
    note: 5 would be left. That is more than is needed.
  - piece: decide
    gap: 3
    note: With fewer than 4 nodes, another group might decide something else.
  reference_answer: 'Safety comes first: rather no decision than two different ones.'
  difficulty: 2
- key: leader-election-terms-recall-1
  concept: leader-election-terms
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *term* in Raft?
  options:
  - text: The time in seconds for which a leader is elected
    note: A term has no fixed length. It lasts until somebody starts a new election.
  - text: A number that rises with each new election
    correct: true
  - text: The number of entries that a leader has written
    note: This is the position in the log. Many entries can belong to one term.
  reference_answer: It acts as a logical clock. Messages with an old term are refused, and whoever sees a higher term
    adopts it.
  difficulty: 1
- key: leader-election-terms-recall-2
  concept: leader-election-terms
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How many leaders can there be in one term?
  options:
  - text: One at most, and sometimes none
    correct: true
  - text: Exactly one, in every term
    note: If the votes are split, the term ends without a leader.
  - text: Two, if the network is split in half
    note: A majority is on one side at most. Two leaders are possible only in *different* terms.
  reference_answer: Each server votes once in a term, and a leader needs a majority.
  difficulty: 2
- key: leader-election-terms-solve-1
  concept: leader-election-terms
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Server B has voted for C in term 5. Then B crashes and starts again within a second. D is also a candidate
    in term 5 and asks B for its vote. What must have happened before, so that no harm is done now?
  options:
  - text: B has told all of the other servers about its vote for C
    note: They may be out of reach just now. B itself has to remember.
  - text: B has waited for a full second before it started again
    note: Waiting does not bring back what was forgotten. D may still be asking.
  - text: B has saved its vote on disk before it answered C
    correct: true
  reference_answer: If B forgot its vote, it could vote twice in term 5. Then both C and D could reach 3 votes. So
    Raft stores the term and the vote safely before it answers.
  difficulty: 3
- key: leader-election-terms-solve-2
  concept: leader-election-terms
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes elections in Raft for 5 servers. One line is wrong. Find it and fix it.
  lines:
  - A follower without heartbeats becomes a candidate
  - The candidate raises the term by 1
  - Each server votes once in each term
  - The candidate with the most votes wins
  wrong: 3
  fix: The candidate with at least 3 votes wins
  decoys:
  - The candidate with the longest name in the list wins
  - The candidate that asked first in this term wins
  replies:
  - piece: The candidate with the longest name in the list wins
    note: A name says nothing about who has the support of the others.
  - piece: The candidate that asked first in this term wins
    note: Different servers may be asked by different candidates first.
  reference_answer: With 2, 2 and 1 votes, "the most votes" is unclear. And in a split network, each side would have
    a winner.
  difficulty: 2
- key: leader-election-terms-solve-3
  concept: leader-election-terms
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A cluster of 5 servers is cut into two parts. A is the leader in term 8 and is together with B. C, D and
    E are in the other part. They elect D.
  typed: true
  accept:
  - - nine
    - Nine
    - NINE
  - - two servers
    - Two servers
    - TWO SERVERS
    - two
    - Two
    - TWO
  - - Steps down
    - STEPS DOWN
    - becomes a follower
    - Becomes a follower
    - BECOMES A FOLLOWER
    - gives up
    - Gives up
    - GIVES UP
    - steps back
    - Steps back
    - STEPS BACK
    - turns into a follower
    - Turns into a follower
    - TURNS INTO A FOLLOWER
    - resigns
    - Resigns
    - RESIGNS
    - follows D
    - Follows D
    - follows d
    - FOLLOWS D
    - stops being the leader
    - Stops being the leader
    - STOPS BEING THE LEADER
    - stops leading
    - Stops leading
    - STOPS LEADING
    - is a follower
    - Is a follower
    - IS A FOLLOWER
    - converts to follower
    - Converts to follower
    - CONVERTS TO FOLLOWER
    - stops
    - Stops
    - STOPS
  text: 'D is the leader in term {{9}}.

    A still believes that it is the leader. But it reaches only {{2}} servers, counting itself, so it cannot confirm
    any write.

    When the line works again, A sees the higher term and {{steps down}}.'
  decoys:
  - '8'
  - '3'
  - wins
  replies:
  - piece: '8'
    gap: 1
    note: Each election has a new number.
  - piece: '3'
    gap: 2
    note: A can reach B. Who else is in this part?
  - piece: wins
    gap: 3
    note: D has the higher term. What does a leader do when it sees that?
  reference_answer: For a while, there are two leaders in different terms. That does no harm, since only one of them
    can reach a majority.
  difficulty: 3
- key: leader-election-terms-solve-4
  concept: leader-election-terms
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A cluster runs in one data centre, where messages take 1 ms. The team sets the election timeout to 2 ms,
    so that a crash is noticed at once. What will happen?
  options:
  - text: Two leaders are elected in one and the same term
    note: The rule of one vote per term prevents this, whatever the timeout is.
  - text: Elections start although the leader is healthy
    correct: true
  - text: Confirmed writes get lost during the frequent elections
    note: The rules for the log protect them. What suffers is the time in which work gets done.
  reference_answer: A slightly late heartbeat is enough for an election. While it runs, no writes are confirmed. The
    timeout must be much longer than a message takes.
  difficulty: 3
- key: replicated-logs-recall-1
  concept: replicated-logs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In Raft, when is an entry of the present leader committed?
  options:
  - text: When each one of the servers has stored it
    note: Then one server that is switched off would stop every write.
  - text: When a majority of the servers has stored it
    correct: true
  - text: When the leader has it safely on its own disk
    note: If this leader is lost, so is the entry.
  reference_answer: From then on, every future leader has this entry in its log.
  difficulty: 1
- key: replicated-logs-recall-2
  concept: replicated-logs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: All servers start with the same data and apply the same log. Why do they end with the same data?
  options:
  - text: They apply the same commands in the same order
    correct: true
  - text: They compare their data after every command
    note: That would be slow, and it is not needed.
  - text: They all apply each command at the same moment
    note: A slow follower may be seconds behind. It goes through the same states later.
  reference_answer: 'This is called state machine replication. The commands must be deterministic: "set the time to
    now" would give different results on each server.'
  difficulty: 2
- key: replicated-logs-solve-1
  concept: replicated-logs
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: 'Five servers use Raft. The last entry in each log is given as term and position. A: term 4, position 7.
    B: term 5, position 7. C: term 5, position 7. D: term 5, position 7. E: term 4, position 6. An election begins,
    and all five servers can vote. Which of them can win it?'
  groups:
    Can win:
    - B
    - D
    Cannot win:
    - A
    - E
  replies:
  - piece: B
    note: Which servers have a log that is newer than term 5, position 7?
  - piece: D
    note: Which servers have a log that is newer than term 5, position 7?
  - piece: A
    note: B, C and D refuse, since term 5 is newer than term 4. Count the votes that are left.
  - piece: E
    note: Even A has a newer log than E. Who would vote for it?
  reference_answer: A gets votes from itself and E, and E gets only its own. Position 7 of term 5 is on 3 servers,
    so it is committed and must not be lost. The voting rule makes sure of that.
  difficulty: 4
- key: replicated-logs-solve-2
  concept: replicated-logs
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'The leader knows for each server, including itself, up to which position the log is stored there. Return
    the highest position that is stored on a majority. All entries are from the present term.


    Example: `stored_on_majority([9, 7, 8, 5, 8])` returns `8`.


    Three pieces in the bank are mistakes.'
  text: "def stored_on_majority(positions):\n    ordered = sorted(positions, {{reverse=True}})\n    return ordered[{{len(positions)\
    \ // 2}}]"
  decoys:
  - reverse=False
  - '0'
  - '-1'
  code: true
  replies:
  - piece: reverse=False
    gap: 1
    note: With four servers, this counts from the wrong end, and 2 of 4 would be enough. `stored_on_majority([9, 8,
      7, 5])` returns `8`.
  - piece: '0'
    gap: 2
    note: This is the position of the leader alone. `stored_on_majority([9, 7, 8, 5, 8])` returns `9`.
  - piece: '-1'
    gap: 2
    note: This waits for the slowest of all. `stored_on_majority([9, 7, 8, 5, 8])` returns `5`.
  reference_answer: Sorted from high to low, the third of five positions is stored on at least 3 servers. The slow
    server at 5 does not hold anybody up.
  difficulty: 4
- key: replicated-logs-solve-3
  concept: replicated-logs
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team describes how its 5 servers use Raft for a write. One line would allow confirmed writes to get lost.
    Find it and fix it.
  lines:
  - The leader adds the write to its log
  - The leader sends the entry to all followers
  - The leader tells the program "saved"
  - When 3 servers have the entry, it is committed
  wrong: 2
  fix: The leader waits until 3 servers have the entry
  decoys:
  - The leader tells the program "saved" and "please check later"
  - The leader waits until all 5 servers have the entry
  replies:
  - piece: The leader tells the program "saved" and "please check later"
    note: The program relies on "saved". If the leader is lost now, the write is gone.
  - piece: The leader waits until all 5 servers have the entry
    note: Nothing would get lost. But one server that is down would stop all writes, and line 4 says that 3 are enough.
  reference_answer: The answer to the program must come after the commit. Otherwise this is ordinary asynchronous
    replication.
  difficulty: 2
- key: replicated-logs-solve-4
  concept: replicated-logs
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The old leader A of term 4 wrote an entry at position 7, and no other server received it. A was cut off.
    The new leader C of term 5 wrote another entry at position 7, and 3 of 5 servers have it. Now A is back.
  typed: true
  accept:
  - - Committed
    - COMMITTED
    - confirmed
    - Confirmed
    - CONFIRMED
    - final
    - Final
    - FINAL
    - agreed
    - Agreed
    - AGREED
    - decided
    - Decided
    - DECIDED
    - commited
    - Commited
    - COMMITED
    - permanent
    - Permanent
    - PERMANENT
  - - seven
    - Seven
    - SEVEN
  - - Replaced
    - REPLACED
    - overwritten
    - Overwritten
    - OVERWRITTEN
    - deleted
    - Deleted
    - DELETED
    - removed
    - Removed
    - REMOVED
    - erased
    - Erased
    - ERASED
    - thrown away
    - Thrown away
    - THROWN AWAY
    - discarded
    - Discarded
    - DISCARDED
    - exchanged
    - Exchanged
    - EXCHANGED
    - substituted
    - Substituted
    - SUBSTITUTED
  text: 'The entry of A was never on a majority, so it was not {{committed}}.

    C finds that the logs differ at position {{7}}.

    The entry of A is {{replaced}} by the entry of C.'
  decoys:
  - numbered
  - '6'
  - kept
  replies:
  - piece: numbered
    gap: 1
    note: It had a number, position 7. What had it not reached?
  - piece: '6'
    gap: 2
    note: Up to this position, the two logs are the same.
  - piece: kept
    gap: 3
    note: Two different entries at one position would make the copies differ.
  reference_answer: Raft never overwrites a committed entry. Others may disappear, and this is why the leader confirms
    nothing before the commit.
  difficulty: 3
- key: consensus-connect-1
  concept: consensus
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The old leader freezes for a minute. A new one is elected. Then the old one wakes up and tries to write.
    What stops the damage?
  options:
  - text: It notices at once that a whole minute has passed
    note: It may write before it looks at the clock.
  - text: Nothing is needed, since a leader never writes after a pause
    note: It does not know that it paused.
  - text: Its writes carry an old term, and the others refuse
    correct: true
  reference_answer: A number that grows with each election acts as a fencing token.
  difficulty: 3
- key: consensus-connect-2
  concept: consensus
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two-phase commit and consensus both lead several machines to one decision. One machine of three has crashed
    before it could vote. Which of the two can still reach "yes", and why?
  options:
  - text: Two-phase commit, since the coordinator decides alone
    note: It may only decide "commit" if *all* have voted "yes".
  - text: Consensus, since it needs only a majority
    correct: true
  - text: Neither, since a decision needs the voice of every machine
    note: That is true of two-phase commit. Consensus was made to do without a few.
  reference_answer: The purposes differ. In two-phase commit, each database does its own part of the work, so none
    may be missing. In consensus, all hold copies of the same thing, and some can be spared.
  difficulty: 3
- key: consensus-distinguish-1
  concept: consensus
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Three of the five servers of a cluster have crashed. A developer says: "Consensus never gives a wrong
    answer. So the two that are left will still decide, only more slowly." What is right?'
  options:
  - text: They decide, but each decision takes longer
    note: Two of five are no majority, however long they wait.
  - text: They decide nothing until a third server works
    correct: true
  - text: They decide, and may now choose two values
    note: They are not allowed to decide alone, so no second value can arise.
  reference_answer: Never deciding two different things is one promise, deciding at all is another. The second one
    needs a majority that works.
  difficulty: 3
- key: consensus-transfer-1
  concept: consensus
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A firm spreads 5 servers over buildings and lets them decide by majority. A power cut takes one whole
    building off the network. The servers elsewhere work and reach each other.
  text: 'Plan A has buildings with 2, 2 and 1 servers.

    Whichever building is lost, at least {{3}} are left, and the cluster {{goes on}}.

    Plan B has buildings with 3 and 2 servers.

    If the first is lost, {{2}} are left, and the cluster {{stops}}.'
  decoys:
  - '4'
  - '1'
  - splits in two
  replies:
  - piece: '4'
    gap: 1
    note: Losing a building of 2 leaves 3.
  - piece: '1'
    gap: 2
    note: The second building of plan B has 2 servers.
  - piece: splits in two
    note: Only servers that reach each other act together. The lost building adds no second side.
  reference_answer: What matters is how many of all 5 are left together. With two buildings, losing the larger one
    always loses the majority.
  difficulty: 3
- key: leader-election-terms-distinguish-1
  concept: leader-election-terms
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Three parts of Raft work together. Which one does each line describe?
  groups:
    Term:
    - It rises when a server stands for election
    - A message with a lower one is refused
    Heartbeat:
    - The leader sends it at short intervals
    - While it arrives, followers stay followers
    Election timeout:
    - When it ends, a follower stands for election
    - It is random, so that votes rarely split
  replies:
  - piece: It rises when a server stands for election
    note: A candidate raises the term by 1.
  - piece: A message with a lower one is refused
    note: The term shows who is out of date.
  - piece: The leader sends it at short intervals
    note: This is the sign of life of the leader.
  - piece: While it arrives, followers stay followers
    note: It starts their waiting anew.
  - piece: When it ends, a follower stands for election
    note: It is the limit of the follower's patience.
  - piece: It is random, so that votes rarely split
    note: Followers then seldom start at the same moment.
  reference_answer: The term numbers the elections, the heartbeat shows that a leader is there, and the timeout
    is how long a follower waits for it.
  difficulty: 3
- key: leader-election-terms-transfer-1
  concept: leader-election-terms
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A log of a Raft cluster is read after a bad night. The leader of term 6 crashed. In the first election
    that followed, the votes were split. In the second, they were split again. The third produced a leader. Later
    that leader was cut off, and one election gave the others a new leader. Which term is that newest leader in?
  answer: 10
  tolerance: 0
  reference_answer: The three elections are terms 7, 8 and 9. The election after that is term 10, whether earlier
    ones had a winner or not.
  difficulty: 3
- key: replicated-logs-distinguish-1
  concept: replicated-logs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A Raft cluster has 5 servers, and the leader writes these entries in its own term. Which entries are committed,
    and which are only stored?
  groups:
    Committed:
    - Entry on all 5 servers
    - Entry on the leader and 2 followers
    Not yet committed:
    - Entry on the leader and 1 follower
    - Entry on the disk of the leader only
  replies:
  - piece: Entry on all 5 servers
    note: Five is more than a majority.
  - piece: Entry on the leader and 2 followers
    note: That is 3 of 5, and the leader counts.
  - piece: Entry on the leader and 1 follower
    note: Two of five are no majority.
  - piece: Entry on the disk of the leader only
    note: It is safe from a restart, but one server is not a majority.
  reference_answer: Stored means that some server has it. Committed means that a majority has it, here 3 of the
    5.
  difficulty: 3
- key: replicated-logs-transfer-1
  concept: replicated-logs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A shop replicates its stock with Raft. The log holds, in order: set stock to 10, take 3, take 2, add
    20. All entries are of the present term. The first three are on 4 of 5 servers, the last one on 2. A follower
    has learned what is committed and has carried it out. What stock does it show?'
  answer: 5
  tolerance: 0
  unit: lamps
  reference_answer: 'Only the committed entries are carried out: 10 - 3 - 2 = 5. The addition is on 2 of 5 servers
    and still waits.'
  difficulty: 3
---

## Three of five are enough {#consensus}
<!-- locator: Idea 1 -->
<!-- concept: consensus -->
<!-- level: beginner -->

A committee has five members. It has to choose one date for a meeting. The members talk by letter, and often one of them is ill or cannot be reached.

If all five had to agree, one ill member would stop everything.

If two votes were enough, there could be trouble. Two members choose Monday. Two others, who have heard nothing of it, choose Friday. Now there are two dates.

So the rule is: **three votes**. Why does this work? Try to form two groups of three among five people. You need six people. So at least one person is in both groups. This person has already voted for Monday and will not vote for Friday.

Up to two members may be absent, and the committee can still decide. If three are absent, the other two must wait.

Machines have the same task when they choose a leader or the next entry in a log. To agree on one result, although some machines fail, is called **consensus**. More than half of all is a **majority**.

<!-- level: intermediate -->

The committee is now a cluster of 5 servers, A to E, that has to choose a single leader.

**Why 3?** Suppose 2 votes were enough. A and B choose A. C and D choose C. Two leaders would write at the same time: **split brain**. With 3 votes, a second group would need 3 of the 2 servers that are left. That is impossible.

- 3 servers: majority 2, 1 may fail
- 4 servers: majority 3, 1 may fail
- 5 servers: majority 3, 2 may fail
- 7 servers: majority 4, 3 may fail

A fourth server adds nothing: the majority rises too. So clusters mostly have 3 or 5 servers.

**When the network is cut** into 3 and 2, the group of 3 goes on. The group of 2 stops, although both servers are healthy. They cannot know whether the others are dead or are deciding right now.

So the majority always counts from **all** servers, not from those that happen to be reachable. The rule prefers no decision to two different ones.

<!-- level: advanced -->

**What consensus promises.** All servers that decide choose the same value. The value was proposed by somebody. A decision is never changed. And as long as enough servers work, there will be one.

**A famous limit.** In 1985, Fischer, Lynch and Paterson proved the following. In a network without any limit on delays, no deterministic method can guarantee that a decision is *always* reached, if even one process may crash. Real systems live with this. They never give two different answers, whatever the network does. They give *some* answer only when the network behaves well enough.

**Lying servers.** A majority is enough if servers only crash. If up to $f$ of them may lie, classic methods need $3f + 1$.

**One problem in many forms.** Electing a leader, giving out a lock, compare-and-set and a log with one order are all equally hard. Who solves one of them can build the others from it. So most teams use a proven service such as etcd or ZooKeeper.

**What it costs.** Each decision needs a majority to answer. With servers on three continents, that means a long trip for each write.


## Every election has a number {#leader-election-terms}
<!-- locator: Idea 2 -->
<!-- concept: leader-election-terms -->
<!-- level: beginner -->

The committee needs a chair. The rules are simple.

- Each election has a **number**: 1, 2, 3 and so on.
- In each election, every member has **one vote**. They write down whom they voted for, so that they cannot forget it.
- Whoever gets three of five votes is the chair.

One day, the chair does not answer. After a while, Chidi says: "I am standing for election number 5." Chidi votes for Chidi. Two others vote for Chidi as well. That makes three. Chidi is the chair.

A week later, the old chair is back from hospital and gives orders. "I am the chair, from election 4." The others answer: "We are at number 5." The old chair understands and sits down with the others.

Nobody had to find out whether the old chair was really ill. The higher number decides.

In the method **Raft**, servers do the same. The number of the election is called the **term**. The chair is the **leader**, and the others are **followers**.

<!-- level: intermediate -->

The five members are servers A to E. A is the leader in term 4 and sends short **heartbeats** to the others.

1. A crashes. The heartbeats stop.
2. Each follower waits for a random time, for example 150 to 300 ms. C is the first to run out of patience.
3. C becomes a **candidate**. It raises the term to **5** and votes for itself.
4. C asks the others for their votes. B and D have not voted in term 5. They save their vote on disk and say yes.
5. C has 3 of 5 votes and is the leader of term 5. It sends heartbeats at once.
6. A comes back and sends a heartbeat with term 4. The others refuse it and name term 5. A becomes a follower.

**One vote per term** and **a majority to win** together mean: at most one leader in each term.

If the votes are split, for example 2 and 2, nobody wins. After another random time, someone starts term 6.

While an election runs, the cluster confirms no writes.

<!-- level: advanced -->

**How long should the timeout be?** It must be much longer than a message round and much shorter than the usual time between two crashes. etcd uses 1,000 ms by default, with heartbeats every 100 ms. Across continents, you need more.

**Two leaders for a moment.** If A is not dead but cut off, it goes on believing in term 4. It can confirm no writes, since it has no majority. But it could answer *reads* with old data. So a Raft leader first checks with a majority that it is still the leader.

**A server that disturbs.** A server that hears only half of the messages may start one election after the other and raise the term each time. A healthy leader then has to step down. Many implementations first ask in a trial round whether a candidate would have a chance at all. This is called *pre-vote*.

**The term is an old friend.** It is a logical clock, and it works like a fencing token. A server that sees a higher term adopts it. A message with a lower term is refused.


## Minutes that all members share {#replicated-logs}
<!-- locator: Idea 3 -->
<!-- concept: replicated-logs -->
<!-- level: beginner -->

The committee makes many decisions, one after the other. Everybody has to know them in the same order. So each member keeps minutes with numbered lines.

Only the **chair** adds lines. The chair writes line 7 and sends it to all the others. They copy it and answer "I have it".

When three of five have line 7, counting the chair, it is **final**. The chair does not wait for the slowest member.

What if the chair drops out now? The new chair must know all lines that are final. So there is one more rule for elections. **Do not vote for somebody whose minutes are behind yours.**

Three members have line 7. A new chair needs three votes. So at least one of the voters has line 7, and this one refuses every candidate without it. A final line cannot get lost.

In Raft, the minutes are a **replicated log**. A line is an **entry**, and "final" is called **committed**. Each server carries out the committed entries in order. So all of them reach the same state.

<!-- level: intermediate -->

The minutes become a log. Each entry has a position, a term and a command. A was the leader in term 4 and had written an entry at position 7 that nobody else received. Then A failed, and C was elected for term 5.

1. A program sends "ALD = 26" to C. C writes it at position 7, with term 5.
2. C sends the entry to all. B stores it. **2 of 5.**
3. D stores it. **3 of 5: committed.** C carries it out and answers "saved".
4. E stores it a little later.
5. A comes back. Its position 7 has term 4. C finds the difference, and A **replaces** its entry with that of C.

Nobody was ever told that the entry of A was saved. So it may disappear.

**Who may become the leader?** A server votes only for a candidate whose log is at least as up to date as its own. First the term of the last entry counts, then the position. After step 3, a server without entry 7 of term 5 can no longer reach 3 votes.

<!-- level: advanced -->

**A trap.** A new leader finds entries of older terms that are not yet committed. It may not count copies of these and then call them committed. The Raft paper shows a case in which such an entry is replaced later, although it was on a majority. So a leader counts only entries of its *own* term. When one of them is committed, all entries before it are too. Therefore a new leader usually begins with an empty entry.

**The log must not grow for ever.** Each server saves a snapshot of its state from time to time and drops the older entries. A server that was away for long gets the snapshot first.

**Changing the group.** If you replace servers, two majorities, of the old group and of the new one, must not decide apart from each other. Raft has special steps for this. 

**Where the picture breaks down:** a committee can discuss and change a line that is final. A log cannot. If "ALD = 26" was a mistake, you add a new entry that corrects it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on consensus.
- [The Raft consensus algorithm](https://raft.github.io/): with an interactive picture in which you can stop servers and watch an election.
- [In search of an understandable consensus algorithm](https://raft.github.io/raft.pdf) by Ongaro and Ousterhout: sections 5.1 to 5.4 cover this lesson.
- [Failure modes of etcd](https://etcd.io/docs/v3.6/op-guide/failures/): what a real system does when servers fail or the network is cut.
