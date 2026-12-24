---
slug: a-lock-with-two-keys
title: A lock with two keys
objectives:
- Calculate a huge power on a clock in a few steps
- Follow how a public key can lock a message that it cannot open
concepts:
- fast-powers
- public-key-encryption
exercises:
- key: fast-powers-recall-1
  concept: fast-powers
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: You have $x$. How many multiplications does it take to reach $x^{32}$ by squaring?
  answer: 5
  tolerance: 0
  reference_answer: '$x^2, x^4, x^8, x^{16}, x^{32}$: each one is the square of the one before.'
  difficulty: 1
- key: fast-powers-recall-2
  concept: fast-powers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You know $x$, $x^2$, $x^4$, $x^8$ and $x^{16}$. Which of them do you multiply to get $x^{21}$?
  options:
  - text: $x^{16}$, $x^4$ and $x$
    correct: true
  - text: $x^{16}$, $x^8$ and $x$
    note: The exponents add up to 25.
  - text: $x^{8}$, $x^{8}$ and $x^4$
    note: The exponents add up to 20.
  reference_answer: 'Exponents are added when you multiply powers: $16 + 4 + 1 = 21$.'
  difficulty: 1
- key: fast-powers-apply-1
  concept: fast-powers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is $5^{16} \bmod 11$? Square four times, and reduce each time.
  answer: 5
  tolerance: 0
  reference_answer: $5^2 = 25 \equiv 3$, $5^4 \equiv 9$, $5^8 \equiv 81 \equiv 4$, $5^{16} \equiv 16 \equiv 5$.
  difficulty: 2
- key: fast-powers-apply-2
  concept: fast-powers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the last digit of $3^{20}$?
  answer: 1
  tolerance: 0
  reference_answer: 'Mod 10: $3^2 = 9$, $3^4 \equiv 81 \equiv 1$, and $3^{20} = (3^4)^5 \equiv 1$.'
  difficulty: 2
- key: public-key-encryption-recall-1
  concept: public-key-encryption
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Ben wants to send Ana a secret message. Which key does he use to lock it?
  options:
  - text: Ana's public key
    correct: true
  - text: Ben's own private key, which nobody else has
    note: Then everybody could open it with Ben's public key.
  - text: Ana's private key
    note: Ben does not have it. If he had it, it would not be private.
  reference_answer: Only the key that belongs to it, Ana's private key, opens the message.
  difficulty: 1
- key: public-key-encryption-recall-2
  concept: public-key-encryption
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What would an attacker need to find in order to work out an RSA private key from the public key $(n, e)$?
  options:
  - text: The two primes whose product is $n$
    correct: true
  - text: The message that somebody has encrypted with it
    note: One message does not reveal the key. Anybody can encrypt messages of their own.
  - text: The inverse of $e$ mod $n$
    note: The private key is the inverse mod $(p-1)(q-1)$, not mod $n$.
  reference_answer: With the primes, $(p-1)(q-1)$ is easy to calculate, and then so is the inverse of $e$.
  difficulty: 1
- key: public-key-encryption-apply-1
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Ana's public key is $n = 55$, $e = 3$. You want to send her the number 4. Which number do you send?
  answer: 9
  tolerance: 0
  reference_answer: $4^3 = 64$, and $64 \bmod 55 = 9$.
  difficulty: 2
- key: public-key-encryption-apply-2
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A company publishes an update for its program. Your computer should be able to check that the update is
    really from the company. What does the company do?
  options:
  - text: It signs with its private key, and you check with the public one
    correct: true
  - text: It signs with its public key, and you check with the private one
    note: You do not have the private key. And anybody could sign with the public key.
  - text: It encrypts the update with your public key, so that only you can read it
    note: This hides the update, but anybody could have done it. It proves nothing about the sender.
  reference_answer: Only the company has its private key, so nobody else could have made the signature.
  difficulty: 2
- key: public-key-encryption-connect-1
  concept: public-key-encryption
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: A tiny RSA key uses $p = 3$, $q = 11$ and $e = 7$. What is the private key $d$, between 1 and 20?
  answer: 3
  tolerance: 0
  reference_answer: '$(p-1)(q-1) = 2 \cdot 10 = 20$. You need the inverse of 7 mod 20: $7 \cdot 3 = 21 \equiv 1$,
    so $d = 3$.'
  difficulty: 3
