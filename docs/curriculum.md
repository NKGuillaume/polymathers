# Curriculum: books and concepts

The owner's list (2026-12-22), one pathway per book and per concept. A pathway appears in the app only when its lessons are written, checked and published. There are no "coming soon" entries.

Status: **built** (in `content/`), or blank (not written yet). For the number of lessons, count the files in `content/`.

On 2026-12-24 the owner set the order of work: Code Patterns, How Computing Systems Work, Cracking the Coding Interview, Behavioral Interview Preparation, System Design, AI Engineering, Software Engineering Excellence, Functional Programming in Scala, Computer Systems, Code, The Art of Computer Programming, then refactoring and testing, site reliability engineering, and more depth for the rest. Behavioral interview practice is the only place where AI grades answers.

## What a book pathway is

A companion, not a copy: original lessons on the ideas a book teaches, in our own words, order, examples and questions. It names the book and its author, says it is independent of them, and does not replace the book. Only public domain texts are quoted (with the translation and section named), and each quotation is checked against the source file.

Length follows the book. A pathway may start short and grow.

Each lesson: two ideas; each idea written at three levels, with two hands-on tasks in the lesson, at least two recall and two apply questions, and one question per lesson that joins ideas.

## Books

| Area | Book | Pathway |
|---|---|---|
| Mathematics | How to Prove It (Velleman) | **built**: `how-to-prove-it` |
| | Calculus: A Complete Course (Adams) | see `understanding-the-derivative` (from Active Calculus) for the first part |
| | Linear Algebra Done Right (Axler) | |
| | Understanding Analysis (Abbott) | |
| | Fundament Analysis (Kaltenbäck) | |
| Coding | The Pragmatic Programmer (Thomas, Hunt) | **built**: `pragmatic-programmer` |
| | Beautiful C++ (Davidson, Gregory) | |
| | C++17 in Detail (Filipek) | |
| | Functional Programming in Scala | |
| | The Art of Writing Efficient Programs (Pikus) | |
| Software development | Designing Data-Intensive Applications (Kleppmann) | **built**: `data-intensive-applications` |
| | C++ Concurrency in Action (Williams) | |
| | Software Engineering at Google | |
| | The Mythical Man-Month (Brooks) | |
| Software design | A Philosophy of Software Design (Ousterhout) | **built**: `philosophy-of-software-design` |
| | C++ Software Design (Iglberger) | |
| | Fundamentals of Software Architecture (Richards, Ford) | |
| | Refactoring (Fowler) | |
| Computer science | Code (Petzold) | **built**: `code-hidden-language` |
| | Computer Systems: A Programmer's Perspective (Bryant, O'Hallaron) | **built**: `computer-systems` |
| | Hello World (Fry) | **built**: `hello-world-algorithms` |
| | The Art of Computer Programming (Knuth) | shelved on 2026-12-23, planned again on 2026-12-24 with 16 lessons. Bit masks, permutations and backtracking are in `data-structures-and-algorithms`; the rest is kept in `docs/shelved` |
| Artificial intelligence | AI Engineering (Huyen) | **built**: `ai-engineering` |
| | AI Superpowers (Lee) | |
| | The Inevitable (Kelly) | |
| Problem solving (chess) | Art of Attack in Chess (Vuković) | |
| | Chess Structures (Flores Rios) | |
| | Dvoretsky's Endgame Manual | |
| | Endgame Strategy (Shereshevsky) | |
| | Learning: Breadth vs. Specialisation | |
| | Modern Chess Strategy (Pachman) | |
| | Positional Decision Making in Chess (Gelfand) | |
| | Questions of Modern Chess Theory (Lipnitsky) | |
| | Secrets of Modern Chess Strategy (Watson) | |
| | Think Like a Grandmaster (Kotov) | |
| | Zurich International Chess Tournament 1953 (Bronstein) | |
| Philosophy | Meditations (Marcus Aurelius) | **built**: `meditations`, quotes Long's public domain translation |
| | Beyond Good and Evil (Nietzsche) | |
| | Consilience (Wilson) | |
| | Gödel, Escher, Bach (Hofstadter) | |
| | Letters from a Stoic (Seneca) | |
| | Lying (Bok) | |
| | Polymath (Ahmed) | |
| | The Birth of Tragedy (Nietzsche) | |
| | The Myth of Sisyphus (Camus) | |
| | The Nicomachean Ethics (Aristotle) | |
| | The Republic (Plato) | **built**: `the-republic`, quotes Jowett's public domain translation |
| | Zen in the Martial Arts (Hyams) | |
| Psychology | Charisma (Lindholm) | |
| | Don't Believe Everything You Think (Nguyen) | |
| | Emotional Alchemy (Ochsner) | |
| | Full Catastrophe Living (Kabat-Zinn) | |
| | Human Problem Solving (Newell, Simon) | **built**: `human-problem-solving` |
| | In Extremis Leadership (Kolditz) | |
| | On Combat (Grossman, Christensen) | |
| | Psycho-Cybernetics (Maltz) | |
| | Stress Without Distress (Selye) | |
| | Studies in Machiavellianism (Christie, Geis) | |
| | The Mask of Sanity (Cleckley) | |
| | The Mental Game of Poker (Tendler) | |
| | The Psychology of Interrogations, Confessions and Testimony (Gudjonsson) | |
| | The Psychopath (McCord, McCord) | |
| | The Survivor Personality (Siebert) | |
| | The Upside of Stress (McGonigal) | |
| | Thinking Body, Dancing Mind (Huang, Lynch) | |
| | Why Zebras Don't Get Ulcers (Sapolsky) | |
| Business and money | Machine, Platform, Crowd (McAfee, Brynjolfsson) | |
| | Permission Marketing (Godin) | |
| | Remote (Fried, Heinemeier Hansson) | |
| | The Millionaire Fastlane (DeMarco) | |
| | What Would Google Do? (Jarvis) | |
| Career | Mastery (Greene) | |
| | Ultralearning (Young) | |

