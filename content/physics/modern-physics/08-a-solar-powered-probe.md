---
slug: a-solar-powered-probe
title: 'Checkpoint: a solar-powered probe'
objectives:
- Choose the right idea for a new problem
- Follow energy, light and time on a trip through space
- Say which tiny effect matters and which one doesn’t
concepts:
- heat-flow
- entropy
- light-packets
- energy-steps
- moving-clocks
- gps-and-gravity
- claim-and-evidence
exercises:
- key: no-air-to-cool-it
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a box lets 2 W through for each degree of difference.'
  - '20 degrees of difference: 40 W get out.'
  - 'With a better blanket, 1 W for each degree: it takes 40 degrees to get rid of the same 40 W.'
  parts:
  - kind: number
    ask: How warm does the radio get, in degrees?
    right: 50
    slips:
    - t: 60
      note: That’s the difference to the plate.
    - t: 70
      note: The plate is below zero.
    reply: −10 + 60.
  - kind: choice
    ask: Somebody wants to put in a fan. What do you say?
    right:
    - Out there, it has no air to move
    wrong:
    - t: Good, then it only gets half as hot
      note: A fan carries heat away with air.
    - t: Too heavy, otherwise it would help
      note: Even a light one wouldn’t help.
    reply: Touch and radiation are all that’s left.
  prompt: On the probe, a radio makes 30 W of heat. It sits on a metal plate that has to be 2 degrees cooler for
    each watt it takes away. The plate is kept at −10 degrees.
  reference_answer: In space, heat leaves the probe only as infrared. That’s why probes have big, flat radiators.
  difficulty: 2
- key: no-air-to-cool-it-2
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a box lets 2 W through for each degree of difference.'
  - '20 degrees of difference: 40 W get out.'
  - 'With a better blanket, 1 W for each degree: it takes 40 degrees to get rid of the same 40 W.'
  parts:
  - kind: number
    ask: In the Sun, how many watts did it give off?
    right: 400
    slips:
    - t: 0
      note: 'Steady means: out = in.'
    reply: 'Steady: as much out as in.'
  - kind: choice
    ask: What happens in the shadow?
    right:
    - It cools until less goes out
    wrong:
    - t: It cools down to the coldest point at once
      note: The cooler it is, the less it gives off.
    - t: Nothing, there’s no air to cool it
      note: It radiates, air or not.
    reply: It settles where out = in again, and “in” is only what its devices make.
  prompt: The probe flies into the shadow of a planet. In the Sun, it took in 400 W and was at a steady temperature.
  reference_answer: That’s why probes carry heaters. They’re not against cold air, but against giving off too much.
  difficulty: 2
  case_of: no-air-to-cool-it
- key: no-air-to-cool-it-3
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a box lets 2 W through for each degree of difference.'
  - '20 degrees of difference: 40 W get out.'
  - 'With a better blanket, 1 W for each degree: it takes 40 degrees to get rid of the same 40 W.'
  parts:
  - kind: choice
    ask: Which one needs more heating?
    right:
    - Probe A
    wrong:
    - t: Probe B, because it’s darker
      note: Dark means that it gives off little.
    - t: Both the same, they’re equally warm
      note: Inside, yes. But what goes out?
    reply: What glows is heat on its way out.
  - kind: choice
    ask: What does B most likely have?
    right:
    - Shiny layers around it
    wrong:
    - t: A bigger battery
      note: That wouldn’t make it dark.
    - t: A black coat of paint
      note: Black gives off infrared especially well.
    reply: Each layer sends most of the heat back in.
  prompt: Two probes are equally warm inside. Seen with an infrared camera, probe A glows brightly, probe B is dark.
  reference_answer: The gold foil on probes is a blanket, for a world without air.
  difficulty: 2
  case_of: no-air-to-cool-it
