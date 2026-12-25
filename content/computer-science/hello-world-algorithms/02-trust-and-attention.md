---
slug: trust-and-attention
title: How far to trust a machine
objectives:
- Tell too much trust from too little, and count what each costs
- Explain why automation can make the human part harder
concepts:
- calibrated-reliance
- automation-irony
exercises:
- key: calibrated-reliance-recall-1
  concept: calibrated-reliance
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is automation bias?
  options:
  - text: Relying on a machine too much
    correct: true
  - text: A machine that treats some groups unfairly
    note: That is bias in the system, not in how people use it.
  - text: Refusing a machine after a single mistake
    note: That is algorithm aversion.
  reference_answer: It covers following bad advice, and missing what the machine did not report.
  difficulty: 1
- key: calibrated-reliance-recall-2
  concept: calibrated-reliance
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What did the studies on algorithm aversion find?
  options:
  - text: An error costs a machine more trust than a person
    correct: true
  - text: People never accept any advice from a machine
    note: In other experiments they preferred it.
  - text: Machines make more mistakes than people do
    note: People avoided the machine even when it did better.
  reference_answer: We seem to forgive people more easily for the same mistake.
  difficulty: 1
- key: calibrated-reliance-apply-1
  concept: calibrated-reliance
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tool gives advice on 100 cases, and 90 times it is right. Its user follows 85 of the 90 right ones,
    and overrules 3 of the 10 wrong ones. If overruling always gives the opposite answer, how many cases end up
    right?
  answer: 88
  tolerance: 0
  unit: cases
  reference_answer: $85 + 3 = 88$. Following the tool blindly would have given 90, so overruling only pays if you
    know when to do it.
  difficulty: 2
- key: automation-irony-recall-1
  concept: automation-irony
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is ironic about automation?
  options:
  - text: It leaves people the hardest moments
    correct: true
  - text: It always needs more people than before
    note: The point is what is left for them, not how many they are.
  - text: It breaks down more often than people do
    note: A very reliable machine makes the problem worse.
  reference_answer: Less practice, and then the most difficult case.
  difficulty: 1
- key: automation-irony-recall-2
  concept: automation-irony
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must the driver do in a car with partial automation (level 2)?
  options:
  - text: Watch the road all the time
    correct: true
  - text: Look up only when a warning sounds
    note: The system may fail to notice the danger at all.
  - text: Nothing, until the end of the journey
    note: That would need a much higher level of automation.
  reference_answer: At this level the car helps, and the person is still driving.
  difficulty: 1
- key: automation-irony-apply-1
  concept: automation-irony
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A car drives at 72 km/h, which is 20 metres per second. The driver needs 3.5 seconds to look up, understand
    and act. How many metres does the car cover in that time?
  answer: 70
  tolerance: 0
  unit: m
  reference_answer: $20 \times 3.5 = 70$ metres.
  difficulty: 2
- key: automation-irony-connect-1
  concept: automation-irony
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A machine gets more reliable, and its operator pays less and less attention. How do the two ideas of this
    lesson meet here?
  options:
  - text: Trust grew, and practice shrank
    correct: true
  - text: The operator distrusts it because it is reliable
    note: Less attention is a sign of more trust, not of less.
  - text: They do not meet, as fewer errors mean no risk
    note: The rare error now meets someone who is unprepared.
  reference_answer: A reliable machine invites too much reliance, and the rare failure finds a person who is out
    of practice.
  difficulty: 3
- key: calibrated-reliance-do-1
  concept: calibrated-reliance
  kind: check
  dimension: application
  format: sort
  prompt: Too much trust, too little, or about right?
  groups:
    Too much:
    - They follow the route into a closed road, past the warning signs
    Too little:
    - They ignore a forecast that is right nine times in ten, as it failed once
    About right:
    - They check the tool's advice in the kind of case where it often fails
  reference_answer: The same tool can deserve trust in one case and doubt in another.
  difficulty: 2
- key: calibrated-reliance-do-2
  concept: calibrated-reliance
  kind: check
  dimension: application
  format: blanks
  prompt: A tool is right in 90 of 100 cases. A person alone is right in 80. Count the errors.
  text: Following the tool every time gives {{10}} errors. Never following it gives {{20}} errors. So ignoring the
    tool costs {{twice}} as many errors as following it blindly.
  decoys:
  - '90'
  - half
  - '80'
  reference_answer: Both are worse than knowing when the tool is weak.
  difficulty: 2
