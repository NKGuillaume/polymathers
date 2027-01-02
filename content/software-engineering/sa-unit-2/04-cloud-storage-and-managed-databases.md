---
slug: cloud-storage-and-managed-databases
title: Cloud storage and managed databases
objectives:
- Choose where data goes by how it’s read and changed
- Work out when a cheap shelf becomes the dearer one
concepts:
- storage-by-use
exercises:
- key: which-shelf
  concept: storage-by-use
  kind: check
  dimension: application
  format: sort
  groups:
    Database:
    - Bookings, searched by day
    - Phone numbers that change
    File storage:
    - X-ray pictures from this year
    - The PDF of each bill
    Archive:
    - X-rays from 9 years ago, kept by law
  replies:
  - piece: The PDF of each bill
    note: It’s written once and opened whole. That there’s a bill, for whom and how much, goes into the database.
  - piece: X-rays from 9 years ago, kept by law
    note: Perhaps one of them is asked for each year. Why pay for the front shelf?
  prompt: The clinic’s data. Where does each belong?
  reference_answer: 'Searched and changed: database. Read whole: file storage. Hardly ever read: archive.'
  difficulty: 2
- key: which-shelf-2
  concept: storage-by-use
  kind: check
  dimension: application
  format: sort
  groups:
    Database:
    - Tickets sold, by showing
    - Seats that are still free
    File storage:
    - This year’s trailers
    - Posters for the web page
    Archive:
    - All films from 1998 to 2015
  replies:
  - piece: Seats that are still free
    note: Two people want the last one at once. That’s work for a database.
  prompt: A film festival. Where does each belong?
  reference_answer: Seats change every second. Trailers are played whole. The old films mostly wait.
  difficulty: 2
  case_of: which-shelf
- key: cheap-shelf
  concept: storage-by-use
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Keeping = GB × price to keep. Reading = GB × price to read. Add them up.
  - 'Divide what you save by the price for reading: that’s how much you may read.'
  - 'Smaller case: storage in a cellar for \$5 instead of \$15, but \$2 each time you go in. After 5 visits, it’s
    even.'
  parts:
  - kind: number
    ask: What does the front shelf cost a month, in dollars?
    right: 10
    slips:
    - t: 1
      note: 500 × 0.02, check the decimal point.
    - t: 100
      note: 500 × 0.02, check the decimal point.
    reply: 500 × 0.02.
  - kind: number
    ask: And the archive, if you read 100 GB a month, in dollars?
    right: 5
    slips:
    - t: 2
      note: That’s for keeping. You read, too.
    - t: 3
      note: That’s for reading. Keeping costs as well.
    reply: 500 × 0.004 = 2, and 100 × 0.03 = 3.
  - kind: choice
    ask: A new research project reads all 500 GB each month. What now?
    right:
    - The archive would be dearer
    wrong:
    - t: The archive is still cheaper
      note: '2 for keeping, 15 for reading: 17.'
    - t: It makes no difference
      note: \$10 against \$17.
    reply: \$17 against \$10. The shelf didn’t get dearer. You just go there more often.
  prompt: 'The clinic has 500 GB of old X-rays. Front shelf: \$0.02 a month for each GB, reading is free. Archive:
    \$0.004 a month for each GB, and \$0.03 for each GB that you read (made-up prices).'
  reference_answer: The price for keeping is on the poster. The price for reading is in the small print.
  difficulty: 2
- key: cheap-shelf-2
  concept: storage-by-use
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Keeping = GB × price to keep. Reading = GB × price to read. Add them up.
  - 'Divide what you save by the price for reading: that’s how much you may read.'
  - 'Smaller case: storage in a cellar for \$5 instead of \$15, but \$2 each time you go in. After 5 visits, it’s
    even.'
  parts:
  - kind: number
    ask: What does the front shelf cost a month, in dollars?
    right: 40
    slips:
    - t: 400
      note: 2,000 × 0.02, check the decimal point.
    - t: 10
      note: That’s the archive, without reading.
    reply: 2,000 × 0.02.
  - kind: number
    ask: How much can they read from the archive for what they save on keeping? In GB a month.
    right: 1000
    slips:
    - t: 30
      note: That’s what they save in dollars.
    - t: 2000
      note: Then reading would cost 60, and they only save 30.
    reply: They save 40 − 10 = 30 dollars. 30 ÷ 0.03 = 1,000 GB.
  - kind: choice
    ask: An anniversary is coming, and they’d like to show 300 old shows in a month, about 900 GB. Is the archive
      still fine?
    right:
    - Yes, just about
    wrong:
    - t: No, 900 GB is almost everything
      note: It’s under half, and under the limit of 1,000.
    - t: Yes, and they could read all 2,000 GB, too
      note: That would cost 60 for reading alone.
    reply: '10 + 27 = 37, against 40. But order them early: an archive can take hours.'
  prompt: 'A TV station has 2,000 GB of old shows. Front shelf: \$0.02 a month for each GB, reading is free. Archive:
    \$0.005 a month for each GB, and \$0.03 for each GB that you read (made-up prices).'
  reference_answer: Work out how often you may go to the cellar. Then it’s a plan and not a hope.
  difficulty: 2
  case_of: cheap-shelf