- key: one-way-only
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 4 molecules, each left or right. 16 ways, and one of them is “all left”.'
  - With 20 molecules it’s 1 in a million.
  - With a tank full, you’d never see it.
  parts:
  - kind: number
    ask: Each atom can be left or right. How many ways are there?
    right: 64
    slips:
    - t: 12
      note: Each atom doubles the number.
    - t: 36
      note: 2 × 2 × 2 × 2 × 2 × 2.
    reply: 2 multiplied 6 times.
  - kind: choice
    ask: With a real tank, the gas never goes back by itself. What’s the reason?
    right:
    - Far too few ways lead there
    wrong:
    - t: The door lets it through in one direction only
      note: It’s open both ways.
    - t: The atoms push each other to the right
      note: They push in all directions.
    reply: One way among more than anyone could write down.
  prompt: 'A tank on board is divided by a wall. Left: 6 atoms of gas, right: nothing. Somebody opens a door in
    the wall.'
  reference_answer: Nothing forbids it. It’s just never your turn.
  difficulty: 2
- key: one-way-only-2
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 4 molecules, each left or right. 16 ways, and one of them is “all left”.'
  - With 20 molecules it’s 1 in a million.
  - With a tank full, you’d never see it.
  parts:
  - kind: number
    ask: How much entropy do the 600 J bring along?
    right: 1
    slips:
    - t: 2
      note: They come at 600 degrees.
    reply: 600 ÷ 600.
  - kind: number
    ask: The radiator has to carry off at least as much entropy. How many J must it give off?
    right: 300
    slips:
    - t: 600
      note: At 300 degrees, each J carries more entropy.
    - t: 1
      note: That’s the entropy.
    reply: 1 × 300.
  - kind: choice
    ask: So how much electricity is possible at the very most?
    right:
    - 300 J
    wrong:
    - t: 600 J, if the engine is good enough
      note: Then the entropy would be gone.
    - t: 0 J, heat can’t become electricity
      note: A part of it can.
    reply: 600 − 300.
  prompt: The probe’s reactor gives 600 J of heat at 600 degrees, counted from the coldest point. Its radiator gets
    rid of heat at 300 degrees. An engine in between makes electricity.
  reference_answer: Half of it at best, however clever the engine. So each power plant has a cooler, in space as
    well.
  difficulty: 2
  case_of: one-way-only
- key: one-way-only-3
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 4 molecules, each left or right. 16 ways, and one of them is “all left”.'
  - With 20 molecules it’s 1 in a million.
  - With a tank full, you’d never see it.
  parts:
  - kind: choice
    ask: What do you say?
    right:
    - No, clean and dirty apart is far rarer
    wrong:
    - t: Yes, dirt always sinks to the bottom
      note: Salt and dissolved stuff don’t.
    - t: Yes, without gravity things sort themselves
      note: Without gravity, they mix even better.
    reply: Mixed has far more ways.
  - kind: choice
    ask: The cleaning device needs power and gets warm. Why isn’t that bad workmanship?
    right:
    - Sorting has to make entropy elsewhere
    wrong:
    - t: Water heats up when it gets clean
      note: It’s about the same temperature.
    - t: All devices on board run warm on purpose
      note: Nobody wants the extra heat.
    reply: The heat is the price.
  prompt: 'An astronaut’s water gets cleaned again and again. Somebody says: “Dirty water becomes clean by itself
    if you wait long enough.”'
  reference_answer: Sorting costs, on Earth and on the way to Mars.
  difficulty: 2
  case_of: one-way-only
- key: panels-in-the-sun
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: photons of 1 eV and of 2 eV hit silicon, which needs 1.1 eV.'
  - The first goes through. The second frees one electron, and 0.9 eV become heat.
  - 'Twice as much light: twice as many electrons, with the same voltage.'
  parts:
  - kind: choice
    ask: What’s different about a single photon out there?
    right:
    - Nothing, there are just fewer
    wrong:
    - t: It has only a 25th of its energy
      note: Then its color would be different.
    - t: It’s slower
      note: Light is always equally fast.
    reply: Thinner, not smaller.
  - kind: number
    ask: Here, a panel gives 50 A. How many out there, with photons of the same kind?
    right: 2
    slips:
    - t: 50
      note: Fewer photons, fewer electrons.
    - t: 10
      note: 25 times fewer, not 5.
    reply: 50 ÷ 25.
  prompt: Close to Jupiter, sunlight is 25 times as weak as here, but its colors are the same. The probe’s panels
    are made of silicon.
  reference_answer: Each photon still does its job. So you need 25 times as much panel.
  difficulty: 2
