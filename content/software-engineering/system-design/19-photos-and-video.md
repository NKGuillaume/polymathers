---
slug: photos-and-video
title: Photos and video
objectives:
- Plan an upload that does not pass through your servers
- Decide which sizes to make, and when
concepts:
- direct-uploads
- media-variants
exercises:
- key: direct-uploads-do-1
  concept: direct-uploads
  kind: check
  dimension: application
  format: order
  prompt: Put the upload of a video in order.
  items:
  - The phone asks for a permit
  - The server checks the user and signs it
  - The phone sends the file to the storage
  - The phone tells the server "done"
  - The server saves a row for the video
  replies:
  - piece: The server checks the user and signs it
    before: The phone asks for a permit
    note: The server does not know yet that somebody wants to upload.
  - piece: The phone sends the file to the storage
    before: The server checks the user and signs it
    note: Without a signed permit, the storage refuses the file.
  - piece: The phone tells the server "done"
    before: The phone sends the file to the storage
    note: Nothing is stored yet.
  - piece: The server saves a row for the video
    before: The phone tells the server "done"
    note: The row would point to a file that may never arrive.
  reference_answer: Small messages go to the server, and the large file goes to the storage.
  difficulty: 1
- key: direct-uploads-do-2
  concept: direct-uploads
  kind: check
  setting: review
  dimension: application
  format: fix
  prompt: The permit for an upload says four things. Find the dangerous line and fix it.
  lines:
  - Only under the name "nia/81.mp4"
  - Valid for 1 year
  - For a video
  - Signed by the server
  wrong: 1
  fix: Valid for 15 minutes
  decoys:
  - Valid until it is used
  - Valid for 15 days
  replies:
  - piece: Valid until it is used
    note: If it is never used, it stays open for ever.
  - piece: Valid for 15 days
    note: For two weeks, anybody who finds the link could replace the video.
  reference_answer: Whoever has the link can use it, so its time is short.
  difficulty: 1
- key: media-variants-do-1
  concept: media-variants
  kind: check
  dimension: application
  format: sort
  prompt: Nia uploads a video. What happens while she waits, and what happens in the background?
  groups:
    While she waits:
    - The original goes into the storage
    - The page shows "being prepared"
    In the background:
    - Three smaller qualities are made
    - A picture for the preview is made
  replies:
  - piece: The original goes into the storage
    note: Without it, there is nothing to work on.
  - piece: The page shows "being prepared"
    note: She learns at once that the upload worked.
  - piece: Three smaller qualities are made
    note: This can take minutes. She should not have to wait.
  - piece: A picture for the preview is made
    note: The video is already safe, so this can come later.
  reference_answer: Make the user wait only for what cannot be done later.
  difficulty: 1
- key: media-variants-do-2
  concept: media-variants
  kind: check
  dimension: application
  format: blanks
  prompt: A page shows 30 photos. An original has 4 MB, a small copy has 20 KB. Count 1 MB as 1,000 KB.
  text: 'With the originals, the page needs {{120}} MB.


    With the small copies, it needs {{600}} KB.


    That is {{200}} times less.'
  decoys:
  - '30'
  replies:
  - piece: '30'
    gap: 1
    note: This is the number of photos. Multiply it by 4 MB.
  - piece: '200'
    gap: 2
    note: Multiply the 30 photos by 20 KB.
  - piece: '120'
    gap: 2
    note: This is the number for the originals.
  - piece: '600'
    gap: 3
    note: This is the size in KB. Divide 120,000 KB by it.
  - piece: '30'
    gap: 3
    note: This is the number of photos. Divide 120,000 KB by 600 KB.
  reference_answer: 120 MB are 120,000 KB, and 120,000 / 600 = 200.
  difficulty: 2