- key: picture-in-a-row
  concept: storage-by-use
  kind: check
  dimension: application
  format: steps
  code:
  - table bookings
  - time    9:00
  - name    short text
  - xray    the whole picture, 30 MB
  solved:
  - What does each line of the table carry around with it?
  - Keep the large thing in file storage, and its address in the row.
  - 'Smaller case: the library catalog has a shelf mark for each book, not the book.'
  parts:
  - kind: line
    ask: Tap the line that makes the list slow.
    right: 4
    miss: Which one is a thousand times larger than the others?
    reply: Each row drags a 30 MB picture along.
  - kind: fix
    ask: What should be in the row instead?
    text: xray    {{address of the file}}
    tiles:
    - t: a smaller picture
      note: Still a picture in each row.
    - t: half of the picture
      note: Which half does the doctor need?
    reply: A short text. The picture’s only fetched when someone wants to see it.
  - kind: choice
    ask: Today has 40 bookings with a picture. How much did the list have to carry?
    right:
    - About 1,200 MB
    wrong:
    - t: About 30 MB
      note: That’s one of them.
    - t: About 70 MB
      note: 30 + 40? Each of the 40 has its own.
    inOrder:
    - About 30 MB
    - About 70 MB
    - About 1,200 MB
    reply: 40 × 30 MB, to show names and times.
  prompt: The list of today’s bookings used to open in half a second. Since last week, it takes 20. Look at the
    table.
  reference_answer: The database is good at finding. The file storage is good at holding. Let each do what it’s
    good at.
  difficulty: 3
- key: picture-in-a-row-2
  concept: storage-by-use
  kind: check
  dimension: application
  format: steps
  code:
  - table messages
  - text    short
  - video   the whole file, 80 MB
  - sent    time
  solved:
  - What does each line of the table carry around with it?
  - Keep the large thing in file storage, and its address in the row.
  - 'Smaller case: the library catalog has a shelf mark for each book, not the book.'
  parts:
  - kind: line
    ask: Tap the line that makes it slow.
    right: 3
    miss: Which one is far larger than the others?
    reply: The whole video sits in the message.
  - kind: fix
    ask: What should be in the row instead?
    text: video   {{address of the file}}
    tiles:
    - t: the video, but shorter
      note: It’d still come along with each message.
    - t: nothing at all
      note: Then nobody can find it any more.
    reply: The list shows a small preview. The video comes when you tap it.
  - kind: choice
    ask: The address is in the row, the file’s in storage. What can go wrong now?
    right:
    - One’s deleted and the other one stays
    wrong:
    - t: Two people can’t watch it at once any more
      note: File storage is made for that.
    - t: The messages lose their order
      note: The time is still in the row.
    reply: An address without a file, or a file that nobody knows of. So decide who cleans up, and in which order.
  prompt: A chat program for a football club. “Show the last 50 messages” takes forever since everyone’s been sharing
    videos. Look at the table.
  reference_answer: 'Splitting solves the speed, and brings a new job: keeping the two together.'
  difficulty: 3
  case_of: picture-in-a-row
- key: storage-recall-1
  concept: storage-by-use
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Three places, three uses. Finish the rule.
  reference_answer: The use decides, not the size alone.
  difficulty: 1
  text: What’s searched and changed goes into a {{database}}. What’s read whole goes into {{file storage}}. What’s
    hardly ever read goes into an {{archive}}.
  decoys:
  - email
  - function
  - firewall
- key: storage-recall-2
  concept: storage-by-use
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: An archive saves you \$12 a month on keeping. Reading costs \$0.04 for each GB. Up to how many GB a month
    is it worth it?
  reference_answer: 12 ÷ 0.04.
  difficulty: 2
  answer: 300
  tolerance: 0
  unit: GB
- key: storage-recall-3
  concept: storage-by-use
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: You rent a *managed* database. Who does it?
  reference_answer: The provider knows the machine. Only you know what the data means.
  difficulty: 2
  groups:
    The provider:
    - Replace a broken disk
    - Install security updates
    You:
    - Add a missing index
    - Decide who may read what
  replies:
  - piece: Add a missing index
    note: The provider sees a slow query, but not which one your patients are waiting for.
