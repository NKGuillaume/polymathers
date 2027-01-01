---
slug: deeper-means-more-pressure
title: Pressure
objectives:
- Work out how hard something presses on each square meter
- Work out the pressure at any depth, with and without the air
- Say why the width of a lake doesn’t matter
concepts:
- pressure
- pressure-and-depth
exercises:
- key: turn-it-over
  concept: pressure
  kind: check
  dimension: application
  format: steps
  solved:
  - 'First the weight: mass × g.'
  - Pressure = force ÷ area.
  - The weight stays when you turn it over. The area doesn’t.
  parts:
  - kind: number
    ask: How big is the pressure on the floor, in Pa?
    right: 2000
    reply: 600 N ÷ 0.3 m² = 2000.
    slips:
    - t: 200
      note: 'Take the weight in newtons: 10 for each kilogram.'
    - t: 600
      note: That’s the force. Share it out over the area.
    - t: 180
      note: More area means less pressure, so divide.
  - kind: number
    ask: You lay it on a bigger side of 0.5 m². What is the pressure now, in Pa?
    right: 1200
    reply: 600 N ÷ 0.5 m² = 1200.
    slips:
    - t: 2000
      note: The weight is the same, but the area isn’t.
    - t: 300
      note: Divide the weight by the new area.
  prompt: A chest stands in a hall. It has a mass of 60 kg and stands on 0.3 m² of floor. Take g = 10 m/s².
  reference_answer: 'Weight: 60 × 10 = 600 N. 600 ÷ 0.3 = 2000 Pa. On 0.5 m² it’s 600 ÷ 0.5 = 1200 Pa.'
  difficulty: 2
- key: turn-it-over-2
  concept: pressure
  kind: check
  dimension: application
  format: steps
  solved:
  - 'First the weight: mass × g.'
  - Pressure = force ÷ area.
  - The weight stays when you turn it over. The area doesn’t.
  parts:
  - kind: number
    ask: How big is the pressure on the floor, in Pa?
    right: 2000
    reply: 800 N ÷ 0.4 m² = 2000.
    slips:
    - t: 200
      note: 'Take the weight in newtons: 10 for each kilogram.'
    - t: 800
      note: That’s the force. Share it out over the area.
    - t: 320
      note: More area means less pressure, so divide.
  - kind: number
    ask: You put it on four small feet, together 0.1 m². What is the pressure now, in Pa?
    right: 8000
    reply: 800 N ÷ 0.1 m² = 8000.
    slips:
    - t: 2000
      note: The weight is the same, but the area isn’t.
    - t: 80
      note: Divide the weight by the new area.
  prompt: A machine stands in a workshop. It has a mass of 80 kg and stands on 0.4 m² of floor. Take g = 10 m/s².
  reference_answer: 'Weight: 80 × 10 = 800 N. 800 ÷ 0.4 = 2000 Pa. On 0.1 m² it’s 800 ÷ 0.1 = 8000 Pa.'
  difficulty: 2
  case_of: turn-it-over
- key: turn-it-over-3
  concept: pressure
  kind: check
  dimension: application
  format: steps
  solved:
  - 'First the weight: mass × g.'
  - Pressure = force ÷ area.
  - The weight stays when you turn it over. The area doesn’t.
  parts:
  - kind: number
    ask: How big is the pressure on the floor, in Pa?
    right: 2000
    reply: 300 N ÷ 0.15 m² = 2000.
    slips:
    - t: 200
      note: 'Take the weight in newtons: 10 for each kilogram.'
    - t: 300
      note: That’s the force. Share it out over the area.
    - t: 45
      note: More area means less pressure, so divide.
  - kind: number
    ask: You lay it on a bigger side of 0.6 m². What is the pressure now, in Pa?
    right: 500
    reply: 300 N ÷ 0.6 m² = 500.
    slips:
    - t: 2000
      note: The weight is the same, but the area isn’t.
    - t: 180
      note: Divide the weight by the new area.
  prompt: A stone block stands in a garden. It has a mass of 30 kg and stands on 0.15 m² of floor. Take g = 10 m/s².
  reference_answer: 'Weight: 30 × 10 = 300 N. 300 ÷ 0.15 = 2000 Pa. On 0.6 m² it’s 300 ÷ 0.6 = 500 Pa.'
  difficulty: 2
  case_of: turn-it-over