- key: direct-uploads-recall-1
  concept: direct-uploads
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  typed: true
  text: For an upload, the server signs a {{permit}}, and the file goes straight to the {{storage}}.
  decoys:
  - receipt
  - database
  accept:
  - - Permit
    - PERMIT
    - pass
    - Pass
    - PASS
    - permission
    - Permission
    - PERMISSION
    - link
    - Link
    - LINK
    - url
    - Url
    - URL
    - signed link
    - Signed link
    - signed url
    - Signed url
    - presigned url
    - Presigned url
    - upload link
    - Upload link
    - ticket
    - Ticket
    - TICKET
  - - Storage
    - STORAGE
    - object storage
    - Object storage
    - object store
    - Object store
    - file storage
    - File storage
    - store
    - Store
    - STORE
    - storage service
    - Storage service
    - bucket
    - Bucket
    - BUCKET
    - blob storage
    - Blob storage
  replies:
  - piece: receipt
    gap: 1
    note: The server signs something *before* the upload.
  - piece: database
    gap: 2
    note: Large files do not go into tables. Where do they go?
  reference_answer: So the bytes never pass through the server.
  difficulty: 1
- key: direct-uploads-recall-2
  concept: direct-uploads
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: Whoever holds the link can use it, so it is valid only for a {{short}} time.
  decoys:
  - long
  accept:
  - - Short
    - SHORT
    - limited
    - Limited
    - LIMITED
    - brief
    - Brief
    - BRIEF
    - small
    - Small
    - SMALL
    - very short
    - Very short
  replies:
  - piece: long
    gap: 1
    note: What if the link falls into the wrong hands?
  reference_answer: After some minutes, a stolen link is worthless.
  difficulty: 1
- key: direct-uploads-apply-1
  concept: direct-uploads
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'An app gets 300 photos a minute, 5 MB each. Now they go through its servers: each photo comes in once
    and goes out once to the storage. How many MB per second do the servers no longer carry after the change to
    direct uploads?'
  answer: 50
  tolerance: 0
  unit: MB
  reference_answer: '300 a minute are 5 a second. 5 x 5 = 25 MB come in, and 25 MB go out: 50 in all.'
  difficulty: 2
- key: direct-uploads-apply-2
  concept: direct-uploads
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: The storage holds 10,000 files that no row points to. The phones lost their connection after the upload,
    before they could say "done". What do you do?
  options:
  - text: Delete files that have no row after a day
    correct: true
  - text: Send the files through the server again
    note: Then the servers carry all the bytes again, because of a rare case.
  - text: Make the permits valid for a longer time
    note: The uploads worked. It was the message afterwards that got lost.
  reference_answer: A clean-up job handles the rare case. A day is long enough for a slow "done" to arrive.
  difficulty: 3
- key: direct-uploads-distinguish-1
  concept: direct-uploads
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Which way should it take: through the app server, or straight to the storage?'
  groups:
    Through the server:
    - A vote for a photo
    - A new user name
    Straight to storage:
    - A film of 2 GB
    - A folder with 300 photos
  replies:
  - piece: A vote for a photo
    note: A few bytes, and the server has to count them.
  - piece: A new user name
    note: A few bytes that belong into a table.
  - piece: A film of 2 GB
    note: The server would carry it for many minutes.
  - piece: A folder with 300 photos
    note: Large files, and nothing in them has to be decided at once.
  reference_answer: Small facts go to the server, which decides. Large files go to the storage, which only keeps
    them.
  difficulty: 2
- key: direct-uploads-transfer-1
  concept: direct-uploads
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A furniture shop has a small office and a large warehouse. A supplier brings 500 chairs. Which way follows
    the idea of this lesson?
  options:
  - text: Bring them to the office, which passes them on
    note: Then the office carries every chair twice.
  - text: Give the supplier a key to the warehouse
    note: He could come back at any time and take anything.
  - text: Give him a pass for the gate, good for today
    correct: true
  reference_answer: The office decides, and the warehouse receives. The pass is good for one delivery and a short
    time.
  difficulty: 2
