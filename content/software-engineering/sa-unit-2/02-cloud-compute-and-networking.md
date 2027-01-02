---
slug: cloud-compute-and-networking
title: Cloud compute and networking
objectives:
- Pick a machine by the resource that runs out first
- Open only the doors that somebody outside really needs
concepts:
- cloud-machines-and-doors
exercises:
- key: which-size
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: steps
  code:
  - size     memory  processors  month
  - small    2 GB    1           $15
  - medium   4 GB    1           $30
  - large    8 GB    4           $60
  solved:
  - 'Which runs out first: memory or processor? That one picks the size.'
  - Use the busiest hour, and leave some room.
  - 'Smaller case: a van for 6 people and 2 suitcases. The seats decide, not the trunk.'
  parts:
  - kind: number
    ask: How much memory do you need with the reserve, in GB?
    right: 3.75
    slips:
    - t: 3
      note: That’s without the reserve.
    - t: 4
      note: That’s a size in the list. What do you need?
    reply: 3 × 1.25.
  - kind: choice
    ask: Which size do you take?
    right:
    - Medium
    wrong:
    - t: Small
      note: 2 GB. On Monday at 8, it’d fall over.
    - t: Large
      note: Fits as well, for double the price and no gain.
    inOrder:
    - Small
    - Medium
    - Large
    reply: The smallest one that can hold it.
  - kind: choice
    ask: 'The seller: “Large has four times the processors!” What do you say?'
    right:
    - Memory runs out first, so that’s no help here
    wrong:
    - t: Good, the more processors, the faster it runs
      note: A quarter of one is in use. The others would be idle.
    - t: Good, then the memory will last longer
      note: Processors don’t replace memory.
    reply: Pay for what’s scarce.
  prompt: The booking program needs 3 GB of memory on Monday at 8. It uses a quarter of one processor. You’d like
    a quarter more memory than needed, as a reserve. Look at the prices (made up).
  reference_answer: Size follows from the resource that runs out first, at the busiest hour.
  difficulty: 2
- key: which-size-2
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: steps
  code:
  - size     memory  processors  month
  - small    2 GB    1           $15
  - medium   4 GB    1           $30
  - large    8 GB    4           $60
  solved:
  - 'Which runs out first: memory or processor? That one picks the size.'
  - Use the busiest hour, and leave some room.
  - 'Smaller case: a van for 6 people and 2 suitcases. The seats decide, not the trunk.'
  parts:
  - kind: choice
    ask: What runs out first here?
    right:
    - The processors
    wrong:
    - t: The memory
      note: 1 GB is enough, and every size has that.
    - t: The disk
      note: Nobody has mentioned it.
    reply: Three of them, busy all the time.
  - kind: choice
    ask: Which size do you take?
    right:
    - Large
    wrong:
    - t: Small
      note: One processor does the work of three. It’d take all night and the morning.
    - t: Medium
      note: More memory, still one processor.
    inOrder:
    - Small
    - Medium
    - Large
    reply: The only one with at least 3.
  - kind: number
    ask: It runs only 4 hours of 24. Large costs $60 for a full month. What do you pay if you rent it just for those
      hours, in dollars?
    right: 10
    slips:
    - t: 15
      note: 60 ÷ 4. But it’s 4 hours *of 24*.
    - t: 60
      note: Only if it runs idle for 20 hours.
    reply: 60 × 4 ÷ 24.
  prompt: At night, a program makes X-ray pictures smaller. It needs 1 GB of memory, and keeps 3 processors busy.
    Look at the prices (made up).
  reference_answer: The same clinic, and another program needs another machine. And it goes home in the morning.
  difficulty: 2
  case_of: which-size
- key: open-or-closed
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: sort
  groups:
    Open to everyone:
    - The booking page
    Only from inside:
    - The database
    - The list of error messages
    Only for you, with a key:
    - The door for repairs on the machine
  replies:
  - piece: The list of error messages
    note: It tells an attacker just what’s broken.
  - piece: The door for repairs on the machine
    note: You do need to get in. But not from any computer in the world.
  prompt: Who has to get in? Put each door into its group.
  reference_answer: One door for patients. The rest is for machines among themselves, or for you.
  difficulty: 2