- key: more-or-less-pressure
  concept: pressure
  kind: check
  dimension: application
  format: sort
  groups:
    Smaller:
    - Wide tires on a tractor
    - Lying flat on thin ice
    Bigger:
    - Sharpening a knife
    - Standing on the tips of your toes
  replies:
  - piece: Sharpening a knife
    note: The same hand pushes on a much thinner edge.
  - piece: Lying flat on thin ice
    note: The same weight on far more ice.
  prompt: Which of these make the pressure smaller, and which make it bigger?
  reference_answer: The force stays the same each time. More area makes the pressure smaller, less area makes it
    bigger.
  difficulty: 2
- key: more-or-less-pressure-2
  concept: pressure
  kind: check
  dimension: application
  format: sort
  groups:
    A force:
    - The weight of a cow
    - 600 N
    A pressure:
    - 600 N on each square meter
    - 600 Pa
  replies:
  - piece: 600 N on each square meter
    note: “On each square meter” is what makes it a pressure.
  - piece: The weight of a cow
    note: That’s one pull, however big the feet are.
  prompt: Force or pressure?
  reference_answer: Force in newtons, pressure in newtons per square meter. 1 Pa is 1 N on 1 m².
  difficulty: 2
  case_of: more-or-less-pressure
- key: more-or-less-pressure-3
  concept: pressure
  kind: check
  dimension: application
  format: sort
  groups:
    It doubles:
    - Put an equal box on top
    - Stand it on a side half as big
    It’s cut in half:
    - Stand it on a side twice as big
    - Take out half of the weight
  replies:
  - piece: Stand it on a side half as big
    note: 'The same weight on half the area: twice as much on each part.'
  - piece: Put an equal box on top
    note: Twice the weight on the same area.
  prompt: A box stands on a table. What happens to the pressure under it?
  reference_answer: Pressure = force ÷ area. Twice the force doubles it, twice the area halves it.
  difficulty: 2
  case_of: more-or-less-pressure
- key: down-in-the-lake
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each meter of water adds 1000 × 10 = 10,000 Pa.
  - Multiply that by the depth.
  - Then add the air, which presses on the surface.
  parts:
  - kind: number
    ask: How much pressure comes from the water, in Pa?
    right: 40000
    reply: 4 × 10,000 = 40,000.
    slips:
    - t: 4000
      note: That’s how many kilograms stand on each square meter. Each one weighs 10 N.
    - t: 10000
      note: That’s for 1 m of water.
    - t: 140000
      note: That’s with the air. Take the water alone first.
  - kind: number
    ask: And how much is it with the air on top, in Pa?
    right: 140000
    reply: 40,000 + 100,000 = 140,000.
    slips:
    - t: 60000
      note: The air presses on the water, so it comes on top.
    - t: 40000
      note: The air presses on the lake as well.
    - t: 100000
      note: That’s what you’d have right at the surface.
  prompt: A diver is 4 m below the surface of a lake. One cubic meter of water has 1000 kg. Take g = 10 m/s², and
    100,000 Pa for the air at the surface.
  reference_answer: 'From the water: 4 × 1000 × 10 = 40,000 Pa. With the air on top: 140,000 Pa.'
  difficulty: 2
- key: down-in-the-lake-2
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each meter of water adds 1000 × 10 = 10,000 Pa.
  - Multiply that by the depth.
  - Then add the air, which presses on the surface.
  parts:
  - kind: number
    ask: How much pressure comes from the water, in Pa?
    right: 70000
    reply: 7 × 10,000 = 70,000.
    slips:
    - t: 7000
      note: That’s how many kilograms stand on each square meter. Each one weighs 10 N.
    - t: 10000
      note: That’s for 1 m of water.
    - t: 170000
      note: That’s with the air. Take the water alone first.
  - kind: number
    ask: And how much is it with the air on top, in Pa?
    right: 170000
    reply: 70,000 + 100,000 = 170,000.
    slips:
    - t: 30000
      note: The air presses on the water, so it comes on top.
    - t: 70000
      note: The air presses on the lake as well.
    - t: 100000
      note: That’s what you’d have right at the surface.
  prompt: An underwater camera is 7 m below the surface of a lake. One cubic meter of water has 1000 kg. Take g
    = 10 m/s², and 100,000 Pa for the air at the surface.
  reference_answer: 'From the water: 7 × 1000 × 10 = 70,000 Pa. With the air on top: 170,000 Pa.'
  difficulty: 2
  case_of: down-in-the-lake
