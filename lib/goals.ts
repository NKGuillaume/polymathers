export function goalProblems<Goal, State>(goals: Goal[], start: State, reachable: State[], isMet: (goal: Goal, state: State) => boolean): string[] {
  const statesMeeting = goals.map((goal) => reachable.filter((state) => isMet(goal, state)));
  const problems: string[] = [];
  if (statesMeeting.some((states) => !states.length)) problems.push("a goal can't be reached");
  if (goals.some((goal) => isMet(goal, start))) problems.push("a goal is met before the learner moves anything");
  if (goals.slice(1).some((goal, i) => statesMeeting[i].length && statesMeeting[i].every((state) => isMet(goal, state)))) problems.push("a goal is met as soon as the one before it is");
  return problems;
}
