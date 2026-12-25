---
slug: a-message-between-machines
title: A message between machines
objectives:
- Follow a message that is cut into packets and put together again
- Say what the address and the number of a packet are for
- Explain why one layer can be replaced without changing the others
concepts:
- packets-and-routes
- network-layers
exercises:
- key: packets-and-routes-do-1
  concept: packets-and-routes
  kind: check
  dimension: application
  format: blanks
  prompt: 'A message was cut into 5 packets. They arrive in this order: 1, 2, 5, 4.'
  text: 'Packet {{3}} is missing.


    {{1}} packet has to be sent again.


    In the finished message, packet 4 stands right before packet {{5}}.'
  decoys:
  - '4'
  replies:
  - piece: '4'
    gap: 1
    note: Packet 4 has arrived, only later than packet 5.
  - piece: '5'
    gap: 2
    note: All five would work too, but four of them are already there.
  - piece: '5'
    gap: 1
    note: Packet 5 is there. It came before packet 4.
  - piece: '4'
    gap: 3
    note: What comes after 4?
  reference_answer: The numbers show the gap and the right order. Nobody has to send the whole message again.
  difficulty: 1
- key: packets-and-routes-do-2
  concept: packets-and-routes
  kind: check
  dimension: application
  format: order
  prompt: A phone sends a photo to Sydney, and one packet gets lost. Put the events in order.
  items:
  - The phone cuts the photo into numbered packets
  - A router reads the address of the first packet
  - The first packet reaches the phone in Sydney
  - The phone in Sydney sees that number 3 is missing
  - Packet 3 is sent a second time
  - All the packets are put together to a photo
  replies:
  - piece: Packet 3 is sent a second time
    before: The phone in Sydney sees that number 3 is missing
    note: Nobody sends a packet twice before it is known to be missing.
  - piece: A router reads the address of the first packet
    before: The phone cuts the photo into numbered packets
    note: Routers pass on packets. First, there have to be some.
  reference_answer: The address is needed on the way, and the numbers are needed at the end.
  difficulty: 2
- key: packets-and-routes-do-3
  concept: packets-and-routes
  kind: check
  dimension: application
  format: blanks
  prompt: The function gets the numbers that have `arrived` and the `total` number of packets. It returns the numbers
    that are missing. For example, `missing([1, 2, 4], 5)` returns `[3, 5]`.
  text: "def missing(arrived, total):\n    gone = []\n    for number in range(1, {{total + 1}}):\n        if number\
    \ {{not in}} arrived:\n            gone.append(number)\n    return gone"
  decoys:
  - total
  - in
  replies:
  - piece: total
    gap: 1
    note: '`range` stops before this value, so the last packet is never checked: `missing([1, 2, 4], 5)` returns
      `[3]`.'
  - piece: in
    gap: 2
    note: 'This collects the packets that are there: `missing([1, 2, 4], 5)` returns `[1, 2, 4]`.'
  code: true
  reference_answer: '`range` stops before its second value, so it needs `total + 1` to include the last packet.'
  difficulty: 3
- key: network-layers-do-1
  concept: network-layers
  kind: check
  dimension: application
  format: order
  prompt: A laptop asks for a page by Wi-Fi. Order the parts of the packet from the inside to the outside.
  items:
  - 'The request: send me /news'
  - The number of the packet
  - The address of the receiver
  - The next machine, for Wi-Fi
  replies:
  - piece: The address of the receiver
    before: The number of the packet
    note: The layer with the address (IP) lies below the one with the number (TCP), so it wraps later.
  - piece: The next machine, for Wi-Fi
    before: The address of the receiver
    note: Wi-Fi is the last layer before the radio, so its wrapping is the outermost.
  reference_answer: The browser starts, and each layer below puts its wrapping around the whole.
  difficulty: 2
- key: network-layers-do-2
  concept: network-layers
  kind: check
  dimension: application
  format: sort
  prompt: Which layer cares about this?
  groups:
    Browser and server:
    - Which page is wanted
    - Which language the reader prefers
    Addresses (IP):
    - In which network the receiver is
    Wi-Fi or cable:
    - Which radio channel is free
    - How a bit becomes a flash of light
  replies:
  - piece: Which page is wanted
    note: A router does not need to know this.
  - piece: Which language the reader prefers
    note: This is a part of the request.
  - piece: In which network the receiver is
    note: The routers on the way need this.
  - piece: Which radio channel is free
    note: Only the next few metres matter here.
  - piece: How a bit becomes a flash of light
    note: This belongs to one kind of cable.
  reference_answer: 'Ask who needs to know it: the two ends, all the routers, or only the next machine.'
  difficulty: 2