- key: down-in-the-lake-3
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each meter of water adds 1000 × 10 = 10,000 Pa.
  - Multiply that by the depth.
  - Then add the air, which presses on the surface.
  parts:
  - kind: number
    ask: How much pressure comes from the water, in Pa?
    right: 300000
    reply: 30 × 10,000 = 300,000.
    slips:
    - t: 30000
      note: That’s how many kilograms stand on each square meter. Each one weighs 10 N.
    - t: 10000
      note: That’s for 1 m of water.
    - t: 400000
      note: That’s with the air. Take the water alone first.
  - kind: number
    ask: And how much is it with the air on top, in Pa?
    right: 400000
    reply: 300,000 + 100,000 = 400,000.
    slips:
    - t: -200000
      note: The air presses on the water, so it comes on top.
    - t: 300000
      note: The air presses on the lake as well.
    - t: 100000
      note: That’s what you’d have right at the surface.
  prompt: A small submarine is 30 m below the surface of a lake. One cubic meter of water has 1000 kg. Take g =
    10 m/s², and 100,000 Pa for the air at the surface.
  reference_answer: 'From the water: 30 × 1000 × 10 = 300,000 Pa. With the air on top: 400,000 Pa.'
  difficulty: 2
  case_of: down-in-the-lake
- key: not-only-water
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved:
  - Density × g is the pressure for each meter.
  - Multiply by the depth.
  - In water, each meter gives 10,000 Pa.
  parts:
  - kind: number
    ask: How big is the pressure 5 m below its surface, in Pa?
    right: 40000
    reply: 800 × 10 × 5 = 40,000.
    slips:
    - t: 50000
      note: That would be water. This liquid has another density.
    - t: 4000
      note: Each kilogram weighs 10 N.
    - t: 8000
      note: That’s for 1 m.
  - kind: number
    ask: How deep would you have to go in water for the same pressure, in m?
    right: 4
    reply: 40,000 ÷ 10,000 = 4.
    slips:
    - t: 5
      note: Water has another density, so the same depth gives another pressure.
    - t: 6.25
      note: Which one is denser? The denser one needs less depth.
  prompt: A tank holds oil, 800 kg in each cubic meter. Take g = 10 m/s², and leave out the air.
  reference_answer: 800 × 10 × 5 = 40,000 Pa. In water, each meter gives 10,000 Pa, so 4 m are enough for that.
  difficulty: 2
- key: not-only-water-2
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved:
  - Density × g is the pressure for each meter.
  - Multiply by the depth.
  - In water, each meter gives 10,000 Pa.
  parts:
  - kind: number
    ask: How big is the pressure 2 m below its surface, in Pa?
    right: 28000
    reply: 1400 × 10 × 2 = 28,000.
    slips:
    - t: 20000
      note: That would be water. This liquid has another density.
    - t: 2800
      note: Each kilogram weighs 10 N.
    - t: 14000
      note: That’s for 1 m.
  - kind: number
    ask: How deep would you have to go in water for the same pressure, in m?
    right: 2.8
    reply: 28,000 ÷ 10,000 = 2.8.
    slips:
    - t: 2
      note: Water has another density, so the same depth gives another pressure.
    - t: 1.4286
      note: Which one is denser? The denser one needs less depth.
  prompt: A tank holds honey, 1400 kg in each cubic meter. Take g = 10 m/s², and leave out the air.
  reference_answer: 1400 × 10 × 2 = 28,000 Pa. In water, each meter gives 10,000 Pa, so it takes 2.8 m.
  difficulty: 2
  case_of: not-only-water
- key: not-only-water-3
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved:
  - Density × g is the pressure for each meter.
  - Multiply by the depth.
  - In water, each meter gives 10,000 Pa.
  parts:
  - kind: number
    ask: How big is the pressure 5 m below its surface, in Pa?
    right: 60000
    reply: 1200 × 10 × 5 = 60,000.
    slips:
    - t: 50000
      note: That would be water. This liquid has another density.
    - t: 6000
      note: Each kilogram weighs 10 N.
    - t: 12000
      note: That’s for 1 m.
  - kind: number
    ask: How deep would you have to go in water for the same pressure, in m?
    right: 6
    reply: 60,000 ÷ 10,000 = 6.
    slips:
    - t: 5
      note: Water has another density, so the same depth gives another pressure.
    - t: 4.1667
      note: Which one is denser? The denser one needs less depth.
  prompt: A tank holds very salty water, 1200 kg in each cubic meter. Take g = 10 m/s², and leave out the air.
  reference_answer: 1200 × 10 × 5 = 60,000 Pa. In water, each meter gives 10,000 Pa, so it takes 6 m.
  difficulty: 2
  case_of: not-only-water