- key: open-or-closed-2
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: sort
  groups:
    Open to everyone:
    - The main entrance
    - The café
    Only from inside:
    - The door from the workshop to the halls
    Only for a few, with a key:
    - The storage vault
  replies:
  - piece: The café
    note: It wants guests, even those without a ticket.
  prompt: A museum. Who has to get in? Put each door into its group.
  reference_answer: 'The same question as in the cloud: who *needs* this door?'
  difficulty: 2
  case_of: open-or-closed
- key: too-wide
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - booking page   from anywhere
  - web server     from booking page
  - database       from anywhere
  - repair door    from your office
  solved:
  - 'Read each rule as a sentence: who may reach what?'
  - “Anywhere” is right for exactly one of them.
  - 'Smaller case: a hotel. The lobby’s open. The kitchen isn’t.'
  parts:
  - kind: line
    ask: Tap the rule that’s open far too wide.
    right: 3
    miss: Who has to talk to the database?
    reply: The whole world can knock at the database.
  - kind: fix
    ask: How should it read?
    text: database  from {{web server}}
    tiles:
    - t: anyone with a password
      note: Then the whole world can try passwords.
    - t: nowhere
      note: Then the booking page can’t store anything.
    reply: Only the one that needs it.
  - kind: choice
    ask: “But it has a strong password!” Why change the rule anyway?
    right:
    - One mistake alone then lets nobody in
    wrong:
    - t: Strong passwords don’t exist any more
      note: They do. People still paste them into emails.
    - t: The database gets faster that way
      note: That’s not why.
    reply: 'Two locks: first you’d have to get to the door, and then have the key.'
  prompt: These are the rules for who may reach which part of the clinic’s system. Booking works. Then you read
    them once more.
  reference_answer: The booking page worked with the wrong rule, too. That’s why nobody notices it.
  difficulty: 3
- key: too-wide-2
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - shop page      from anywhere
  - orders         from shop page
  - database       from orders
  - repair door    from anywhere
  solved:
  - 'Read each rule as a sentence: who may reach what?'
  - “Anywhere” is right for exactly one of them.
  - 'Smaller case: a hotel. The lobby’s open. The kitchen isn’t.'
  parts:
  - kind: line
    ask: Tap the rule that’s open far too wide.
    right: 4
    miss: Who has to be able to repair things?
    reply: Anybody on earth may try to sign in as the repair crew.
  - kind: fix
    ask: How should it read?
    text: repair door  from {{office network}}
    tiles:
    - t: any country but ours
      note: Everybody except the ones who need it.
    - t: the shop page
      note: Then the shop’s visitors are one step away from it.
    reply: Or through a sign-in with a second code. But not from just anywhere.
  - kind: choice
    ask: How do you find out whether the new rule works?
    right:
    - Try the door from a café
    wrong:
    - t: Look at whether orders keep arriving
      note: They arrived with the wrong rule, too.
    - t: Ask the provider for a certificate
      note: It covers their part. This rule is yours.
    reply: A closed door is only closed once you’ve tried to get in.
  prompt: An online shop has these rules. All orders arrive. Then you read them once more.
  reference_answer: Test what *should* work, and what *shouldn’t*. Most people forget the second one.
  difficulty: 3
  case_of: too-wide
- key: doors-recall-1
  concept: cloud-machines-and-doors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How do you pick a machine and its doors?
  reference_answer: A size for the hard hour, and a reason for each open door.
  difficulty: 1
  text: Take the resource that {{runs out}} first, at the {{busiest}} hour. Then open only the doors that somebody
    outside {{needs}}.
  decoys:
  - average
  - shines
  - likes
- key: doors-recall-2
  concept: cloud-machines-and-doors
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Public or private part of the network?
  reference_answer: Reminders go *out*. Nobody has to come *in* for that.
  difficulty: 1
  groups:
    Public:
    - The page that patients open
    Private:
    - The database with the bookings
    - The program that sends reminders
  replies:
  - piece: The program that sends reminders
    note: It calls the text service. No one calls it from outside.
- key: doors-recall-3
  concept: cloud-machines-and-doors
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A patient books. Bring the path through the network into order.
  reference_answer: The phone never talks to the database itself. So that one needs no public door.
  difficulty: 1
  items:
  - The phone calls the public address
  - The web server takes the request
  - It asks the private database
  - The answer goes back to the phone
- key: doors-apply-1
  concept: cloud-machines-and-doors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program needs 6 GB at the busiest hour. You want a third on top as a reserve. How many GB should the
    machine have at least?
  reference_answer: 6 + 2.
  difficulty: 2
  answer: 8
  tolerance: 0
  unit: GB