- key: calibrated-reliance-solve-3
  concept: calibrated-reliance
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Rules for using a reading aid for X-rays. Find the rule that invites automation bias, and fix it.
  lines:
  - The tool was tested on patients like ours.
  - Staff know in which cases it often errs.
  - If the tool marks nothing, the image needs no further look.
  - Cases where person and tool disagree are discussed.
  wrong: 2
  fix: If the tool marks nothing, a person still looks at the image.
  decoys:
  - If the tool marks nothing, the image is deleted at once.
  - If the tool marks nothing, the result is sent out as "healthy".
  reference_answer: A silent machine is easily taken for good news. Misses of this kind are part of automation bias.
  difficulty: 2
- key: automation-irony-do-1
  concept: automation-irony
  kind: check
  dimension: application
  format: order
  prompt: Put the irony of automation in order, from the start.
  items:
  - A machine takes over the routine work
  - The person only watches, and seldom acts
  - Their skill fades and their attention drops
  - A rare failure happens
  - The person must act at once, out of practice
  reference_answer: The better the machine, the longer the third step has to do its work.
  difficulty: 2
- key: automation-irony-do-2
  concept: automation-irony
  kind: check
  dimension: application
  format: blanks
  prompt: A car drives at 108 km/h, and the driver needs 4 seconds to look up and take over.
  text: Divide 108 by 3.6 to get {{30}} metres per second. In 4 seconds the car covers {{120}} metres. With a warning
    6 seconds ahead, the driver has {{2}} seconds to spare.
  decoys:
  - '27'
  - '432'
  - '10'
  reference_answer: $30 \times 4 = 120$, and $6 - 4 = 2$. Early warnings buy time, and time is what a surprised
    person lacks.
  difficulty: 2
- key: automation-irony-solve-3
  concept: automation-irony
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Does the design ease the irony, or make it worse?
  groups:
    Eases it:
    - Staff do the task by hand once a week
    - The system warns early that it is getting unsure
    - If nobody reacts, the machine stops safely by itself
    Makes it worse:
    - Staff only watch, for eight hours without a break
    - The system hands over without notice when it fails
  reference_answer: Practice, early notice and a safe stop help. Long watching and sudden handovers do not.
  difficulty: 2
- key: calibrated-reliance-distinguish-1
  concept: calibrated-reliance
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A tool reads print with 95% accuracy and handwriting with 40%. A person gets 80% right on both. There are 100 pages of each. Count the errors.
  text: Always following the tool gives {{65}} errors. Never following it gives {{40}}. Following it for print only gives {{25}}.
  decoys:
  - '135'
  - '45'
  - '5'
  replies:
  - piece: '135'
    note: That counts the pages the tool gets right, 95 + 40.
  - piece: '45'
    note: Count both kinds of page, using the accuracy of whoever does each.
  - piece: '5'
    note: That counts only the print pages. The handwriting has errors too.
  reference_answer: 'Always: 5 + 60 = 65. Never: 20 + 20 = 40. By kind of page: 5 + 20 = 25.'
  difficulty: 3
- key: calibrated-reliance-transfer-1
  concept: calibrated-reliance
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: For four kinds of case you know how often a tool and you are each right, and nothing else. Whom should you go with to make the fewest errors?
  groups:
    Follow the tool:
    - Tool right 92%, you 85%
    - Tool right 65%, you 55%
    Keep your own view:
    - Tool right 70%, you 90%
    - Tool right 96%, you 99%
  replies:
  - piece: Tool right 92%, you 85%
    note: The tool errs less here.
  - piece: Tool right 65%, you 55%
    note: 65% is weak, but it still beats your 55%.
  - piece: Tool right 70%, you 90%
    note: You err far less here.
  - piece: Tool right 96%, you 99%
    note: 96% sounds high, but you are right more often.
  reference_answer: Compare the two for the case in hand. A high score is not enough if yours is higher.
  difficulty: 3
- key: automation-irony-distinguish-1
  concept: automation-irony
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it automation bias, or the irony of automation?
  groups:
    Automation bias:
    - A nurse gives the app's odd-looking dose
    - No alarm, so nobody checks the gauge
    Irony of automation:
    - A rusty pilot must suddenly fly by hand
    - A clerk now gets only the hardest claims
  replies:
  - piece: A nurse gives the app's odd-looking dose
    note: The machine's advice was followed against the person's doubt.
  - piece: No alarm, so nobody checks the gauge
    note: Silence from the machine was taken as good news.
  - piece: A rusty pilot must suddenly fly by hand
    note: The autopilot took the practice and left the emergency.
  - piece: A clerk now gets only the hardest claims
    note: The machine took the easy ones and left the rest.
  reference_answer: Bias is leaning on what the machine says or does not say. The irony is that people are left the hard part, with less practice.
  difficulty: 3