- key: deep-and-always
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved: &id001
  - Say in your own words what is claimed.
  - Look for a case where it goes wrong.
  - One such case is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Only depth, density and g count.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers show that it’s wrong?
    right:
    - '3 m down: 30,000 Pa from the water in both'
    wrong:
    - t: 3 m down in one, 6 m down in the other
      note: Then the depths differ. The claim is about the same depth.
    - t: The lake holds a million times more water
      note: True, but the far water presses on the far ground, not on you.
    reply: 1000 × 10 × 3, and no width in it anywhere.
  prompt: '**Claim:** at the same depth, a wide lake presses harder than a narrow well.'
  reference_answer: What counts is how much water stands above each square meter. That’s the same in both.
  difficulty: 2
- key: deep-and-always-2
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Up, down and sideways.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - Water presses equally in all directions
    wrong:
    - t: Water presses only downward
      note: Then a mask that looks sideways would feel nothing. It does.
    - t: The face is too small to feel a difference
      note: Size isn’t the reason. A big window feels the same pressure.
    reply: If one side pressed harder, the water would start to flow.
  prompt: '**Claim:** in still water, a diver feels the same pressure at the same depth, whichever way the face
    is turned.'
  reference_answer: At one depth in still water there’s one pressure, and it acts from every side.
  difficulty: 2
  case_of: deep-and-always
- key: deep-and-always-3
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The part from the water doubles. The part from the air doesn’t.
    inOrder: *id002
  - kind: choice
    ask: Which numbers break it?
    right:
    - 200,000 Pa at 10 m, 300,000 Pa at 20 m
    wrong:
    - t: 100,000 Pa and 200,000 Pa, from the water alone
      note: For the water alone it’s true. The claim is about the whole pressure.
    - t: 200,000 Pa at 10 m, in a lake and in a pool
      note: That’s the same depth twice.
    reply: The air adds 100,000 Pa at any depth.
  prompt: '**Claim:** twice as deep means twice the whole pressure.'
  reference_answer: 100,000 + 100,000 at 10 m, and 100,000 + 200,000 at 20 m.
  difficulty: 2
  case_of: deep-and-always
- key: pressure-trouble
  concept: pressure
  kind: check
  dimension: application
  format: steps
  code:
  - 'weight = 2000   # N'
  - 'area = 0.5      # m²'
  - pressure = weight * area
  - 'print(pressure)   # 1000.0'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What happens in each line if area grows?
    reply: Line 3 makes the pressure grow with the area.
  - kind: fix
    ask: Fix it.
    text: pressure = weight {{/}} area
    tiles:
    - t: '-'
      note: Newtons and square meters can’t be subtracted.
    - t: +
      note: Newtons and square meters can’t be added.
    reply: 2000 N on 0.5 m² are 4000 N on each m².
    typed:
    - pressure = 2000 / 0.5
    slips:
    - t: pressure = area / weight
      note: 'Upside down: a heavier monster would press less.'
  - kind: choice
    ask: What would happen with feet twice as big?
    right:
    - Half the pressure, 2000 Pa
    wrong:
    - t: Twice the pressure, 8000 Pa
      note: That’s the bug again.
    - t: The same, because the weight stays
      note: The weight does stay. But it’s spread over more mud.
    reply: The same weight on twice the area.
  prompt: The bigger the feet of a monster, the deeper it sinks into the mud. It should be the other way around.
  reference_answer: '“On each square meter” means: divide by the area.'
  difficulty: 2