- key: doors-apply-2
  concept: cloud-machines-and-doors
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The cloud has places all over the world. The clinic’s patients live in one town, and the law wants the
    data in the country. Which place do you pick?
  reference_answer: 'The law rules some out. Among the others, near is good: each click travels there and back.'
  difficulty: 2
  options:
  - text: The nearest one that’s in the country
    correct: true
  - text: The cheapest one, as distance doesn’t matter
    note: It matters for the law, and a bit for the waiting.
  - text: Three on three continents, to be safe
    note: Then the data is in two countries where it mustn’t be.
- key: doors-distinguish-1
  concept: cloud-machines-and-doors
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The booking page is down. Would a second machine *in another building* have helped?
  reference_answer: Two of a thing help if *one of them* breaks. A bug breaks both at once.
  difficulty: 3
  groups:
    'Yes':
    - The power went out in one building
    - A machine broke
    'No':
    - The new version has a bug
    - Both machines use one broken database
  replies:
  - piece: Both machines use one broken database
    note: Look for what they share. That’s the single weak spot.
- key: doors-transfer-1
  concept: cloud-machines-and-doors
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A family business gives each worker a key to every room, “so that no one’s ever stuck”. One key gets lost.
    What would have been better?
  reference_answer: The smaller the key, the smaller the loss.
  difficulty: 3
  options:
  - text: Keys by what each one needs to get to
    correct: true
  - text: One more lock on each of the doors
    note: The lost key would be a lost set of keys.
  - text: No keys at all, only trust
    note: Then nobody would have to lose one.
- key: doors-connect-1
  concept: cloud-machines-and-doors
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan pays for something that helps nobody. Fix it.
  reference_answer: Line 3 tells you when it’s time for the next size. Until then, you don’t have to pay for it.
  difficulty: 3
  lines:
  - Busiest hour needs 3 GB
  - We take the largest machine
  - We watch the memory each week
  wrong: 1
  fix: We take 4 GB
  decoys:
  - We take 2 GB
  - We take ten small ones
  replies:
  - piece: We take 2 GB
    note: On Monday at 8, it’s over.
  - piece: We take ten small ones
    note: Each of them has 2 GB, and the program needs 3.
---

## A machine of your own {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: cloud-machines-and-doors -->
<!-- short -->

Dr. Osei decides to rent the base and have a small program built on top. So you need a machine in the cloud.

<!-- figure: 1 -->

### Two floor plans
<!-- figure: 2 -->

### What a stranger sees
<!-- figure: 3 -->

<!-- task: open-or-closed -->

<!-- task: too-wide -->

## How large, and how many? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: cloud-machines-and-doors -->
<!-- short -->

### Two buildings
<!-- figure: 4 -->

<!-- task: which-size -->

### Tell a friend
Size it for the **busiest hour**, by what runs out first. Then ask of every door: **who needs it?** If nobody can say, close it.

Next puzzle: at 3 in the morning, nobody books anything. And the machine is running, and **you’re paying for it**.

## The words you’ll meet {#full-1}
<!-- locator: Full text -->

Cloud providers use many names. Most of them stand for something you already know.

- **Instance or virtual machine:** a rented computer. In truth it’s a slice of a larger one.
- **Container:** your program, packed with all it needs, so that it runs the same everywhere. Several of them share one machine.
- **Region:** a part of the world with several data centers, for instance “Ohio” or “Frankfurt”.
- **Availability zone:** one or more buildings within a region, with power and network of their own.
- **Virtual network:** your private floor in it. **Subnets** are its rooms. A *public* one has a door to the street.
- **Security group or firewall rule:** the list of who may go through which door.

On a first plan, three boxes are enough: public, private, and who may cross the line between them.

## Start small, and measure {#full-2}
<!-- locator: Full text -->

You don’t need to get the size right for good. With a rented machine, a change takes minutes. So start with the smallest one that survives the busiest hour, and watch two numbers: memory and processor.

If either one often goes above about 80%, take the next size. If both stay below 30% for weeks, take a smaller one. That last case is easy to miss: somebody was careful once, and nobody has looked since.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Security best practices for your network](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-best-practices.html) from Amazon. Other providers say much the same.
- [Example: web and database servers](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-web-database-servers.html) a public and a private part, drawn out.
