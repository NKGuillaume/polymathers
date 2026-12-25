---
slug: the-living-brain
title: The living brain
objectives:
- Explain how a signal gets from one neuron to the next
- Explain what it means for a brain to change with experience
concepts:
- neurons
- brain-plasticity
exercises:
- key: neurons-recall-1
  concept: neurons
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a signal cross the gap between two neurons?
  options:
  - text: As a released chemical
    correct: true
  - text: As an electrical spark
    note: The signal is electrical along the cell. At most synapses it is chemical in between.
  - text: By the two cells touching
    note: At a chemical synapse there is a tiny gap. That is why neurotransmitters are needed.
  reference_answer: Neurotransmitters drift across the synapse and bind to receptors.
  difficulty: 1
- key: neurons-recall-2
  concept: neurons
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "all-or-nothing" mean for a neuron?
  options:
  - text: It fires at full size or not at all
    correct: true
  - text: All neurons fire together or none do
    note: The phrase describes one cell. Neurons fire at different times.
  - text: It can fire only once
    note: It can fire again and again, after a very short rest.
  reference_answer: Once the threshold is reached, the pulse is always the same size.
  difficulty: 1
- key: neurons-apply-1
  concept: neurons
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You touch something warm, and then something very hot. How do your neurons signal the difference?
  options:
  - text: They fire more often, and more of them fire
    correct: true
  - text: Each pulse becomes larger
    note: Pulses are all-or-nothing, so their size stays the same.
  - text: The pulses travel faster along each axon
    note: Speed depends on the axon's build, not on how strong the stimulus is.
  reference_answer: Intensity is coded by firing rate and by the number of active neurons.
  difficulty: 2
- key: neurons-apply-2
  concept: neurons
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A drug blocks the receptors for a transmitter that normally excites the next cell. What happens to that
    next cell?
  options:
  - text: It becomes less likely to fire
    correct: true
  - text: It fires more, since transmitter builds up in the gap
    note: However much is in the gap, blocked receptors cannot respond to it.
  - text: Nothing, as the first cell still fires
    note: The first cell does fire, but its message is not received.
  reference_answer: The excitatory message cannot get through, so the cell is less likely to reach its threshold.
  difficulty: 3
- key: brain-plasticity-recall-1
  concept: brain-plasticity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is brain plasticity?
  options:
  - text: The brain's ability to change with experience
    correct: true
  - text: The brain's ability to regrow any lost part
    note: Recovery can be impressive, but it has limits, and lost areas do not simply grow back.
  - text: The softness of brain tissue
    note: The word refers to being changeable, not to texture.
  reference_answer: Learning alters connections, and sometimes measurable structure, throughout life.
  difficulty: 1
- key: brain-plasticity-recall-2
  concept: brain-plasticity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which region is most important for forming new memories of events?
  options:
  - text: The hippocampus
    correct: true
  - text: The occipital lobe
    note: It mainly processes vision.
  - text: The brain stem
    note: It keeps basic functions going, such as breathing.
  reference_answer: Damage to the hippocampus on both sides leaves people unable to form new memories of events.
  difficulty: 1
- key: brain-plasticity-apply-1
  concept: brain-plasticity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After an injury, a patient sees normally and speaks well, but cannot plan a meal or resist grabbing food.
    Which area is most likely damaged?
  options:
  - text: Frontal lobe
    correct: true
  - text: Occipital lobe
    note: Damage there affects vision, which is normal here.
  - text: Temporal lobe
    note: Damage there would be more likely to affect hearing, recognition or memory.
  reference_answer: Planning and self-control depend heavily on the frontal lobes.
  difficulty: 2
- key: brain-plasticity-apply-2
  concept: brain-plasticity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A scan shows that area X becomes more active when people do sums. Which conclusion is justified?
  options:
  - text: Area X is active during sums
    correct: true
  - text: Area X is needed for doing sums
    note: A scan shows activity, not necessity. For that you would look at what happens when X is disrupted.
  - text: Area X does nothing but sums
    note: Most areas take part in many tasks. This study tested only one.
  reference_answer: Imaging gives correlational evidence. Showing that a region is needed takes lesions or stimulation.
  difficulty: 3
- key: brain-plasticity-connect-1
  concept: brain-plasticity
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Someone practises the piano daily for a year and improves. What is the best account of the change in their
    brain?
  options:
  - text: Connections among its neurons grew stronger
    correct: true
  - text: Unused parts of the brain were switched on
    note: There is no idle 90 per cent. Practice alters networks that are already working.
  - text: The neurons learned to fire larger pulses
    note: Pulses are all-or-nothing. What changes is how neurons are connected.
  reference_answer: Repeated firing together strengthens synapses, so the network does the job faster and more reliably.
  difficulty: 3