- key: automation-irony-transfer-1
  concept: automation-irony
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A self-driving tram moves at 15 metres per second and warns its driver when an obstacle is 90 m ahead. Once the driver acts, braking takes 45 m. What is the longest the driver may take to act, in seconds, and still stop in time?
  answer: 3
  tolerance: 0
  unit: s
  reference_answer: 90 m less 45 m of braking leaves 45 m, and 45 / 15 = 3 seconds.
  difficulty: 3
---

## Too much, too little {#calibrated-reliance}
<!-- locator: Idea 1 -->
<!-- concept: calibrated-reliance -->
<!-- level: beginner -->

Your map app says "turn left". There is a lake on the left. You turn anyway. That is **too much** trust.

Your friend has a weather app. It was wrong once, on their birthday. They never looked at it again, and now they guess, and get wet more often. That is **too little** trust.

Good trust is like a good coat: right for the weather. Ask how often this machine is right *in cases like this one*. Then ask what you can see that it cannot.

<!-- level: intermediate -->

**Automation bias** is leaning too much on a machine. It shows as following wrong advice, or as missing a problem because no alarm sounded.

In an experiment, 27 radiologists read breast X-rays with advice that they believed came from an AI. Even the very experienced got about 82% right when the advice was right, and about 46% when it was wrong.

**Algorithm aversion** is the opposite: people drop an algorithm after seeing it err, even when they have seen it do better than a person.

The goal is **calibrated** reliance: trust that matches how reliable the machine is in this kind of case.

<!-- level: advanced -->

Do people distrust algorithms in general? The evidence is mixed. The studies that named algorithm aversion (2015) found that people lose confidence in a machine faster than in a person who makes the same mistake. Other experiments (2019) found **algorithm appreciation**: laypeople followed advice *more* if they were told it came from an algorithm. The task, the person's expertise and whether they have just seen an error all seem to matter.

A small amount of control helps. In one set of studies, people were much more willing to use an imperfect forecast if they could adjust it a little.

"Explain your advice" is no sure cure. An explanation can make wrong advice more convincing.


## The easy part is gone {#automation-irony}
<!-- locator: Idea 2 -->
<!-- concept: automation-irony -->
<!-- level: beginner -->

A lift has a guard. For ten years, the lift works. The guard sits and watches. One day it stops between two floors, with smoke.

Now the guard must act fast, in a situation they have never seen, with skills they have not used for ten years.

That is the **irony of automation**. The machine takes the easy part, and people keep the hardest one. And it is very difficult to watch closely while nothing happens. Nobody can do that well for hours.

<!-- level: intermediate -->

The psychologist Lisanne Bainbridge described this in 1983. Automation leaves people two tasks: **monitoring**, and **taking over** when it fails. But:

- Watching a reliable system for a long time is something people do badly.
- Skills fade without practice.
- What is left is the unusual case, often under time pressure.

Cars show it. With **partial automation** (level 2), the car steers and brakes, but the driver must watch all the time. At 90 km/h a car covers 25 metres each second. If it takes 4 seconds to look up and understand, that is 100 metres.

<!-- level: advanced -->

After a fatal crash in Arizona in 2018, the US safety board named as probable cause that the operator of a test car was not watching the road and the system, being distracted by a phone. It also listed contributing factors: weak risk assessment and poor supervision of operators at the company, the pedestrian's crossing outside a crosswalk while impaired, and too little oversight by the state. An error at the wheel had causes far from the wheel.

It does not follow that automation is bad. Autopilots and braking assistants do useful work. The lesson is about design: check that the person is attentive, keep skills in use, give warnings early, or build a system that can stop safely alone. Calling a person "the backup" is not a plan.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hello World, its themes of power and of cars.
- Automation Bias in Mammography, by Dratsch and colleagues, Radiology (2023).
- [Investigation HWY18MH010](https://www.ntsb.gov/investigations/Pages/HWY18MH010.aspx), US National Transportation Safety Board, on a crash during a test of automated driving.