- key: network-layers-do-3
  concept: network-layers
  kind: check
  dimension: application
  format: blanks
  prompt: A sensor sends a message of 100 bytes. The layer TCP adds 20 bytes, and the layer IP adds 20 more.
  text: 'IP passes on {{140}} bytes in all.


    Of these, {{40}} bytes are wrapping.


    When all the wrappings are off, the program at the other end gets {{100}} bytes.'
  decoys:
  - '120'
  - '20'
  replies:
  - piece: '120'
    gap: 1
    note: This is what TCP passes on. IP adds its own 20 bytes.
  - piece: '20'
    gap: 2
    note: Two layers have added something.
  - piece: '140'
    gap: 3
    note: The program never sees the wrappings.
  - piece: '120'
    gap: 3
    note: Both wrappings are taken off before the program gets the message.
  reference_answer: 100 + 20 + 20 = 140. Each wrapping is taken off again by the same layer on the other side.
  difficulty: 1
- key: packets-and-routes-recall-1
  concept: packets-and-routes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: A message is cut into numbered {{packets}}. Each one is passed on from {{machine}} to the next.
  decoys:
  - words
  - reader
  replies:
  - piece: words
    gap: 1
    note: A photo has no words, and it is cut too. What is each piece called?
  - piece: reader
    gap: 2
    note: Nobody reads the pieces on the way. What stands between the two phones?
  typed: true
  accept:
  - - Packets
    - PACKETS
    - packet
    - Packet
    - PACKET
    - data packets
    - Data packets
    - ip packets
    - Ip packets
  - - Machine
    - MACHINE
    - router
    - Router
    - ROUTER
    - a router
    - A router
    - one router
    - One router
    - a machine
    - A machine
    - one machine
    - One machine
    - computer
    - Computer
    - COMPUTER
    - a computer
    - A computer
    - one computer
    - One computer
    - node
    - Node
    - NODE
    - device
    - Device
    - DEVICE
  reference_answer: The number is for the receiver, and the address is for the machines on the way.
  difficulty: 1
- key: packets-and-routes-recall-2
  concept: packets-and-routes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: The machine on the way that reads the address of a packet and passes it on is a {{router}}.
  decoys:
  - browser
  replies:
  - piece: browser
    gap: 1
    note: The browser runs on your own device. This machine stands on the way.
  typed: true
  accept:
  - - Router
    - ROUTER
    - routers
    - Routers
    - ROUTERS
    - internet router
    - Internet router
    - network router
    - Network router
  reference_answer: It knows only the next step, not the whole way.
  difficulty: 1
- key: packets-and-routes-apply-1
  concept: packets-and-routes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A film of 6,000,000 bytes is sent in packets of 1,500 bytes. In the first attempt, 1 packet in 100 is
    lost. How many packets have to be sent a second time?
  answer: 40
  reference_answer: The film has 4,000 packets, and 1 in 100 of them is 40. If the film were one single piece, a
    fault would cost all of it.
  difficulty: 2
  tolerance: 0
- key: packets-and-routes-apply-2
  concept: packets-and-routes
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: During a video call, a cable between two cities breaks. The picture freezes for a moment, and then the
    call goes on. Nobody has touched anything. Why does it go on?
  options:
  - text: The two phones have found a new way to each other.
    note: The phones only know the first step. They do not see the network behind it.
  - text: The routers now pass the packets on to other neighbours.
    correct: true
  - text: The rest of the call was already stored on the phones.
    note: A call is live. What is said next cannot be stored yet.
  reference_answer: Each router only chooses the next step. When a neighbour is gone, it can choose another one,
    and the packets take another way.
  difficulty: 2
- key: packets-and-routes-distinguish-1
  concept: packets-and-routes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A packet carries an address and a number. Which of the two is needed for the job?
  groups:
    Address:
    - Choose the next machine on the way
    - Bring the packet to the right phone
    Number:
    - See that a piece is missing
    - Throw away a piece that came twice
  replies:
  - piece: Choose the next machine on the way
    note: The router asks where the packet has to go.
  - piece: Bring the packet to the right phone
    note: Two phones can get packets with the same number.
  - piece: See that a piece is missing
    note: There is a gap between the numbers.
  - piece: Throw away a piece that came twice
    note: The same number is there already.
  reference_answer: The address leads to the receiver. The number helps the receiver to put the message together.
  difficulty: 2
- key: packets-and-routes-transfer-1
  concept: packets-and-routes
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A museum sends a dinosaur skeleton to another city, in 40 boxes and with several vans. The vans may take
    different roads. What has to be written on each box?
  options:
  - text: Only the address of the other museum
    note: All the boxes could arrive, but nobody would notice if one is missing.
  - text: The address and the list of all roads to take
    note: If a road is closed, the list is useless. And nobody sees which box is missing.
  - text: The address and the number of the box, 1 to 40
    correct: true
  reference_answer: The drivers need the address, and the people at the other end need the number.
  difficulty: 3