- key: media-variants-recall-1
  concept: media-variants
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: New sizes can be made at any time, as long as the {{original}} is kept.
  decoys:
  - smallest
  accept:
  - - Original
    - ORIGINAL
    - original file
    - Original file
    - original photo
    - Original photo
    - original image
    - Original image
    - original one
    - Original one
    - first file
    - First file
    - source
    - Source
    - SOURCE
    - source file
    - Source file
    - full-size file
    - Full-size file
    - largest file
    - Largest file
  replies:
  - piece: smallest
    gap: 1
    note: A small copy cannot be made large again.
  reference_answer: Every other file can be made again from it.
  difficulty: 1
- key: media-variants-recall-2
  concept: media-variants
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: The user goes on at once, while a worker makes the other sizes in the {{background}}.
  decoys:
  - browser
  accept:
  - - Background
    - BACKGROUND
    - back
    - Back
    - BACK
    - back end
    - Back end
    - backend
    - Backend
    - BACKEND
  replies:
  - piece: browser
    gap: 1
    note: The work is not done on the phone of the user.
  reference_answer: The upload is confirmed as soon as the original is safe.
  difficulty: 1
- key: media-variants-apply-1
  concept: media-variants
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 10,000 photos arrive each hour. One worker needs 1.8 seconds to make all sizes of one photo. How many
    workers are needed to keep up?
  answer: 5
  tolerance: 0
  reference_answer: '10,000 x 1.8 = 18,000 seconds of work arrive each hour. One worker does 3,600 of them: 18,000
    / 3,600 = 5.'
  difficulty: 3
- key: media-variants-apply-2
  concept: media-variants
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: Sometimes the queue gives the same job to two workers. Then an album shows the same small photo twice,
    under two random file names. What is the best repair?
  options:
  - text: Let the queue give out each job only once
    note: A worker can crash after its work is done. Then a repeat cannot be avoided.
  - text: Name the file after the photo and its size
    correct: true
  - text: Compare all photos every night and delete twins
    note: This costs a lot, and the twins are visible until the night.
  reference_answer: With `81-small.jpg`, the second worker writes the same file again, and one photo stays one photo.
  difficulty: 3
- key: media-variants-distinguish-1
  concept: media-variants
  kind: end_check
  stage: distinguish
  setting: design
  dimension: analysis
  format: sort
  prompt: A site has millions of photos. Make each size in advance, or when somebody first asks for it?
  groups:
    In advance:
    - The small photo on the start page
    - The face next to each comment
    At the first request:
    - A poster size that 1 in 10,000 orders
    - A new size for photos from 2009
  replies:
  - piece: The small photo on the start page
    note: Everybody sees it, and nobody should wait for it.
  - piece: The face next to each comment
    note: It is shown thousands of times a day.
  - piece: A poster size that 1 in 10,000 orders
    note: In advance, 9,999 of 10,000 would be made for nothing.
  - piece: A new size for photos from 2009
    note: Few of them will ever be opened again.
  reference_answer: In advance costs storage and work for everything. On request costs one person a short wait.
  difficulty: 3
- key: media-variants-transfer-1
  concept: media-variants
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A publisher prints a novel as a paperback and in large letters. An e-book and an audio book may follow
    later. Which one must never be lost?
  options:
  - text: The paperback, since it sells best
    note: It has page numbers and line breaks that an e-book cannot use.
  - text: The manuscript of the author
    correct: true
  - text: The large print, since it is clearest
    note: It is one of the copies, made for one purpose.
  reference_answer: Every edition is made from the manuscript, also those that nobody has thought of yet.
  difficulty: 2
- key: media-variants-connect-1
  concept: media-variants
  kind: end_check
  stage: connect
  setting: design
  dimension: synthesis
  format: choice
  prompt: A phone has sent a photo of 4 MB straight to the storage and has said "done". The small sizes will be
    ready in 20 seconds. What should the album do until then?
  options:
  - text: Keep the upload open until all sizes are ready
    note: The photo is safe already. Nobody has to wait for the rest.
  - text: Send the original of 4 MB to everybody who looks
    note: This is slow on phones, and nobody has checked the file yet.
  - text: Show "being prepared", then put the photo in
    correct: true
  reference_answer: The upload is finished for the user, and the sizes follow. An honest message fills the gap.
  difficulty: 4