- key: fast-powers-do-1
  concept: fast-powers
  kind: check
  dimension: application
  format: order
  prompt: Calculate $2^{10} \bmod 11$ by squaring. 10 is 8 + 2. Put the steps in order.
  items:
  - 'Square 2: that is 4, for the exponent 2'
  - 'Square 4: 16 leaves 5, for the exponent 4'
  - 'Square 5: 25 leaves 3, for the exponent 8'
  - 'Multiply the results for 8 and 2: 3 · 4 = 12'
  - 'Take the remainder: 1'
  reference_answer: $2^{10} = 1{,}024 = 93 \cdot 11 + 1$.
  difficulty: 2
- key: fast-powers-do-2
  concept: fast-powers
  kind: check
  dimension: application
  format: blanks
  prompt: Which squares do you need for $x^{25}$?
  text: |-
    As a sum of powers of 2, 25 = 16 + {{8}} + {{1}}.
    You reach $x^{16}$ with {{4}} squarings.
  decoys:
  - '2'
  - '5'
  - '6'
  reference_answer: Then you multiply $x^{16}$, $x^8$ and $x$. That is 6 multiplications instead of 24.
  difficulty: 2
- key: public-key-encryption-do-1
  concept: public-key-encryption
  kind: check
  dimension: application
  format: order
  prompt: Ben sends Ana a secret number. Put the steps in order.
  items:
  - Ana picks two secret primes
  - Ana publishes their product and the number e
  - Ben locks his number with these two public numbers
  - The locked number travels over the open network
  - Ana opens it with her private key
  reference_answer: Everything that travels may be seen by everybody. The primes and the private key never leave
    Ana.
  difficulty: 2
- key: public-key-encryption-do-2
  concept: public-key-encryption
  kind: check
  dimension: application
  format: sort
  prompt: Who may see it?
  groups:
    Everybody:
    - The public key
    - The locked message
    Only Ana:
    - The private key
    - The two primes
  reference_answer: If somebody knew the primes, they could calculate the private key.
  difficulty: 2
- key: fast-powers-distinguish-1
  concept: fast-powers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: How many multiplications does squaring save for $x^{1000}$, compared with multiplying by $x$ each time?
  options:
  - text: More than 980 of 999
    correct: true
  - text: About half, since the exponent is halved
    note: It is halved *again and again*, not once. After 10 halvings only 1 is left.
  - text: None, since the squares have to be multiplied too
    note: They do, but there are only 9 squarings and 5 more multiplications.
  reference_answer: $1{,}000 = 512 + 256 + 128 + 64 + 32 + 8$. That takes $9 + 5 = 14$ multiplications.
  difficulty: 3
- key: fast-powers-transfer-1
  concept: fast-powers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A list of numbers begins with 1, and each number is 3 times the one before. What is the last digit of
    the number at place 101? The first number, 1, is at place 1.
  answer: 1
  tolerance: 0
  reference_answer: At place 101 stands $3^{100}$. Since $3^4 = 81 \equiv 1$, you get $3^{100} = (3^4)^{25} \equiv
    1$.
  difficulty: 4
- key: public-key-encryption-distinguish-1
  concept: public-key-encryption
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which key does the job?
  groups:
    The public key of Ana:
    - Lock a message that only Ana may read
    - Check that Ana really wrote a text
    The private key of Ana:
    - Open a message that was sent to Ana
    - Sign a text in the name of Ana
  reference_answer: What only Ana should be able to do needs the private key. What everybody should be able to do
    needs the public one.
  difficulty: 3
- key: public-key-encryption-transfer-1
  concept: public-key-encryption
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Ana's public key is posted on a web page. An attacker replaces it there by his own. What happens when
    Ben sends a message to Ana?
  options:
  - text: The attacker can read it, although nobody broke the encryption
    correct: true
  - text: Ben notices at once, because the new key does not work
    note: The key of the attacker works perfectly well. It just belongs to somebody else.
  - text: Nobody can read it, because the two keys do not fit together
    note: The key of the attacker fits his own private key, so he can open the message.
  reference_answer: 'Encryption says nothing about whose key it is. For this reason web pages have certificates:
    a third party signs that this key belongs to this name.'
  difficulty: 4
---

## Square, and square again {#fast-powers}
<!-- locator: Idea 1 -->
<!-- concept: fast-powers -->
<!-- level: beginner -->

How do you calculate 3 to the power 16? You could multiply by 3 again and again, 15 times. Or you **square**:

- 3 × 3 = 9, which is 3 to the power 2
- 9 × 9 = 81, which is 3 to the power 4
- 81 × 81 = 6,561, which is 3 to the power 8
- one more square gives 3 to the power 16

That is 4 multiplications instead of 15.

It is like folding a sheet of paper. Each fold doubles the number of layers, so 4 folds give 16 layers. You can fold real paper only about 7 times, but you can square as often as you like.