- key: storage-apply-1
  concept: storage-by-use
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A doctor sometimes needs an X-ray from 8 years ago while the patient is sitting there. The archive takes
    up to 12 hours. What do you do?
  reference_answer: The booking says who’s coming tomorrow. So the system can order the pictures tonight.
  difficulty: 3
  options:
  - text: Fetch them the night before the visit
    correct: true
  - text: Keep all of them on the front shelf for good
    note: That works. But it costs five times as much, for a few a week.
  - text: Ask the patient to come back tomorrow
    note: Once, perhaps. Not as a rule.
- key: storage-apply-2
  concept: storage-by-use
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “We’ve got a managed database, so we have backups.” What do you check?
  reference_answer: Try it once, with a stopwatch. That’s the topic of a whole lesson in the next unit.
  difficulty: 2
  options:
  - text: Whether you can bring one back, and how long it takes
    correct: true
  - text: Whether the provider has enough disks for all of you
    note: That’s the one thing you can leave to them.
  - text: Whether the backups have sensible names
    note: Nice to have. Does one of them open?
- key: storage-distinguish-1
  concept: storage-by-use
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Somebody wants it. Do they want a *whole thing*, or *a fact out of many*?
  reference_answer: The first kind asks a file storage. The second asks a database.
  difficulty: 3
  groups:
    A whole thing:
    - “Play the recording of that call”
    - “Print the contract”
    A fact out of many:
    - “Who has a visit on Friday?”
    - “How many called in May?”
  replies:
  - piece: “How many called in May?”
    note: You don’t want to hear the calls. You want to count them.
- key: storage-transfer-1
  concept: storage-by-use
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your winter clothes are in storage across town. It’s cheap, and each trip costs you an hour. In which
    case is that a bad idea?
  reference_answer: It’s not how much you put there. It’s how often you have to go and get it.
  difficulty: 3
  options:
  - text: The weather turns back and forth in March
    correct: true
  - text: The storage place has a lift and a guard
    note: Good for the clothes. Not the point.
  - text: You own more winter clothes than before
    note: You’d save even more.
- key: storage-connect-1
  concept: storage-by-use
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan will make the day list slow. Fix it.
  reference_answer: And the address of each file goes into the booking.
  difficulty: 3
  lines:
  - Bookings go into the database
  - X-rays go into the database, too
  - Old X-rays go into the archive
  wrong: 1
  fix: X-rays go into file storage
  decoys:
  - X-rays go into the function
  - X-rays go into an email
  replies:
  - piece: X-rays go into the function
    note: It forgets them by the next call.
  - piece: X-rays go into an email
    note: Then you’d be looking for them there.
---

## A fifth of the price {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: storage-by-use -->
<!-- short -->

In the cellar of the clinic there are 20,000 X-rays. The law says: keep them for ten years. They need to go somewhere.

<!-- figure: 1 -->

### Three places
<!-- figure: 2 -->

### The best one?
<!-- figure: 3 -->

<!-- task: which-shelf -->

<!-- task: picture-in-a-row -->

## The small print {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: storage-by-use -->
<!-- short -->

### Deleted, and still on the bill
<!-- figure: 4 -->

<!-- task: cheap-shelf -->

### Tell a friend
Ask **how often it’s read, and how**. Then work out keeping *plus* reading. The cheapest shelf is only cheap as long as you leave it alone.

Next puzzle: machine, function, shelves. Dr. Osei asks: “**So what will it be per month?**”

## Real shelves, real waiting times {#full-1}
<!-- locator: Full text -->

The prices in this lesson are made up, but the idea is real. Amazon’s archive shelves, for instance, are described like this in their documentation (looked up in January 2027):

- **Glacier Instant Retrieval:** ready in milliseconds, paid for at least 90 days.
- **Glacier Flexible Retrieval:** minutes to 12 hours, at least 90 days.
- **Glacier Deep Archive:** 9 to 48 hours, at least 180 days.

So there are cheap shelves without a wait, too. You pay for that with a higher fee. Other providers have similar ones under other names.

You don’t have to move things by hand. You can set a rule: “after one year, put it in the archive; after ten, delete it”. Check such rules twice before you switch them on. They’re very obedient.

## What “managed” takes off your hands {#full-2}
<!-- locator: Full text -->

With a managed database, the provider looks after machines, updates, backups, and often a second copy that takes over if the first one fails. For a team without night shifts, that’s worth a lot.

These stay with you: which tables there are, which indexes, who may see what, and whether a backup can really be brought back. And so does the bill, which is higher than for a plain machine. In the last unit, you wrote down why it’s still right for the clinic: nobody there can repair a database at night.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Object storage classes](https://aws.amazon.com/s3/storage-classes/) Amazon’s shelves, side by side.
- [Understanding the archive classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html) with waiting times and minimum days.