---

## A pass for the gate {#direct-uploads}
<!-- locator: Idea 1 -->
<!-- concept: direct-uploads -->
<!-- level: beginner -->

Nia uploads a climbing video of 40 MB. On her connection this takes 32 seconds. If it goes through the app's server, the server spends these 32 seconds passing on bytes.

So the server only signs a permit: "Nia may store a file under this name in the next 15 minutes." Her phone sends the video straight to the storage and then tells the server: "Done."

**The server gives out a permit, and the file goes straight to the storage.**

It is like a delivery. The office writes a pass, and the truck drives to the warehouse.

The picture stops here: a guard at the gate may look into the truck. The storage does not look into the file.

<!-- level: intermediate -->

Nia's video of 40 MB takes 32 seconds at 10 megabits a second. The server should not carry these bytes. So:

1. Her phone asks for a permit.
2. The server checks who she is and signs it: one file name, 15 minutes.
3. The phone sends the file straight to the **object storage**.
4. The phone says "done", and the server saves a row with the name.

**The server gives out a permit, and the file goes straight to the storage.** The permit is a signed link, often called a **presigned URL**.

It is like a pass for a truck: the office signs, the warehouse receives. But a guard may look into the truck. The storage does not check the file.

<!-- level: advanced -->

**What if somebody else gets the link?** Whoever holds it can use it. So it lives for a short time. Give each upload a new name, or a second file may replace the first.

**What if "done" never arrives?** Then a file lies in the storage without a row. Delete such files after a day, or let the storage itself report new files.

**A video of 2 GB?** Send it in parts. If the connection breaks, only one part is repeated.

**Private files?** The same trick works for reading: the server checks the right and signs a link for a few minutes.


**Where the picture breaks down:** a truck comes once. A link can be used again until its time is up.


## One negative, many prints {#media-variants}
<!-- locator: Idea 2 -->
<!-- concept: media-variants -->
<!-- level: beginner -->

Nia uploads a photo of 4 MB. The start page of the club shows 20 photos, each as small as a stamp. If it sent the originals, that would be 80 MB.

So the app needs small copies. Making them takes some seconds, and Nia should not have to wait. The app stores the original, says "being prepared" and puts the job into a queue. A worker makes the smaller sizes.

**Keep the original, and make the other sizes later, in the background.**

A photo lab works like this: one negative, and prints in many sizes.

The picture stops here: a lab makes a print when somebody orders it. The app makes the sizes before anybody asks, even for photos that nobody will ever open.

<!-- level: intermediate -->

A photo of 4 MB arrives in the storage. A worker takes the job from a queue and makes three smaller files:

| Size | File |
|---|---|
| original | 4,000 KB |
| large | 400 KB |
| medium | 100 KB |
| small | 10 KB |

**Keep the original, and make the other sizes later, in the background.** A list with 20 photos now needs 20 x 10 = 200 KB, not 80,000 KB: 400 times less. Until the sizes are ready, the page says "being prepared".

Why keep the original? Next year, a new screen may need another size. A small copy cannot be made large again.

A photo lab does the same with one negative and many prints. But a lab waits for an order, and the app makes the sizes before anybody asks.

<!-- level: advanced -->

**The queue delivers a job twice?** Build the file name from the photo and the size, such as `81-small.jpg`. A second run writes the same file again, and nothing is doubled. See [safe repeats](concept:idempotent-operations).

**In advance, or at the first request?** In advance, if nearly every photo is seen. Make a rare size when somebody first asks.

**Video?** Several qualities, cut into pieces of a few seconds. Many workers share one film, and players can switch quality.

**Who picks the size?** The page lists the files, and the browser chooses. In HTML this is `srcset`.

**What else?** Checking the file, and removing the place where it was taken.

**Where the picture breaks down:** a negative fades. A lost original cannot be replaced, so it needs copies.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Uploading objects with presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html), in the Amazon S3 guide: a permit in practice.
- [Responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images), on MDN: how a browser picks a size.