- key: neurons-do-1
  concept: neurons
  kind: check
  dimension: application
  format: order
  prompt: Put the message in order, from one cell to the next.
  items:
  - Neighbouring cells excite the neuron
  - An electrical pulse runs along it
  - Chemicals are released into the gap
  - They excite or calm the next cell
  reference_answer: Electrical along the cell, chemical between cells.
  difficulty: 2
- key: neurons-do-2
  concept: neurons
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the description.
  text: Along a nerve cell, the signal is {{electrical}}. Between cells there is a tiny {{gap}}, called a synapse.
    The signal crosses it as a {{chemical}}.
  decoys:
  - mechanical
  - wire
  - sound
  reference_answer: The pulse cannot jump across, so the cell releases a chemical messenger.
  difficulty: 2
- key: neurons-solve-3
  concept: neurons
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line about nerve cells is wrong. Find it and fix it.
  lines:
  - A neuron adds up the signals from many neighbours.
  - If the total passes a threshold, it fires.
  - A stronger input makes a bigger pulse.
  - The pulse always travels at full size.
  wrong: 2
  fix: A stronger input makes it fire more often.
  decoys:
  - A stronger input makes the cell grow.
  - A stronger input stops the pulse.
  reference_answer: A pulse is all or nothing. Strength is carried by how often the cell fires.
  difficulty: 2
- key: brain-plasticity-do-1
  concept: brain-plasticity
  kind: check
  dimension: application
  format: sort
  prompt: Which jobs are these parts of the brain best known for?
  groups:
    The back:
    - Seeing
    Near the middle:
    - Helping to store new memories
    The front:
    - Planning
    - Holding back an impulse
  reference_answer: Each has a speciality, but every real task uses many areas at once.
  difficulty: 2
- key: brain-plasticity-do-2
  concept: brain-plasticity
  kind: check
  dimension: application
  format: fix
  prompt: One line is a myth. Find it and fix it.
  lines:
  - Reading a word uses many parts of the brain.
  - Practice strengthens connections.
  - After childhood, the brain can no longer change.
  - Different areas have different jobs.
  wrong: 2
  fix: The brain keeps changing throughout life.
  decoys:
  - After childhood, the brain changes only during sleep.
  - We use only 10% of the brain.
  reference_answer: Plasticity is greater in childhood, but it never stops. The "10%" claim is a myth too.
  difficulty: 2
- key: brain-plasticity-solve-3
  concept: brain-plasticity
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Someone learns to juggle. Put the story in order.
  items:
  - The movements are clumsy and need full attention
  - They practise a little every day
  - The connections used in juggling grow stronger
  - It becomes smooth and needs little thought
  reference_answer: The path through the grass gets clearer the more it is walked.
  difficulty: 2
- key: neurons-distinguish-1
  concept: neurons
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Glutamate and GABA are both being released onto a cell. Compared with normal signalling, what does each
    change do to the chance that the cell fires?
  groups:
    Firing gets more likely:
    - Extra glutamate reaches its receptors
    - A drug blocks the receptors for GABA
    Firing gets less likely:
    - Extra GABA reaches its receptors
    - A drug blocks the receptors for glutamate
  replies:
  - piece: Extra glutamate reaches its receptors
    note: Glutamate excites the next cell.
  - piece: A drug blocks the receptors for GABA
    note: The calming signal no longer gets through.
  - piece: Extra GABA reaches its receptors
    note: GABA calms the next cell.
  - piece: A drug blocks the receptors for glutamate
    note: The exciting signal no longer gets through.
  reference_answer: Glutamate excites and GABA inhibits. Blocking a receptor removes that transmitter's effect.
  difficulty: 3
- key: neurons-transfer-1
  concept: neurons
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A toy neuron fires if its total reaches 15. Each exciting signal adds 3, and each calming signal takes
    away 2. Nine exciting signals arrive. What is the largest number of calming signals that still lets it fire?
  answer: 6
  tolerance: 0
  unit: signals
  reference_answer: 9 × 3 = 27. With 6 calming signals the total is 27 − 12 = 15, which reaches the threshold. A
    seventh makes it 13.
  difficulty: 3
- key: brain-plasticity-distinguish-1
  concept: brain-plasticity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Which study gives the best evidence that practice changes the brain, and not merely that different brains
    choose to practise?
  options:
  - text: Scan novices before and after, plus a control
    correct: true
  - text: Scan experts and beginners once, and compare
    note: The experts may have differed before they ever began.
  - text: Scan experts twice on the same afternoon
    note: Nothing has had time to change through practice.
  reference_answer: Measuring the same people before and after, next to people who did not train, separates change
    from differences that were there before.
  difficulty: 3