- key: pressure-trouble-2
  concept: pressure
  kind: check
  dimension: application
  format: steps
  code:
  - 'force = 400   # N'
  - 'leg = 0.01    # m², one leg'
  - pressure = force / leg
  - 'print(pressure)   # 40000.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How many legs does the table stand on? Which line knows only one?
    reply: Line 3 puts the whole table on one leg.
  - kind: fix
    ask: Fix it.
    text: pressure = force / {{(4 * leg)}}
    tiles:
    - t: (leg / 4)
      note: That makes the area smaller still.
    - t: (4 + leg)
      note: 4 is a number of legs. You can’t add it to square meters.
    reply: '0.04 m² in all: 400 ÷ 0.04 = 10,000 Pa.'
    typed:
    - pressure = 400 / 0.04
    - pressure = force / leg / 4
    - pressure = force / 4 / leg
    slips:
    - t: pressure = force * 4 / leg
      note: Four legs share the weight. They don’t add to it.
  - kind: choice
    ask: What if you lift one leg off the floor?
    right:
    - The pressure goes up, three legs carry it all
    wrong:
    - t: The pressure goes down, one leg is gone
      note: The weight is still there, on less area.
    - t: Nothing changes, the table weighs the same
      note: The weight stays, but the area shrinks.
    reply: The same 400 N on 0.03 m².
  prompt: A table presses on the floor with 400 N. It has four legs of 0.01 m² each. The game says that the floor
    can’t take it.
  reference_answer: Add up all the area that touches. Then divide.
  difficulty: 2
  case_of: pressure-trouble
- key: pressure-trouble-3
  concept: pressure
  kind: check
  dimension: application
  format: steps
  code:
  - 'weight = 500    # N'
  - sneakers = weight / 0.025
  - heels = weight / 0.005
  - 'print(heels / sneakers)   # 5.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The same weight stands on a fifth of the area
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: High heels make the actor press with more weight
      note: 500 N, in both pairs of shoes.
    reply: 20,000 Pa in sneakers, 100,000 Pa in heels.
  prompt: 'An actor of 500 N changes from sneakers to high heels. A tester says: “The pressure can’t go up. Nobody
    got heavier!”'
  reference_answer: The force stays and the area shrinks, so each bit of floor gets more. That’s why heels leave
    marks.
  difficulty: 2
  case_of: pressure-trouble
- key: depth-trouble
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  code:
  - 'deep, wide = 3, 50   # m'
  - each_meter = 1000 * 10
  - water = each_meter * wide
  - 'print(water)         # 500000'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How much water stands above one square meter of the bottom?
    reply: Line 3 uses the width of the tank.
  - kind: fix
    ask: Fix it.
    text: water = each_meter * {{deep}}
    tiles:
    - t: deep * wide
      note: The width still doesn’t count.
    - t: (deep + wide)
      note: Only what stands above you counts, not what lies beside you.
    reply: 3 × 10,000 = 30,000 Pa.
    typed:
    - water = 1000 * 10 * 3
    - water = deep * each_meter
    slips:
    - t: water = deep * 1000
      note: Those are kilograms on each square meter. Each one weighs 10 N.
  - kind: choice
    ask: What happens if you make the tank twice as wide?
    right:
    - The pressure at the bottom stays the same
    wrong:
    - t: The pressure at the bottom doubles
      note: There’s twice as much water, but on twice as much floor.
    - t: The pressure at the bottom is cut in half
      note: The water stands just as high as before.
    reply: Above each square meter stand the same 3 m.
  prompt: A tank is 3 m deep and 50 m wide. The pressure at the bottom bursts every wall in the game.
  reference_answer: Only the depth, the density and g count. 30,000 Pa.
  difficulty: 2
- key: depth-trouble-2
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  code:
  - 'density = 1000   # kg per m³'
  - 'deep = 8         # m'
  - water = density * deep
  - 'print(water)     # 8000'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What unit does line 3 give? Pa is newtons on each m².
    reply: Line 3 gives kilograms on each square meter.
  - kind: fix
    ask: Fix it.
    text: water = density * deep {{* 10}}
    tiles:
    - t: / 10
      note: Now it’s even less.
    - t: + 100000
      note: That’s the air. The watch should show the water alone.
    reply: 8000 kg on each m², and 10 N for each kg.
    typed:
    - water = 1000 * 10 * 8
    - water = density * 10 * deep
    slips:
    - t: water = density * 10
      note: That’s for 1 m only.
  - kind: choice
    ask: What is the whole pressure down there, with the air?
    right:
    - 180,000 Pa
    wrong:
    - t: 80,000 Pa
      note: That’s the water alone.
    - t: 100,000 Pa
      note: That’s the air alone.
    reply: 80,000 from the water, 100,000 from the air.
  prompt: 'A diver’s watch in your game shows far too little: 8000 Pa of water pressure at 8 m.'
  reference_answer: density × g × depth. Without g, you have a mass and not a weight.
  difficulty: 2
  case_of: depth-trouble