- key: panels-in-the-sun-2
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: photons of 1 eV and of 2 eV hit silicon, which needs 1.1 eV.'
  - The first goes through. The second frees one electron, and 0.9 eV become heat.
  - 'Twice as much light: twice as many electrons, with the same voltage.'
  parts:
  - kind: choice
    ask: Where does it free an electron?
    right:
    - In the lower layer
    wrong:
    - t: In the upper layer
      note: 1.4 is less than 1.9, so it goes through.
    - t: In both
      note: One photon, one electron.
    reply: The upper layer is clear for it.
  - kind: number
    ask: How many eV become heat?
    right: 0.3
    slips:
    - t: 1.4
      note: 1.1 of it is used.
    - t: 0.5
      note: That’s against the 1.9. It lands in the lower layer.
    reply: 1.4 − 1.1.
  prompt: A new panel has two layers. The upper one needs 1.9 eV, and takes what fits. The lower one needs 1.1 eV.
    A photon of 1.4 eV arrives.
  reference_answer: Big photons pay upstairs, small ones downstairs. So less is lost as heat.
  difficulty: 2
  case_of: panels-in-the-sun
- key: panels-in-the-sun-3
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: photons of 1 eV and of 2 eV hit silicon, which needs 1.1 eV.'
  - The first goes through. The second frees one electron, and 0.9 eV become heat.
  - 'Twice as much light: twice as many electrons, with the same voltage.'
  parts:
  - kind: choice
    ask: The star gets twice as bright, with the same kind of light. What does the detector see?
    right:
    - 6 hits of 6000 eV
    wrong:
    - t: 3 hits of 12,000 eV
      note: Brighter means more of them, not bigger ones.
    - t: 6 hits of 3000 eV
      note: Same kind of light, same photons.
    reply: Number is brightness, size is color.
  - kind: choice
    ask: And if the star gets hotter?
    right:
    - Hits with more eV
    wrong:
    - t: Hits with fewer eV
      note: Hotter shifts the light to higher frequencies.
    - t: The same hits, only later
      note: Light always takes the same time.
    reply: Hotter means higher frequency, so bigger photons.
  prompt: A detector on board counts single X-ray photons from a star. Each one frees many electrons, because it
    has thousands of eV. In one second it sees 3 hits of 6000 eV each.
  reference_answer: From number and size, you read how bright and how hot the star is.
  difficulty: 2
  case_of: panels-in-the-sun
- key: what-is-the-air-made-of
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a gas with steps at 0 and 2.2 eV swallows photons of 2.2 eV.'
  - So in the rainbow behind it, there’s a dark line at 2.2.
  - No line there, no such gas.
  parts:
  - kind: choice
    ask: What’s in the air of the moon?
    right:
    - Sodium
    wrong:
    - t: Lithium
      note: Then 1.85 would be missing.
    - t: You can only tell after landing
      note: The light has already told you.
    reply: 2.1 is missing, and it fits.
  - kind: choice
    ask: A moment later the Sun is behind the moon, and the air glows by itself. What color?
    right:
    - Just the 2.1 eV
    wrong:
    - t: All colors but the 2.1 eV
      note: That’s with the Sun behind it.
    - t: None, air doesn’t glow
      note: What has climbed falls back down.
    reply: Down the same step.
  prompt: 'The probe looks at the Sun through the thin air of a moon. In the rainbow, 2.1 eV is missing. Sodium’s
    steps: 0 and 2.1. Lithium’s: 0 and 1.85.'
  reference_answer: 'Dark line with the Sun behind it, bright line without it: the same atoms, up and down.'
  difficulty: 2
