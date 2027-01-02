# Curriculum: books and concepts

**On 2026-12-29 the owner replaced this list with a plan of 19 pathways, 63 units and 376 lessons, in a new lesson format:** [Polymathers pathways around five skills](https://claude.ai/artifact/UUWKfEChDnuzpRQ5mvjqWe). Old lessons stay in the app until a new lesson replaces them, and those with no place in the plan are removed. Coding and behavioral interview practice are parked: kept as they are, with nothing new built on them. The rest of this page describes the older list, and the plan wins where they differ.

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
| Philosophy | Meditations (Marcus Aurelius) | |
| | Beyond Good and Evil (Nietzsche) | |
| | Consilience (Wilson) | |
| | Gödel, Escher, Bach (Hofstadter) | |
| | Letters from a Stoic (Seneca) | |
| | Lying (Bok) | |
| | Polymath (Ahmed) | |
| | The Birth of Tragedy (Nietzsche) | |
| | The Myth of Sisyphus (Camus) | |
| | The Nicomachean Ethics (Aristotle) | |
| | The Republic (Plato) | |
| | Zen in the Martial Arts (Hyams) | |
| Psychology | Charisma (Lindholm) | |
| | Don't Believe Everything You Think (Nguyen) | |
| | Emotional Alchemy (Ochsner) | |
| | Full Catastrophe Living (Kabat-Zinn) | |
| | Human Problem Solving (Newell, Simon) | removed on 2026-12-29: psychology is not in the plan. Four lessons are kept in `docs/shelved/psychology` for their questions |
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
| Computer science | `how-computing-systems-work`, `code-patterns` (started), `programming-foundations`, `data-structures-and-algorithms`, `databases-and-sql`, `how-the-web-works` | Operating systems, Computer architecture, Networks, Cybersecurity |
| Software engineering | distributed systems and data storage, in `data-intensive-applications`; `system-design` and `system-design-interview` (adapted from The System Design Primer, CC BY 4.0); software design, in `philosophy-of-software-design` | Design patterns, Architecture, Testing, Refactoring |
| Mathematics | `understanding-the-derivative`; proof and logic, in `how-to-prove-it`; `algebra`; `probability-and-statistics`; `statistics-hands-on` (units 1 to 7); linear algebra, in `tastes-as-arrows` | Integrals, Discrete mathematics, Mathematical logic, Computability |
| Physics | `motion-and-forces`; `mechanics-and-energy` (6 units and a capstone); `waves-electricity-and-modern-physics` (5 units and a capstone) | Optics, Thermodynamics, Relativity, Quantum mechanics, Statistical mechanics, Particle physics, Astrophysics |
| Psychology | removed on 2026-12-29. Two lessons are kept in `docs/shelved/psychology` until Probability & Statistics and Critical Thinking use them | Cognitive, Behavioural, Developmental and Social psychology, Neuroscience, Cognitive science |
| Philosophy | `thinking-clearly` (arguments and fallacies); `big-questions` (4 units and a capstone) | Logic, Metaphysics, Philosophy of science |
| Artificial intelligence | `how-ai-works` | Machine learning, Deep learning, Language models, Reinforcement learning, AI engineering |

## System Design consolidation for issue #37

**Replaced on 2026-12-29** by the System Design pathway of the new plan (22 lessons). The finance service, the sales ranking and the web crawler in the table below (22, 24 and 31) were removed, because the plan keeps two worked designs: a URL shortener and a news feed.

**Owner-approved plan:** combine System Design and System Design Interview Prep into the `system-design` pathway with 35 lessons and a final assessment. Preserve all 26 existing lesson and question short names. Write the nine new lessons first. Combining the pathways and migrating learner memberships is a separate change requiring the owner's approval before touching the live database.

| # | Lesson | Status |
|---:|---|---|
| 1 | Needs and numbers | Existing |
| 2 | Fast and available | Existing |
| 3 | Numbers out loud | Existing |
| 4 | How services talk | Existing |
| 5 | Open to others | Existing |
| 6 | From needs to calls and tables | **New** |
| 7 | Spreading the load | Existing |
| 8 | Doors and departments | Existing |
| 9 | Copies close by | Existing |
| 10 | Copies with a plan | Existing |
| 11 | Choosing a store | Existing |
| 12 | When a copy fails | Existing |
| 13 | Work for later | Existing |
| 14 | Protect the system | Existing |
| 15 | Failing gracefully | **New** |
| 16 | Watch and improve | Existing |
| 17 | Find it, then undo it | **New** |
| 18 | Leading an open question | Existing |
| 19 | Choices against the clock | Existing |
| 20 | What they see, and how to practise | Existing |
| 21 | Paste service | Existing |
| 22 | Personal finance service | Existing |
| 23 | Query cache | Existing |
| 24 | Sales ranking | Existing |
| 25 | Who follows whom | **New** |
| 26 | Social timeline | Existing |
| 27 | Search over posts | Existing |
| 28 | The next page, and the newest post | **New** |
| 29 | Photos and video | **New** |
| 30 | Social graph | Existing |
| 31 | Web crawler | Existing |
| 32 | Grow to millions of users | Existing |
| 33 | The finance service again | **New** |
| 34 | The web crawler again | **New** |
| 35 | A key-value store | **New** |
| Final | Find the problem, pick the right fix | **New assessment** |

### New lesson boundaries

- **6:** derive API calls and tables from user actions and access needs.
- **15:** show a useful fallback and stop calling a dependency that keeps failing. Link to DDIA for timeout and retry mechanics.
- **17:** trace a slow request across services and roll back to a known good version.
- **25:** state timeline requirements and model follower relationships in both directions.
- **28:** page a changing list without omissions or repeats, and reason about indexing delay. The cursor itself is already covered in lesson 5.
- **29:** upload media directly to storage and create alternate sizes in background work.
- **33–35:** redesign familiar services after one requirement changes and explain the consequences.

### Boundaries and implementation order

- Coding interviews (#34) may link to these system design lessons. It should not teach their architecture explanations again.
- Link to existing building-block lessons for deeper coverage, including How Computing Systems Work, Designing Data-Intensive Applications, and the SRE pathway.
- Preserve the System Design Primer attribution (CC BY 4.0) on adapted lessons and write original examples and questions.
- Author the nine new lesson files first on the pathway branch. Do not migrate memberships, hide or redirect the old pathway, or publish as part of lesson writing. Those affect learners and require a separate reviewed change and owner approval.

## Evidence behind the lesson format

What the research supports, how strongly, and where it stops.

| Feature | Evidence | Limits and what we do about them |
|---|---|---|
| Questions from memory after each lesson | Retrieval practice in real classrooms helps, on average about half a standard deviation ([Yang et al., 2021](https://doi.org/10.1037/bul0000309)) | Less certain in mathematics ([2025 review](https://eric.ed.gov/?id=EJ1478558)). Lessons there keep worked examples beside the questions. |
| Reviews spread over days | Spaced retrieval beats massed retrieval, g = 0.74 ([Latimier et al., 2021](https://link.springer.com/10.1007/s10648-020-09572-8)) | The best gap depends on how long you want to remember. FSRS estimates it from the learner's own answers. |
| Reviews that mix subjects | Interleaving helps, g = 0.42 ([Brunmair and Richter, 2019](https://doi.org/10.1037/bul0000209)) | Strongest for telling similar things apart, weak or negative for word lists. We mix ideas and do not claim more. |
| Fill-in, repair, ordering and sorting tasks | An application of retrieval practice with immediate feedback. We know of no direct comparison of these four formats. | Doing them minutes after reading shows short-term memory, so they never count above recall. Only the later recall and reviews raise mastery. |
| Text at three levels | Fits the finding that help useful to beginners can hinder experts. Not tested for this app. | The learner can always switch level. |