- key: depth-trouble-3
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  code:
  - 'air = 100000   # Pa'
  - 'deep = 0       # m'
  - total = air + 1000 * 10 * deep
  - 'print(total)   # 100000'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The air above it presses as well
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The gauge is still wet from the last dive
      note: Wet or dry, the air presses on it.
    reply: We live at the bottom of a sea of air.
  prompt: 'At the surface, the game’s gauge shows 100,000 Pa. A tester says: “No water above it, so it must show
    0.”'
  reference_answer: 0 Pa comes from the water, and 100,000 Pa from all the air above. That’s what you feel every
    day.
  difficulty: 2
  case_of: depth-trouble
- key: press-recall-a
  concept: pressure
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Pressure is {{force}} divided by {{area}}. 1 pascal is 1 newton on 1 {{square meter}}.
  decoys:
  - mass
  - height
  - kilogram
  prompt: What is pressure?
  reference_answer: Force divided by area. 1 Pa is 1 N on 1 m².
  difficulty: 1
- key: press-recall-b
  concept: pressure
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 400
  tolerance: 0
  unit: Pa
  prompt: 200 N press on an area of 0.5 m². How big is the pressure, in Pa?
  reference_answer: 200 ÷ 0.5 = 400 Pa.
  difficulty: 1
- key: press-apply-a
  concept: pressure
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.2
  tolerance: 0
  unit: m²
  prompt: Fresh snow holds 3000 Pa before it gives way. You weigh 600 N. How big must your snowshoes be at least,
    together, in m²?
  reference_answer: 600 ÷ 3000 = 0.2 m².
  difficulty: 2
- key: press-distinguish-a
  concept: pressure
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The same at both ends:
    - The force
    Bigger at the tip:
    - The pressure
    Smaller at the tip:
    - The area
  replies:
  - piece: The force
    note: The pin only passes on what your thumb gives.
  prompt: You press a pin into a board with your thumb. What is the same at both ends of the pin, and what isn’t?
  reference_answer: The pin passes the push on. The area at the tip is tiny, so the pressure there is huge.
  difficulty: 3
- key: press-transfer-a
  concept: pressure
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: They spread the weight over more ground
    correct: true
  - text: They take away part of the train’s weight
    note: The ground still carries all of it, and the beams on top.
  - text: They raise the pressure, so the track sits firmly
    note: More area makes the pressure smaller.
  prompt: Train tracks lie on wide wooden or concrete beams, and those lie on a bed of stones. What are the wide
    beams good for?
  reference_answer: The train weighs the same. Its weight is spread over more ground, so the ground doesn’t give
    way.
  difficulty: 3
- key: deep-recall-a
  concept: pressure-and-depth
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The pressure from the water is {{density}} × g × {{depth}}. How {{wide}} the lake is doesn’t matter.
  decoys:
  - width
  - deep
  - mass of the diver
  prompt: What decides how hard still water presses on a diver?
  reference_answer: Depth, density and g. The width of the lake doesn’t matter.
  difficulty: 1
- key: deep-recall-b
  concept: pressure-and-depth
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 60000
  tolerance: 0
  unit: Pa
  prompt: How much pressure do 6 m of water add, in Pa? Take 1000 kg for each cubic meter and g = 10 m/s².
  reference_answer: 6 × 10,000 = 60,000 Pa.
  difficulty: 1
- key: deep-apply-a
  concept: pressure-and-depth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: m
  prompt: A watch takes up to 50,000 Pa of pressure from the water. How deep may you dive with it, in m? Take g
    = 10 m/s².
  reference_answer: 'Each meter adds 10,000 Pa: 50,000 ÷ 10,000 = 5 m.'
  difficulty: 2
- key: deep-distinguish-a
  concept: pressure-and-depth
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Raises it:
    - Filling it 1 m higher
    - Denser salt water, just as high
    Changes nothing:
    - A tank twice as wide, just as high
    - Ten times the water, just as high
  replies:
  - piece: Ten times the water, just as high
    note: Then the tank must be wider, and the extra water stands on extra floor.
  prompt: A tank is full of water. Which changes raise the pressure at its bottom?
  reference_answer: Depth and density count. Width and the amount of water don’t.
  difficulty: 3