- key: what-is-the-air-made-of-2
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a gas with steps at 0 and 2.2 eV swallows photons of 2.2 eV.'
  - So in the rainbow behind it, there’s a dark line at 2.2.
  - No line there, no such gas.
  parts:
  - kind: number
    ask: The lowest step is at 0, another one at 4.0. Where could one in between be, in eV? Take the lower one of
      the two possibilities.
    right: 1.5
    slips:
    - t: 2.5
      note: That works as well, but there’s a lower one.
    - t: 2
      note: From 4 to 2 is 2. You don’t see any of those.
    reply: 4 to 1.5 is 2.5, and 1.5 to 0 is 1.5.
  - kind: choice
    ask: How does 4.0 fit in?
    right:
    - It’s the fall without a stop
    wrong:
    - t: It comes from a second gas
      note: 1.5 + 2.5 = 4.0 is no coincidence.
    - t: Two photons have stuck together
      note: Photons don’t stick together.
    reply: Straight from 4.0 to 0.
  prompt: A detector on board sees photons of 1.5 eV and of 2.5 eV from an unknown gas, and now and then one of
    4.0 eV.
  reference_answer: From three photons, you’ve drawn the steps of an atom that nobody has touched.
  difficulty: 2
  case_of: what-is-the-air-made-of
- key: what-is-the-air-made-of-3
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a gas with steps at 0 and 2.2 eV swallows photons of 2.2 eV.'
  - So in the rainbow behind it, there’s a dark line at 2.2.
  - No line there, no such gas.
  parts:
  - kind: choice
    ask: What do you say?
    right:
    - Atoms don’t age, each has the same step
    wrong:
    - t: Yes, after some years they get tired
      note: An atom has nothing that could wear out.
    - t: Yes, if the battery gets weaker
      note: The step doesn’t depend on a battery.
    reply: The same in each, now and in a billion years.
  - kind: choice
    ask: What can wear out, then?
    right:
    - The device that asks the atoms
    wrong:
    - t: The size of the step
      note: It belongs to the atom.
    - t: The speed of light
      note: Never.
    reply: The lamp gets dim, the circuits get old.
  prompt: 'The probe’s clock uses rubidium atoms. Somebody asks: “What if the clock ages? Do the atoms tick more
    slowly then?”'
  reference_answer: A pendulum is made by someone. A rubidium atom is the same everywhere.
  difficulty: 2
  case_of: what-is-the-air-made-of
- key: fast-and-far-away
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on board, a flash goes 5 m up. Seen from outside, it goes 13 m at a slant.'
  - '13 ÷ 5 = 2.6: each tick takes 2.6 times as long.'
  - For the crew, all is normal.
  parts:
  - kind: number
    ask: How many years does its battery have to last?
    right: 6
    slips:
    - t: 10
      note: The battery lives on the probe’s time.
    - t: 16.7
      note: On board, less time passes.
    reply: 10 × 0.6.
  - kind: choice
    ask: It sends a radio signal forward, to the star. How fast is that, for us?
    right:
    - 300,000 km/s
    wrong:
    - t: 540,000 km/s
      note: Light doesn’t get the probe’s speed on top.
    - t: 60,000 km/s
      note: That’s only how fast it runs ahead of the probe, for us.
    reply: Radio is light.
  prompt: Someday, a probe flies at 80% of the speed of light to a star. For each year here, only 0.6 years pass
    on board. For us, it’s on its way for 10 years.
  reference_answer: 'Batteries, clocks, crews: whatever is on board gets older by 6 years.'
  difficulty: 2
- key: fast-and-far-away-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on board, a flash goes 5 m up. Seen from outside, it goes 13 m at a slant.'
  - '13 ÷ 5 = 2.6: each tick takes 2.6 times as long.'
  - For the crew, all is normal.
  parts:
  - kind: number
    ask: How many times as slowly did its clock run?
    right: 5
    slips:
    - t: 8
      note: 'Divide: 10 by 2.'
    - t: 0.2
      note: It lived for longer, so more than 1.
    reply: 10 ÷ 2.
  - kind: choice
    ask: What did the particle itself notice of it?
    right:
    - Nothing at all
    wrong:
    - t: It lived a longer, slower life
      note: For itself, all was normal.
    - t: It lived through 50 millionths
      note: 10 for us, 2 for it.
    reply: Its own clock always runs normally for it.
  prompt: An instrument on a probe counts a particle that lives 2 millionths of a second at rest. This one lived
    for 10 millionths.
  reference_answer: Fast things live longer, for us. For themselves, they don’t.
  difficulty: 2
  case_of: fast-and-far-away