- key: network-layers-recall-1
  concept: network-layers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Each layer puts the message into its own {{wrapping}} and does not look {{inside}}.
  decoys:
  - program
  - outside
  replies:
  - piece: program
    gap: 1
    note: The layer adds something around the message. Think of the envelope.
  - piece: outside
    gap: 2
    note: The outside is what the layer writes itself.
  typed: true
  accept:
  - - Wrapping
    - WRAPPING
    - wrapper
    - Wrapper
    - WRAPPER
    - envelope
    - Envelope
    - ENVELOPE
    - header
    - Header
    - HEADER
    - headers
    - Headers
    - HEADERS
    - wrap
    - Wrap
    - WRAP
    - packaging
    - Packaging
    - PACKAGING
    - package
    - Package
    - PACKAGE
    - cover
    - Cover
    - COVER
  - - Inside
    - INSIDE
    - in it
    - In it
    - into it
    - Into it
    - in
    - In
    - IN
    - within
    - Within
    - WITHIN
    - at the content
    - At the content
    - at the contents
    - At the contents
    - at the message
    - At the message
  reference_answer: So each layer can be replaced without changing the others.
  difficulty: 1
- key: network-layers-recall-2
  concept: network-layers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A packet arrives with several wrappings. Type the missing word.
  text: 'The receiver takes them off in the {{reverse}} order: the one that was put on last comes off first.'
  decoys:
  - same
  replies:
  - piece: same
    gap: 1
    note: You put on socks first and then shoes. Which do you take off first?
  typed: true
  accept:
  - - Reverse
    - REVERSE
    - opposite
    - Opposite
    - OPPOSITE
    - reversed
    - Reversed
    - REVERSED
    - inverse
    - Inverse
    - INVERSE
    - backward
    - Backward
    - BACKWARD
    - backwards
    - Backwards
    - BACKWARDS
  reference_answer: The outermost wrapping was put on last.
  difficulty: 1
- key: network-layers-apply-1
  concept: network-layers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sensor has 100 values of 10 bytes each. Each packet needs 40 bytes of wrapping. How many bytes are saved
    if all the values go in one packet and not in 100 packets?
  answer: 3960
  reference_answer: 100 packets need 100 x 50 = 5,000 bytes. One packet needs 1,000 + 40 = 1,040 bytes.
  difficulty: 3
  tolerance: 0
- key: network-layers-apply-2
  concept: network-layers
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A company replaces its copper cables with glass fibre. What has to be changed in the program of its web
    shop?
  options:
  - text: 'Nothing: only the lowest layer is new.'
    correct: true
  - text: The pages have to be sent as light.
    note: This is the job of the lowest layer. The shop hands over the same bytes as before.
  - text: The customers need a new address for the shop.
    note: The addresses belong to a layer above the cable. They can stay.
  reference_answer: Each layer uses the one below and does not know how it works inside.
  difficulty: 2
- key: network-layers-distinguish-1
  concept: network-layers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A wrapping and encryption are two different things. Which of them does this?
  groups:
    Wrapping:
    - It tells each layer what it needs to know
    - It comes off without any secret
    Encryption:
    - A spy on the way sees only noise
    - Only the right key opens it
  replies:
  - piece: It tells each layer what it needs to know
    note: The address for the router, the number for the receiver.
  - piece: It comes off without any secret
    note: Everybody can take it off. It only has to be the right layer.
  - piece: A spy on the way sees only noise
    note: A wrapping alone hides nothing.
  - piece: Only the right key opens it
    note: A wrapping has no key.
  reference_answer: A wrapping sorts the jobs. Encryption keeps a secret. A page with `https` uses both.
  difficulty: 3
- key: network-layers-transfer-1
  concept: network-layers
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A program stores photos in 30 places of its code, always with `save(photo)`. Only this function knows
    that the photos go to a disk. Next year, they are to go to a server in another city. What has to change?
  options:
  - text: All 30 places that call the function
    note: They only say that a photo should be saved, not where.
  - text: The inside of the function `save`
    correct: true
  - text: The format of all the photos
    note: The photo is what gets wrapped. The new way can carry the same bytes.
  reference_answer: It is the same idea as in a network. The callers use the layer below and do not look inside,
    so it can be replaced.
  difficulty: 3
- key: network-layers-connect-1
  concept: network-layers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: A message of 3,000 bytes is cut into packets with 1,000 bytes of the message in each. Every packet gets
    40 bytes of wrapping. Packet 2 is lost and sent again. How many bytes are sent altogether?
  answer: 4160
  reference_answer: There are 3 packets, and one is sent twice. That makes 4 x 1,040 bytes. In one piece, the loss
    would cost 2 x 3,040 = 6,080 bytes.
  difficulty: 4
  tolerance: 0
