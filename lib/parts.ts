export const PARTS: Record<string, [firstLesson: string, title: string][]> = {
  "data-structures-and-algorithms": [
    ["dsa-01-pin-down-the-problem", "Unit 1. Cost, arrays and lists"],
    ["dsa-08-hash-tables", "Unit 2. Hashing and single-pass scans"],
    ["dsa-13-recursion", "Unit 3. Recursion, searching and sorting"],
    ["dsa-18-trees-nodes-height-and-paths", "Unit 4. Trees and heaps"],
    ["dsa-22-graphs-turn-a-problem-into-dots-and-lines", "Unit 5. Graphs"],
    ["dsa-28-greedy-algorithms", "Unit 6. Greedy, backtracking and dynamic programming"],
    ["dsa-capstone", "Capstone"],
  ],
  "system-design": [
    ["needs-and-numbers", "Unit 1. Requirements and estimates"],
    ["systems-05-scaling-up-and-scaling-out", "Unit 2. Scaling out"],
    ["systems-10-caching", "Unit 3. Caching"],
    ["systems-14-sql-or-nosql", "Unit 4. Databases at scale"],
    ["systems-20-queues", "Unit 5. Queues and safe retries"],
    ["systems-24-redundancy-and-failover", "Unit 6. Failure, monitoring and full designs"],
    ["systems-capstone", "Capstone"],
  ],
  "how-computing-systems-work": [
    ["switches-with-a-value", "Bits, logic and types"],
    ["one-line-many-steps", "Follow a computation"],
    ["near-far-and-a-copy", "Store and retrieve"],
    ["fast-for-one-fast-for-many", "Measure performance and grow"],
  ],
  "code-patterns": [
    ["on-the-guest-list", "Arrays and hashing"],
    ["two-people-one-shelf", "Two pointers"],
    ["the-moving-frame", "Sliding window and prefix sums"],
    ["nested-boxes", "Stacks"],
    ["open-in-the-middle", "Binary search"],
    ["turn-the-arrows", "Linked lists"],
    ["down-one-branch", "Trees and graphs"],
    ["the-podium", "Heaps and intervals"],
    ["the-furthest-lamp", "Choices and stored answers"],
  ],
  "coding-interview-practice": [
    ["two-people-one-problem", "From a question to a plan"],
    ["two-sizes-one-sentence", "Cost, said clearly"],
    ["without-an-editor", "Paper, testing and talk"],
    ["grids-with-a-rule", "Arrays and strings"],
    ["cut-turn-weave", "Lists, trees and graphs"],
    ["split-around-a-value", "Sorting, choices and stored answers"],
    ["from-a-story-to-classes", "The whole round"],
  ],
  "behavioral-interview-preparation": [
    ["what-a-story-proves", "How it works, and STAR"],
    ["where-stories-hide", "Your own stories"],
    ["different-people-one-team", "Working with people"],
    ["the-first-step", "Leading without a title"],
    ["hard-problem-short-time", "Hard choices"],
    ["a-failure-worth-telling", "Growing"],
    ["tell-me-about-yourself", "You and this job"],
    ["your-project-in-one-minute", "Technical stories"],
    ["the-second-question", "In the room, and practice"],
  ],
  "mechanics-and-energy": [
    ["position-and-velocity", "Describing motion"],
    ["newtons-first-law", "Forces"],
    ["free-fall", "Gravity and circular motion"],
  ],
  "statistics-hands-on": [
    ["adding-chances", "Probability and Bayes"],
    ["random-variables", "Averages and spread"],
    ["uniform-and-binomial", "Distributions and samples"],
    ["resampling", "Confidence intervals and tests"],
    ["false-alarms-and-missed-effects", "False alarms and weak tests"],
    ["correlation-and-causation", "Correlation and cause"],
    ["linear-regression", "Fitting and predicting"],
  ],
  "tastes-as-arrows": [
    ["which-way-is-three-one", "Vectors and similarity"],
    ["where-does-everything-land", "Matrices as transformations"],
    ["how-many-answers", "Rank and change of basis"],
    ["arrows-that-dont-turn", "Eigenvectors"],
    ["projection", "Least squares"],
    ["symmetric-matrices", "SVD and PCA"],
    ["four-complaints", "Capstone: Fix the Recommender"],
  ],
  algebra: [
    ["the-right-kind-of-number", "Numbers"],
    ["letters-for-numbers", "Expressions and roots"],
    ["keep-the-balance", "Equations"],
    ["one-button-one-drink", "Functions and growth"],
    ["as-the-crow-flies", "Shapes and angles"],
    ["the-rule-behind-the-list", "Patterns, sums and the final"],
  ],
  "data-intensive-applications": [
    ["source-of-truth", "Data systems and requirements"],
    ["shapes-of-data", "Data models, storage and evolution"],
    ["copies-of-data", "Replication and sharding"],
    ["all-or-nothing", "Transactions and isolation"],
    ["when-networks-fail", "Distributed failures, consistency and consensus"],
    ["batches-and-streams", "Batch, streaming and derived data"],
    ["the-best-seller-shelf", "Responsible design and integration"],
  ],
};

export function partsOf<T extends { slug: string }>(pathway: string, lessons: T[]): { title: string; lessons: T[] }[] | null {
  const parts = PARTS[pathway];
  const starts = parts?.map(([slug]) => lessons.findIndex((l) => l.slug === slug));
  if (!starts || starts[0] !== 0 || starts.some((at, i) => i && at <= starts[i - 1])) return null;
  return parts.map(([, title], i) => ({ title, lessons: lessons.slice(starts[i], starts[i + 1]) }));
}