- key: brain-plasticity-transfer-1
  concept: brain-plasticity
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: An advert for a training app. Find the claim that the evidence does not support, and fix it.
  lines:
  - Practising a task changes connections.
  - Adults' brains can still change.
  - Our app wakes the 90% you never use.
  - 'Test it: compare users with non-users.'
  wrong: 2
  fix: Our app gives practice in a set task.
  decoys:
  - Our app regrows any brain area you lost.
  - Our app wakes the half you never use.
  replies:
  - piece: Our app regrows any brain area you lost.
    note: Plasticity has limits. Lost areas do not simply grow back.
  - piece: Our app wakes the half you never use.
    note: There is no unused half. We use all of the brain.
  reference_answer: Practice changes connections in networks that already work. There is no idle part waiting to
    be woken.
  difficulty: 3
---

## Cells that talk {#neurons}
<!-- locator: Idea 1 -->
<!-- concept: neurons -->
<!-- level: beginner -->

Your brain has about 86 billion nerve cells. Each one is like a person in a crowd passing on a rumour.

A cell listens to its neighbours. If enough of them get excited, it fires: a quick electrical pulse runs along it. At the end is a tiny gap. The pulse cannot jump across, so the cell releases a chemical, which floats over and excites or calms the next cell.

Electrical along the cell, chemical between cells. Everything you think, feel and do is built out of this.

<!-- level: intermediate -->

The parts of a neuron match its job:

- **Dendrites** receive signals.
- The **cell body** adds them up.
- The **axon** carries the pulse, called an **action potential**.
- At the **synapse**, **neurotransmitters** cross the gap to receptors on the next cell.

An action potential is **all-or-nothing**. If the input reaches a threshold, the neuron fires at full size. If not, it does not fire. A stronger stimulus makes it fire more **often**, not more strongly.

Neurotransmitters can excite the next cell (glutamate) or inhibit it (GABA). Many drugs act here. Some antidepressants, for instance, slow the removal of serotonin from the gap.

<!-- level: advanced -->

At rest, a neuron is about 70 millivolts more negative inside than outside, kept so by pumps that move ions. At threshold, sodium channels open, sodium rushes in and the voltage swings positive. Potassium then flows out and restores it. A short refractory period follows, which keeps the pulse moving one way.

Many axons are wrapped in **myelin**, so that the signal leaps between gaps and travels at up to about 100 m/s. In multiple sclerosis this wrapping is damaged.

Beware of stories with one chemical per feeling. Dopamine is not simply "pleasure": much evidence links it to prediction and motivation, signalling when a reward is better or worse than expected. Likewise, the idea that depression is just a lack of serotonin is not well supported, although drugs that act on serotonin do help some people. A drug's effect does not by itself reveal a cause.


## Places, networks and change {#brain-plasticity}
<!-- locator: Idea 2 -->
<!-- concept: brain-plasticity -->
<!-- level: beginner -->

Different parts of the brain have different jobs, a bit like a football team. One area at the back handles seeing. One near the middle helps to store new memories. The front helps you plan and hold back.

But no player wins alone. Reading one word uses many areas at once.

And the brain is not fixed. Every time you practise, connections are strengthened, like a path through grass that gets clearer the more people walk it. This is called plasticity, and it continues all your life.

<!-- level: intermediate -->

Some useful landmarks:

- **Occipital lobe**: vision
- **Temporal lobe**: hearing, recognising things, and (with the **hippocampus** inside it) forming new memories
- **Parietal lobe**: touch and space
- **Frontal lobe**: planning, movement and self-control

**Plasticity** is change in structure or connections due to experience. London taxi drivers must memorise thousands of streets. One study scanned trainees before and after. Those who qualified showed growth in the back part of the hippocampus. Those who failed, and people who did not train, did not. Because the same people were measured twice, this is better evidence than simply finding that drivers' brains are different.

The brain is not infinitely changeable. Some abilities, such as a native accent, are far easier to acquire early.

<!-- level: advanced -->

Evidence about regions comes from several sources, each with limits. Patients with damage can show that an area is *necessary* for a task. The patient H.M., after surgery that removed most of his hippocampus on both sides, could no longer form new memories of events, yet still learned new motor skills. That suggests separate memory systems. Brain scans such as fMRI show where blood flow *changes* during a task, which is correlation, not proof that the area is needed.

Beware of **reverse inference**: "the amygdala was active, so they were afraid" fails, because the amygdala is active in many states.

Two myths to drop: we use all of our brain, not 10 per cent of it, and people are not "left-brained" or "right-brained", although some functions, notably language, do lean to one side. At the level of cells, plasticity includes long-term potentiation: synapses that are active together grow stronger.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Acquiring "the Knowledge" of London's Layout Drives Structural Brain Changes](https://pmc.ncbi.nlm.nih.gov/articles/PMC3268356/), Woollett and Maguire, Current Biology (2011).
- [Neurons](https://nobaproject.com/modules/neurons), Noba Project: a free illustrated module.
