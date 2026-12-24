# Mind drops are derived, never stored

A linked player's Mind is computed on read by one SQL function (`awaken.mind_status`). It takes subject points (breadth formula) minus one day of Mind progress for each missed study day, counted only inside the player's Awaken-link intervals, and floors the result at 0 each day. No table of Mind adjustments exists. We chose derivation over a stored adjustments table (proposed in the original design §7.6) so that Mind can never drift, double-count after a reload, or disagree between devices. The cost is recomputing over study days on each read, which is small at this scale.

## Consequences

- Changing the drop rule changes every past Mind value, because Mind is recomputed. Treat the rule's constants as versioned.
- Constitution's drop is different: it is applied by Awaken's client engine, like all body stats, with a cursor (`lessonsCheckedThrough`) to avoid double-applying.