## Concepts

| Subject | Built | Not written yet |
|---|---|---|
| Computer science | `how-computing-systems-work` (started), `code-patterns` (started), `programming-foundations`, `data-structures-and-algorithms`, `databases-and-sql`, `how-the-web-works` | Operating systems, Computer architecture, Networks, Cybersecurity |
| Software engineering | distributed systems and data storage, in `data-intensive-applications`; `system-design` and `system-design-interview` (adapted from The System Design Primer, CC BY 4.0); software design, in `philosophy-of-software-design` | Design patterns, Architecture, Testing, Refactoring |
| Mathematics | `understanding-the-derivative`; proof and logic, in `how-to-prove-it`; `algebra`; `discrete-mathematics`; `probability-and-statistics`; `linear-algebra` | Integrals, Mathematical logic beyond `how-to-prove-it`, Computability |
| Physics | `motion-and-forces` | Electromagnetism, Thermodynamics, Waves and optics, Relativity, Quantum mechanics, Statistical mechanics, Particle physics, Astrophysics |
| Psychology | `mind-and-behaviour` | Cognitive, Behavioural, Developmental and Social psychology, Neuroscience, Cognitive science |
| Philosophy | `thinking-clearly` | Logic, Epistemology, Metaphysics, Ethics, Philosophy of science, Philosophy of mind |
| Artificial intelligence | `how-ai-works` | Machine learning, Deep learning, Language models, Reinforcement learning, AI engineering |

## Math and physics roadmap review