- key: fast-and-far-away-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on board, a flash goes 5 m up. Seen from outside, it goes 13 m at a slant.'
  - '13 ÷ 5 = 2.6: each tick takes 2.6 times as long.'
  - For the crew, all is normal.
  parts:
  - kind: choice
    ask: Does the lost time matter for the command?
    right:
    - No, it’s far too little
    wrong:
    - t: Yes, 17 km/s is extremely fast
      note: 140 millionths against a whole second.
    - t: Yes, relativity always matters
      note: Compared with what you need?
    reply: Even after a whole year, it’s only about 0.05 s.
  - kind: choice
    ask: When would it matter?
    right:
    - When measuring its distance
    wrong:
    - t: When switching on a heater
      note: A second more or less is fine.
    - t: When counting the days of the trip
      note: A day is a day.
    reply: 140 millionths of a second are 42 km.
  prompt: Today’s probes fly at 17 km/s. That makes their clocks lose about 140 millionths of a second a day. A
    command to switch on a heater may come up to 1 s too late.
  reference_answer: Same error, two questions, two answers.
  difficulty: 2
  case_of: fast-and-far-away
- key: a-clock-far-from-earth
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: up there, a clock gains 6 and loses 2. In all: 4 millionths a day.'
  - 'Times 0.3 km: 1.2 km a day.'
  - Correct it by 4 before launch, and it’s in step.
  parts:
  - kind: number
    ask: By how many millionths does it run ahead each day?
    right: 56
    slips:
    - t: 57
      note: They pull in opposite directions.
    - t: 0.5
      note: That’s only the part from moving.
    reply: 56.5 − 0.5.
  - kind: number
    ask: The team does nothing about it. By how many km is a distance off after 5 days? Light gets 0.3 km far in
      a millionth of a second.
    right: 84
    slips:
    - t: 16.8
      note: That’s after one day.
    - t: 280
      note: That’s in millionths of a second.
    reply: 56 × 5 × 0.3.
  prompt: 'Before the trip, the probe is tested on the Moon. Its clock gets ahead of ours: +56.5 millionths of a
    second per day, since the Moon pulls less. The Moon’s own motion counts for −0.5.'
  reference_answer: '84 km: and the plan was to land in a crater 45 km wide.'
  difficulty: 2
- key: a-clock-far-from-earth-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: up there, a clock gains 6 and loses 2. In all: 4 millionths a day.'
  - 'Times 0.3 km: 1.2 km a day.'
  - Correct it by 4 before launch, and it’s in step.
  parts:
  - kind: choice
    ask: Whose clock is ahead after a year?
    right:
    - The one on the rim
    wrong:
    - t: The one in the canyon
      note: Down there, gravity holds time back more.
    - t: Neither, they’re standing still
      note: It’s not about speed here.
    reply: Higher up, time runs faster.
  - kind: choice
    ask: Does anybody have to reckon with it, for a weather report?
    right:
    - No, it’s about 9 millionths of a second a year
    wrong:
    - t: Yes, otherwise the time of day is wrong
      note: Nobody notices 9 millionths of a second.
    - t: Yes, the weather comes earlier on the rim
      note: Not because of the clocks.
    reply: Real, but without any effect here.
  prompt: A lander stands at the bottom of a canyon on Mars, 7 km deep. Its twin stands on the rim. Neither of them
    moves.
  reference_answer: True and important are two different questions.
  difficulty: 2
  case_of: a-clock-far-from-earth
- key: a-clock-far-from-earth-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: up there, a clock gains 6 and loses 2. In all: 4 millionths a day.'
  - 'Times 0.3 km: 1.2 km a day.'
  - Correct it by 4 before launch, and it’s in step.
  parts:
  - kind: choice
    ask: What does the error do to the direction?
    right:
    - Nothing, it cancels
    wrong:
    - t: The direction is off by 27 km
      note: A direction isn’t measured in km, and the error drops out.
    - t: It comes out mirrored
      note: Who’s first stays first.
    reply: In the difference, it cancels.
  - kind: choice
    ask: What if each had its own clock?
    right:
    - Then the two errors would count
    wrong:
    - t: Then it would get better, two are safer than one
      note: The two clocks would be off by different amounts.
    - t: Then nothing would change
      note: Different errors don’t cancel.
    reply: Only a shared error drops out.
  prompt: Two of the probe’s receivers listen to the same signal. Both use the same clock, and it’s 90 millionths
    of a second off. They measure from which direction the signal comes, by which one hears it first.
  reference_answer: Sharing one clock turns a big error into none.
  difficulty: 2
  case_of: a-clock-far-from-earth