---

## A photo in 2,000 pieces {#packets-and-routes}
<!-- locator: Idea 1 -->
<!-- concept: packets-and-routes -->
<!-- level: beginner -->

You send a photo from Rome to a friend in Sydney. Your phone cuts it into about 2,000 pieces. Each piece is a **packet** with a number and the address of the receiver.

No cable goes straight to your friend. So a machine called a **router** reads the address and passes the packet on to the next router, and so on.

**A message is cut into numbered packets, and each is passed on from machine to machine.**

If packet 7 is lost, only packet 7 is sent again.

You could send a long story on postcards like this, each with a number and the address.

The picture stops here: a lost postcard is gone. The phone keeps its copy until the packet has arrived.

<!-- level: intermediate -->

You send a photo of 3,000,000 bytes from Rome to Sydney. A packet carries about 1,500 bytes, so the phone cuts the photo into 2,000 **packets**.

**A message is cut into numbered packets, and each is passed on from machine to machine.**

- The *address* is for the machines on the way. A **router** reads it and chooses the next machine. It does not plan the whole way.
- The *number* is for the receiver. If 1, 2, 4 and 5 arrive, only packet 3 is sent again.

Packets can take different ways and arrive in another order. The numbers put them right.

It is like a long story on numbered postcards. But a lost postcard is gone. The phone keeps its copy until the packet has arrived.

<!-- level: advanced -->

**Who repairs the losses?** Not the routers. They may lose a packet, deliver it twice or out of order. The two ends count and send again. This job is called [TCP](concept:tcp-and-udp).

**How does a router choose?** It has a table: for this group of addresses, use that neighbour. If a cable breaks, the tables change, and later packets take another way.

**No endless circles.** Each packet carries a small number, often 64 at the start. Each router takes 1 away. At 0, the packet is thrown away.

**Why pieces at all?** Many people can share one cable, and a fault costs one piece, not the whole film.

**Where the picture breaks down:** a postcard is moved. A packet is copied from machine to machine.


## The same page, with and without a cable {#network-layers}
<!-- locator: Idea 2 -->
<!-- concept: network-layers -->
<!-- level: beginner -->

At home, your laptop gets a page through a cable. In a café, it gets the same page by Wi-Fi. The browser is the same program and does not know the difference.

The jobs are split into layers. The browser writes a request. The next layer adds a packet number, the next one the address, and the last one brings it to the next machine.

**Each layer puts the message into its own wrapping and does not look inside.** The receiver takes the wrappings off in reverse order.

A letter lies in an envelope, and the envelope in a mailbag. The driver sees only the bag.

The picture stops here: "does not look" is a rule, not a lock. To keep a secret, encrypt the letter.

<!-- level: intermediate -->

At home, your laptop gets a page through a cable, and in a café by Wi-Fi. The browser is the same.

| layer | adds |
|---|---|
| browser | the request: "send me /news" |
| TCP | the number of the packet |
| IP | the address of the receiver |
| Wi-Fi or cable | the next machine |

**Each layer puts the message into its own wrapping and does not look inside.** The receiver takes them off in reverse order: Wi-Fi first, the request last.

A router takes off the outermost wrapping, reads the address, and puts on a new wrapping for the next step.

It is like a letter in an envelope in a mailbag. But "does not look" is a rule, not a lock. To keep a secret, encrypt the letter.

<!-- level: advanced -->

**What do you gain?** Each layer can be replaced alone. Wi-Fi came later than the web, and no page had to be written again.

**What does it cost?** The wrappings of TCP and IP need at least 40 bytes together. That is a lot for a message of 1 byte, so small messages are often collected first.

**The rule is broken at times.** Some devices on the way look deeper, for example to block a service. They may stop a new kind of message.

**Where the picture breaks down:** an envelope is lighter than a letter. With tiny messages, the wrapping is heavier.

Programs are built like this too. The idea returns in **A Philosophy of Software Design**, with [layers of abstraction](concept:layers-of-abstraction).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[How the Web Works](/pathways/how-the-web-works) goes on from here: how a name becomes an address, and what a browser and a server say to each other. [System Design](/pathways/system-design) shows when lost packets should be sent again and when it is better to go on without them.

- [Architecture](https://book.systemsapproach.org/foundation/architecture.html) in the free online textbook Computer Networks: A Systems Approach: layers and wrappings.
- [Internet](https://book.systemsapproach.org/internetworking/basic-ip.html) in the same book: how a router passes on a packet, and what it does not promise.