This records the decisions and comparison for [issue #45](https://github.com/NKGuillaume/polymathers/issues/45). The roadmap is planning input, not approval to build all 148 proposed math lessons or the 90-lesson physics pathway.

The owner decided on 2026-12-25 that math answers stay written in advance and are checked by rules, not AI, and that Mathematics Foundations (#55) comes first. No later pathway order is approved here.

### Existing coverage

The roadmap should extend the 56 lessons already in `content/`, not count them as new:

| Existing pathway | Lessons | Roadmap relationship |
|---|---:|---|
| Algebra | 6 | Extend into Mathematics Foundations (#55); foundational functions and trigonometry remain gaps. |
| Discrete Mathematics | 14 | Not listed in the roadmap. Keep it as a separate, existing pathway; do not drop or duplicate it. |
| How to Prove It | 8 | Extend into Mathematical Logic and Proofs (#56), while preserving its existing logic and proof lessons. |
| Linear Algebra | 8 | Extend this pathway (#58). |
| Understanding the Derivative | 8 | Extend into Calculus (#59); integration is not covered yet. |
| Probability and Statistics | 6 | Extend this pathway (#61). |
| Motion, Forces and Energy | 6 | The existing physics coverage is mechanics; the 90-lesson plan is a much broader pathway (#62). |
| **Total** | **56** | **50 mathematics and 6 physics lessons.** |

Other planned overlaps also need to stay distinct: Problem Solving and Mathematical Reasoning (#57) overlaps with the psychology pathway `human-problem-solving`; Real Analysis (#60) builds on proof and calculus foundations. These are reasons to link and scope the new pathways, not reasons to duplicate existing lessons.

### Assessment formats in the roadmap

The app has six rule-graded formats: choice, numeric, fill in the blanks, fix the mistake, order, and sort. Math must use written answer keys and rule-based checks. Open-text grading is not part of this plan.

| Proposed format | Current support |
|---|---|
| Fill in the blank | Directly supported. |
| Numerical answer | Directly supported, with a configured tolerance. |
| Multiple valid answers | Not generic; choice requires one correct option. Use only a constrained numeric answer or another format with a complete answer key. |
| Equation completion | Supported with blanks or numeric answers when the accepted answer is unambiguous; there is no general symbolic-equivalence checker. |
| Missing step | Supported with blanks or ordering. |
| Mistake detection | Supported with the fix format. |
| Counterexample | Only when the answer can be constrained to fixed choices or numbers; there is no free-form answer format for math. |
| Graph interpretation | A static graph can be paired with a choice or number question; there is no graph-specific response format. |
| Graph construction | Not supported; it needs graph-input UI and grading. |
| Diagram completion | Not supported as a learner-drawn response; it needs diagram-input UI and grading. |
| Matching | Sort can classify items into groups, but cannot express arbitrary one-to-one pairs. |
| Ordering | Directly supported. |
| Multi-step problem | Can be split across several fixed-answer tasks; there is no dedicated partial-credit multi-step response. |
| Cross-disciplinary problem | This is a problem context, not an answer format; use one of the supported formats for its answer. |

### Concept-map links

Some of the roadmap's math-to-physics links already exist as cross-pathway `related` concepts: `velocity-and-speed` links to `average-velocity` and `slope-and-intercept`; `acceleration` links to `second-derivative`; `net-force` links to `vector-arithmetic`; and `work` links to `dot-product`.

The remaining roadmap links point to concepts that are not written yet, including integrals to Gauss's law, eigenvalues to quantum operators, adjoints to Hilbert spaces, probability to entropy or the Boltzmann distribution, and Fourier analysis to quantum field theory. Add those links when both concepts exist. Use a prerequisite link only when one idea is actually needed to learn the other; use a related link for supporting connections. The map should recommend useful next steps without requiring learners to finish all of mathematics before starting physics.

## Evidence behind the lesson format

What the research supports, how strongly, and where it stops.

| Feature | Evidence | Limits and what we do about them |
|---|---|---|
| Questions from memory after each lesson | Retrieval practice in real classrooms helps, on average about half a standard deviation ([Yang et al., 2021](https://doi.org/10.1037/bul0000309)) | Less certain in mathematics ([2025 review](https://eric.ed.gov/?id=EJ1478558)). Lessons there keep worked examples beside the questions. |
| Reviews spread over days | Spaced retrieval beats massed retrieval, g = 0.74 ([Latimier et al., 2021](https://link.springer.com/10.1007/s10648-020-09572-8)) | The best gap depends on how long you want to remember. FSRS estimates it from the learner's own answers. |
| Reviews that mix subjects | Interleaving helps, g = 0.42 ([Brunmair and Richter, 2019](https://doi.org/10.1037/bul0000209)) | Strongest for telling similar things apart, weak or negative for word lists. We mix ideas and do not claim more. |
| Fill-in, repair, ordering and sorting tasks | An application of retrieval practice with immediate feedback. We know of no direct comparison of these four formats. | Doing them minutes after reading shows short-term memory, so they never count above recall. Only the later recall and reviews raise mastery. |
| Text at three levels | Fits the finding that help useful to beginners can hinder experts. Not tested for this app. | The learner can always switch level. |