- key: the-probe-is-late
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - day 10        1 km off
  - day 20        4 km off
  - direction     always away from the Sun
  - clock         checked, fine
  solved:
  - 'A smaller case: the probe is 3 km off, then 6, then 9. Evenly more: a drift.'
  - Then look for what adds the same each day, like a clock or a small push.
  - A wrong number at the start would always give the same 3 km.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Something keeps pushing it
    wrong:
    - t: The start position was wrong
      note: Then it would be off by the same each day.
    - t: It’s noise in the measurements
      note: Then it would go back and forth.
    - t: The clock on board is off
      note: It was checked against three others.
    reply: It grows, and ever faster.
  - kind: line
    ask: 'Your evidence: tap the line that shows that the push is real.'
    right: 3
    miss: Lines 1 and 2 show that it grows, and more each time. Which line shows where it pushes to?
    isLog: true
    reply: Sunlight pushes, always away from the Sun.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the panels turned edge-on, it’s the same
    wrong:
    - t: With the panels turned edge-on, it’s less
      note: That’s what you expect.
    - t: Closer to the Sun, it’s more
      note: That speaks for you.
    reply: Then the light isn’t what pushes.
  prompt: 'The team writes: “Each day, the probe is a bit further from its planned course. Somebody typed in a wrong
    start position!”'
  reference_answer: Light pushes only a tiny bit, but for months. Some probes even use it as a sail.
  difficulty: 3
- key: the-probe-is-late-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - toward the moon      line at 2.3 eV
  - toward empty sky     line at 2.3 eV
  - green lamp on board  on, 2.3 eV
  - temperature          -40 degrees, steady
  solved:
  - 'A smaller case: the probe is 3 km off, then 6, then 9. Evenly more: a drift.'
  - Then look for what adds the same each day, like a clock or a small push.
  - A wrong number at the start would always give the same 3 km.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A lamp on board makes it
    wrong:
    - t: It’s a new gas
      note: Then it would only be there when it looks at the moon.
    - t: The moon reflects the Sun
      note: The Sun has all colors, not one line.
    - t: The detector is too warm
      note: It was at the same temperature all day.
    reply: It’s there in every direction.
  - kind: line
    ask: 'Your evidence: tap the line that clears the moon.'
    right: 2
    miss: Line 1 is the discovery. Lines 3 and 4 tell you who it may be. Which line has the line, but no moon?
    isLog: true
    reply: Empty sky, and the line is still there.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the lamp off, it’s only there at the moon
    wrong:
    - t: With the lamp off, it’s gone
      note: That’s what you expect.
    - t: With the lid closed, it’s still there
      note: That speaks for you.
    reply: Then the lamp isn’t what made it.
  prompt: 'The team writes: “The detector sees a bright line at 2.3 eV from the moon’s air. We’ve found a new gas!”'
  reference_answer: Before you announce something new, look into the empty sky. It’s the cheapest test of all.
  difficulty: 3
  case_of: the-probe-is-late