And 3 to the power 13? 13 is 8 + 4 + 1. So multiply the squares for 8, for 4 and for 1.

<!-- level: intermediate -->

To find $a^e \bmod n$, square again and again, and reduce after every step. Then multiply the squares that you need. The [binary form](concept:binary-place-value) of $e$ tells you which.

$3^{13} \bmod 7$, with $13 = 8 + 4 + 1$:

- $3^1 = 3$
- $3^2 = 9 \equiv 2$
- $3^4 \equiv 2^2 = 4$
- $3^8 \equiv 4^2 = 16 \equiv 2$

So $3^{13} = 3^8 \cdot 3^4 \cdot 3^1 \equiv 2 \cdot 4 \cdot 3 = 24 \equiv 3$.

An exponent with $k$ binary digits needs fewer than $2k$ multiplications. In encryption, exponents can have 2,048 binary digits. That is about 4,000 steps, where the simple way would need more steps than there are atoms in the universe.

Reducing is part of the trick. Without it, the numbers themselves would become too long to store.

<!-- level: advanced -->

In code, the exponent is halved in each round:

```python
def power(a, e, n):
    result = 1
    while e > 0:
        if e % 2 == 1:
            result = result * a % n
        a = a * a % n
        e = e // 2
    return result
```

What stays true in every round is that $\text{result} \cdot a^e$ has the same remainder. At the end $e = 0$, so only the result is left. Python has this built in: `pow(a, e, n)`.

The way back is another matter. If you know $a$, $n$ and $a^e \bmod n$, how do you find $e$? For large, well chosen numbers nobody knows a fast way on an ordinary computer. This is the **discrete logarithm** problem. Easy in one direction and hard in the other: many methods of encryption are built on such a pair.

There is a trap in the code above. It takes longer for each 1 in the exponent. If the exponent is a secret key, somebody who measures the time can learn about it. Libraries for encryption are written so that the time does not depend on the key.


## Everybody may lock, one may open {#public-key-encryption}
<!-- locator: Idea 2 -->
<!-- concept: public-key-encryption -->
<!-- level: beginner -->

You want to receive secret letters from people you have never met. How can you agree on a secret key, if everybody can listen?

You do not have to. Send everybody an **open padlock**, and keep the only key. Anybody can put a letter in a box and snap your padlock shut. After that, even the sender cannot open it. Only you can.

The padlock is your **public key**. The key in your pocket is your **private key**. Your browser starts almost every secure connection with an idea like this.

Two things are different from a real padlock. The "lock" is a pair of numbers, and locking is a calculation. And a padlock does not tell you whose it is. If somebody swaps it for their own on the way, they can read your letters. So you must also check that a public key belongs to the right person.

<!-- level: intermediate -->

In the method **RSA**, Ana does this once, here with very small numbers:

1. She picks two primes, $p = 5$ and $q = 11$, and publishes $n = pq = 55$.
2. She calculates $(p-1)(q-1) = 40$ and picks $e = 3$, which shares no divisor with 40. The pair $(55, 3)$ is her public key.
3. She finds the inverse of 3 mod 40. It is $d = 27$, her private key.

Ben sends the number 7. He calculates $7^3 = 343 \equiv 13 \pmod{55}$ and sends 13. Ana calculates $13^{27} \bmod 55$ and gets 7.

To find $d$, an attacker would need the 40, and so the primes. Here that is easy: $55 = 5 \cdot 11$. If $n$ has over 600 digits, nobody is known to be able to split it.

<!-- level: advanced -->

Why does it work? By a theorem of Euler, exponents of numbers mod $n = pq$ run on a clock with $(p-1)(q-1)$ hours, if the number shares no divisor with $n$. Since $ed \equiv 1$ on that clock, $m^{ed} \equiv m^1 = m$. For a product of two different primes, this holds even for the other numbers.

What it does **not** promise matters just as much:

- Nobody has proved that splitting $n$ is hard. It has only resisted every attempt so far.
- A large quantum computer could split it. For this reason the US institute NIST published the first standards for replacements in 2024.
- The calculation above is not safe as it stands. The same message always gives the same result, so an attacker can encrypt guesses and compare. Real systems mix in random data first, and use the slow public key only to agree on a fast ordinary key.

So learn from the small version, and use a tested library for real secrets.

The keys also work in the other order. If Ana calculates with her private key, everybody can check it with the public one. That is a digital **signature**: it hides nothing, but it shows who wrote it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on number theory and cryptography.
- [A Method for Obtaining Digital Signatures and Public-Key Cryptosystems](https://people.csail.mit.edu/rivest/Rsapaper.pdf) by Rivest, Shamir and Adleman, the article from 1978 that introduced RSA.
