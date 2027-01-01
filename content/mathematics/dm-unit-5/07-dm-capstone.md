---
slug: dm-capstone
title: 'Capstone: Sign-in and exam week'
objectives:
- Which work can you check cheaply?
- Which judgment stays with a person?
concepts:
- pigeonhole-principle
- public-key-encryption
- acyclic-graphs
- np-problems
exercises:
- key: field-01
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Sign-in codes are 3 digits and 1200 students need one. Which claim is forced?"
  options:
  - text: "Two students must share a code"
    correct: true
  - text: "Every student can have a unique code"
    note: There are only 1000 three-digit codes.
  reference_answer: "More students than codes forces a share."
  difficulty: 3
- key: field-02
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Exam papers are locked for each student. Which key locks a paper?"
  options:
  - text: "The student public key"
    correct: true
  - text: "The student secret key"
    note: Locking with the secret key lets anyone with the public key open it.
  reference_answer: "Lock with the public key."
  difficulty: 3
- key: field-03
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Course A requires B and B requires A. What can the exam planner do?"
  options:
  - text: "Nothing, until one requirement is removed"
    correct: true
  - text: "Place A first"
    note: A cycle has no first course.
  reference_answer: "A cycle blocks every order."
  difficulty: 3
- key: field-04
  concept: np-problems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An AI hands you an exam timetable. Which part do you keep?"
  options:
  - text: "Checking no student has two exams at once"
    correct: true
  - text: "Proving no shorter timetable exists"
    note: That search is the part you hand over.
  reference_answer: "Keep the check. Hand over the search."
  difficulty: 3
---

## The week {#brief}
<!-- locator: The week -->
<!-- concept: np-problems -->
<!-- short -->

Plan sign-in and exam week. Which part do you check yourself?

## Before you start {#read}
<!-- locator: Full text -->

Hand over the search. Keep the check. A cycle or a code collision is yours to catch before you sign off.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which check would you keep, and who signs off?