- key: the-probe-is-late-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - current          50 A, after 100 days 30 A
  - Sun, from Earth  as bright as ever
  - after a gust     48 A
  - landing site     stands still, on Mars
  solved:
  - 'A smaller case: the probe is 3 km off, then 6, then 9. Evenly more: a drift.'
  - Then look for what adds the same each day, like a clock or a small push.
  - A wrong number at the start would always give the same 3 km.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Dust is settling on the panels
    wrong:
    - t: The Sun is getting weaker
      note: From Earth, it’s as bright as ever.
    - t: The probe flies away from the Sun
      note: It stands still, on Mars.
    - t: The photons are getting smaller
      note: Then the color would be different.
    reply: Fewer photons get through.
  - kind: line
    ask: 'Your evidence: tap the line that gives it away.'
    right: 3
    miss: Line 1 is the trouble. Line 2 clears the Sun. Which line shows what brought the current back?
    isLog: true
    reply: After a gust of wind, it’s nearly as before.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Right after a cleaning, it’s just as weak
    wrong:
    - t: Right after a cleaning, it’s as strong as at the start
      note: That’s what you expect.
    - t: After a storm with dust, it’s weaker still
      note: That speaks for you.
    reply: Then the cells themselves are worn out.
  prompt: 'The team writes: “The panels give less and less current. The Sun must be getting weaker!”'
  reference_answer: 'That’s how it went with real rovers: a whirlwind cleaned them by chance, and they ran for years
    longer.'
  difficulty: 3
  case_of: the-probe-is-late
- key: igloo
  concept: heat-flow
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two people in an igloo give off 200 W together. Its walls let 10 W through for each degree. Outside it’s
    −25 degrees. How warm does it get inside, in degrees?
  reference_answer: 200 ÷ 10 = 20 degrees warmer than outside.
  difficulty: 3
  answer: -5
  tolerance: 0
  unit: degrees
- key: thermos
  concept: heat-flow
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A thermos has two walls with nothing in between, and both shine like a mirror. What’s the mirror for?
  reference_answer: Nothing to touch, nothing to carry. Only radiating is left, and the mirror stops that.
  difficulty: 3
  options:
  - text: It sends radiated heat back
    correct: true
  - text: It keeps air from carrying heat
    note: There’s no air in there.
  - text: It makes the wall harder to pass by touch
    note: The gap already does that.
- key: lost-dice
  concept: entropy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You throw 3 dice at once. How many different ways can they land, if you can tell them apart?
  reference_answer: 6 × 6 × 6.
  difficulty: 3
  answer: 216
  tolerance: 0
- key: air-conditioner
  concept: entropy
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Somebody puts an air conditioner on the table, without a hose to the outside. It blows cold air in front.
    What happens to the closed room?
  reference_answer: Heat from the front comes out at the back, plus what the plug delivers.
  difficulty: 3
  options:
  - text: It gets warmer in all
    correct: true
  - text: It gets cooler, if you wait for long enough
    note: Behind, it gives off all that heat again, and more.
  - text: It stays just as it was
    note: The power from the plug comes on top.
- key: ultraviolet-lamp
  concept: light-packets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A glue hardens only with photons above 3.0 eV. Which wavelength may the lamp have at most, in nm? A photon’s
    energy in eV is 1240 ÷ nanometers. Round to whole numbers.
  reference_answer: 1240 ÷ 3.0 = 413.
  difficulty: 3
  answer: 413
  tolerance: 1
  unit: nm
- key: darkroom
  concept: light-packets
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: In a darkroom for old photo paper, a red lamp may be on. Why doesn’t it spoil the paper?
  reference_answer: The paper needs a push that only blue and up can give.
  difficulty: 3
  options:
  - text: Red photons are too small for it
    correct: true
  - text: Red light is always weaker than white light
    note: Even a strong red lamp is fine.
  - text: The paper reflects all red light and keeps the rest
    note: What gets in does no harm, either.
- key: street-lamp
  concept: energy-steps
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A street lamp glows yellow: its atoms fall from 2.1 eV to 0. How many eV are missing until an atom at
    2.1 is free, if it takes 5.1 from the bottom?'
  reference_answer: 5.1 − 2.1.
  difficulty: 3
  answer: 3
  tolerance: 0
  unit: eV
- key: fireworks
  concept: energy-steps
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Fireworks are green with barium and red with strontium. Why isn’t it enough to just burn them hotter for
    another color?
  reference_answer: Another color needs other atoms.
  difficulty: 3
  options:
  - text: Each atom keeps its own steps
    correct: true
  - text: Hotter fireworks would only be louder
    note: Color is the question here.
  - text: Hotter fireworks burn up too quickly to see the color
    note: You’d still see the same green.