- key: deep-transfer-a
  concept: pressure-and-depth
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The water presses harder further down
    correct: true
  - text: The water down there is a lot heavier
    note: A liter weighs almost the same at any depth. There’s just more above it.
  - text: The water presses only at the bottom
    note: It presses all along the wall, and more the deeper you go.
  prompt: A dam holds back a lake. Why is its wall built thicker at the bottom than at the top?
  reference_answer: The pressure grows with depth, so the lowest part is pushed hardest.
  difficulty: 3
- key: deep-connect-a
  concept: pressure-and-depth
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'air = 100000       # Pa'
  - 'deep = 12          # m'
  - water = 1000 * 10 * deep
  - total = water - air
  - print(total)
  wrong: 4
  fix: total = water + air
  decoys:
  - total = water
  - total = water * air
  replies:
  - piece: total = water
    note: The air presses on the lake, and the lake passes it on.
  prompt: A camera hangs 12 m below the surface. The whole pressure on it should be 220,000 Pa. Fix the wrong line.
  reference_answer: 120,000 Pa from the water, and the air’s 100,000 Pa on top.
  difficulty: 3
---

## The same weight, more area {#pressure}
<!-- locator: Idea 1 -->
<!-- concept: pressure -->
<!-- short -->

### Change your shoes
You weigh 600 N and walk over fresh snow. Pa is short for pascal: 1 N on each square meter.

<!-- figure: 1 -->

### Who sinks in?

<!-- figure: 2 -->

<!-- task: turn-it-over -->

<!-- task: more-or-less-pressure -->

## Why do your ears hurt? {#depth}
<!-- locator: Idea 2 -->
<!-- concept: pressure-and-depth -->
<!-- short -->

Your game gets a lake and a well, both full of fresh water.

<!-- figure: 1 -->

### Read the gauge
Across: meters below the surface. Up: the whole pressure, in units of 10,000 Pa.

<!-- figure: 2 -->

### What stands above you
Back to the well and the lake.

<!-- figure: 3 -->

<!-- task: down-in-the-lake -->

<!-- task: not-only-water -->

<!-- task: deep-and-always -->

### Up instead of down

<!-- figure: 4 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: pressure-and-depth -->
<!-- short -->

<!-- task: pressure-trouble -->

<!-- task: depth-trouble -->

### Tell a friend
Pressure is force ÷ area. In water it grows by 10,000 Pa for each meter you go down, and the air comes on top. How wide the water is doesn’t matter.

Next puzzle: the bottom of a thing sits deeper than its top. So what does the water do to it?

## Force divided by area {#full-pressure}
<!-- locator: Full text -->

**Pressure** tells you how much force acts on each square meter: force ÷ area. The unit is the pascal. 1 Pa is 1 N on 1 m², which is very little.

In boots you stand on 0.05 m². With 600 N that’s 12,000 Pa. Snowshoes spread the same 600 N over 0.3 m², so only 2000 Pa are left. Your weight is the same, and the snow holds.

It works the other way, too. A knife or a needle turns a small force into a huge pressure, because its edge or tip has hardly any area.

## Deeper means more {#full-depth}
<!-- locator: Full text -->

Think of one square meter of ground, 3 m below the surface. On it stand 3 cubic meters of water. Each of them has 1000 kg and weighs 10,000 N. So the water presses with 30,000 Pa.

**pressure from a liquid = density × g × depth**

In fresh water, with g = 10 m/s², that’s 10,000 Pa for each meter. Sea water is a little denser, so there it’s a little more.

The width isn’t in the formula. In a wide lake there’s far more water, but it also stands on far more ground. Above *you* there’s only what’s above you.

The air presses on the lake as well, with about 100,000 Pa. So 10 m down, the whole pressure is about 200,000 Pa. At the surface it’s 100,000 Pa, not 0.

And the pressure acts from all sides, not only from above. That’s why your ears feel it, whichever way you turn your head.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The simple formula needs the same density all the way down. For water that’s nearly true, even in deep lakes.

For air it isn’t. The lowest air is squeezed by all the air above it, so it’s denser. In the first 5.5 km up, the pressure falls by about half. In the next 5.5 km it falls by about half of what’s left. It doesn’t reach 0 at some height, it just gets less and less.

The water also has to be still. In a fast stream or in a pipe, the pressure follows other rules.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Variation of Pressure with Depth in a Fluid](https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid) in College Physics 2e by OpenStax, a free textbook.
- [Under Pressure](https://phet.colorado.edu/en/simulations/under-pressure) by PhET, where you can move a gauge through pools of different shapes.
