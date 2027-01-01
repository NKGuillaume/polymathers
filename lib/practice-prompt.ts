const prompts = new Map<string, [string, string]>([
  ["dsa-01-pin-down-the-problem", ["How many trips does a driver need for five orders if each trip holds two? Arrange the calculation.", "Which step could send a driver out with too many orders? Replace it."]],
  ["dsa-02-counting-steps-as-the-input-grows", ["Count the work of opening a register and scanning six orders. Put the steps in order.", "Fix the count for a register that opens once per batch."]],
  ["dsa-03-big-o-comparing-growth", ["Build the comparison count when each order is paired with every order.", "Which line miscounts the work of two scans? Replace it."]],
  ["dsa-04-arrays", ["Find the address of the fourth slot in an array of four-byte items. Order the steps.", "Fix the copy that overwrites an unread item during insertion."]],
  ["dsa-05-dynamic-arrays-doubling", ["A fifth item arrives at a full four-slot array. Trace the resize and insertion.", "Fix the claim about the cost of one append during a resize."]],
  ["dsa-06-linked-lists", ["Insert B between A and C without losing C. Order the pointer operations.", "Repair the insertion so B cannot point to itself."]],
  ["dsa-07-stacks-and-queues", ["Trace a queue where ticket 4 arrives before ticket 9.", "Repair the service rule so the oldest ticket gets a turn."]],
  ["needs-and-numbers", ["A link should only open for employees. Order the steps from clarifying access to testing it.", "Which step commits to a server count too soon? Replace it."]],
  ["systems-02-estimating-traffic-and-storage", ["Can the service handle 600 opens a minute? Order the steps to check its limit.", "Repair the estimate so it accounts for traffic spikes."]],
  ["systems-03-clients-servers-and-apis", ["Trace a request for the short link sun from the browser to the response.", "Repair the request flow for a link that does not exist."]],
  ["systems-04-designing-an-api-optional", ["Someone asks for the alias red, but it already has an owner. Order the API steps.", "Repair the rule that could redirect existing clients to the wrong destination."]],
]);

export function practicePrompt(slug: string, original: string) {
  const [lesson, key, extra] = slug.split("--");
  const pair = prompts.get(lesson);
  if (!pair || extra !== undefined) return original;
  if (key === "trace" && original.startsWith("Build the example in order.")) return pair[0];
  if (key === "repair" && original.startsWith("Find the faulty line and replace it.")) return pair[1];
  return original;
}