- key: ship-clock
  concept: moving-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A ship’s clock takes 2 s for each second on board, seen from Earth. Its crew sleeps for 8 hours. How many
    hours is that for us?
  reference_answer: 8 × 2.
  difficulty: 3
  answer: 16
  tolerance: 0
  unit: h
- key: catch-the-light
  concept: moving-clocks
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A probe flies toward the Sun at high speed and measures how fast sunlight comes in. What does it find?
  reference_answer: Equally fast for everybody, whatever they do.
  difficulty: 3
  options:
  - text: The same 300,000 km/s as always
    correct: true
  - text: More, because it’s flying toward the light
    note: With a ball, yes.
  - text: Less, because the light is pressed together
    note: Its waves get shorter, but not slower.
- key: clock-on-a-tower
  concept: gps-and-gravity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Somebody measures distances from a hut high in the Andes, and never resets the clock: 27 billionths of
    a second too much, every single day. When is the result off by 81 m? Light goes 0.3 m in a billionth of a second.'
  reference_answer: 27 × 0.3 = 8.1 m a day.
  difficulty: 3
  answer: 10
  tolerance: 0
  unit: days
- key: same-orbit
  concept: gps-and-gravity
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Two satellites fly in the same orbit, one behind the other. Neither one’s clock is corrected. What about
    the time between the two?
  reference_answer: The same two effects, equally big for both.
  difficulty: 3
  options:
  - text: They stay in step with each other
    correct: true
  - text: The front one runs ahead of the other
    note: Same height, same speed.
  - text: Both stay in step with the ground
    note: Against the ground, they run ahead.
- key: growing-error
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You claim that an error is a drift. It was 6 m on day 2 and 15 m on day 5. How many meters do you expect
    on day 9?
  reference_answer: 3 m a day.
  difficulty: 3
  answer: 27
  tolerance: 0
  unit: m
- key: hot-battery
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: “The battery gets hot because the Sun shines on it.” Which test settles it best?
  reference_answer: Take away only what you suspect.
  difficulty: 3
  options:
  - text: Shade only the battery
    correct: true
  - text: Switch off everything on board and wait
    note: Then it would also be cooler if the devices were to blame.
  - text: Measure again at noon, when it’s hottest
    note: Then the devices may be running harder as well.
---

## Far from any plug {#probe}
<!-- locator: Idea 1 -->
<!-- concept: heat-flow -->
<!-- short -->

A probe is on its way to Mars. Nobody can repair it. It lives off sunlight, gets rid of its heat without any air, and finds its way with clocks. All that you’ve learned in this unit is on board.

Seven new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back in another form.

<!-- task: panels-in-the-sun -->

<!-- task: no-air-to-cool-it -->

<!-- task: one-way-only -->

<!-- task: what-is-the-air-made-of -->

<!-- task: fast-and-far-away -->

<!-- task: a-clock-far-from-earth -->

<!-- task: the-probe-is-late -->

### Unit done
Heat, chance, packets, steps and time: these are the rules under all the others. You know what they say, and when you may ignore them.

Next puzzle: everything together. Somebody says “good morning” into a phone. Two seconds later, a friend hears it. What happened in between?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Heat** flows from hot to cold, faster with a bigger difference. Things get warmer until out = in.
- **Entropy** counts the ways. Spread out has far more ways than sorted, so it goes there by itself. Sorting costs entropy somewhere else.
- **Photons:** light arrives in packets. Color is their size, brightness their number. One electron takes one packet.
- **Energy steps:** an electron in an atom can only stand on steps. The differences are the colors, and each gas has its own.
- **Moving clocks** run slow, because light is equally fast for all. It’s time itself, not the clock.
- **Gravity** slows time as well. Higher up, clocks run ahead. In the GPS orbit: 45 − 7 = 38 millionths of a second a day.
- **How small an error still matters?** Ask what it’s multiplied with, whether it adds up, and what you need.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Photon Energies and the Electromagnetic Spectrum](https://openstax.org/books/college-physics-2e/pages/29-3-photon-energies-and-the-electromagnetic-spectrum) and [Heat Transfer Methods](https://openstax.org/books/college-physics-2e/pages/14-4-heat-transfer-methods) in College Physics 2e by OpenStax, a free textbook.
