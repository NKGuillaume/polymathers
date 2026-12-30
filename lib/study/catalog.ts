import "server-only";

export type Case = {
  id: string;
  type: "pick" | "fill";
  prompt: string;
  choices?: string[];
  accept: number | string[];
  feedbackRight: string;
  feedbackWrong: string;
  blankLabel?: string;
};

export type Problem = { id: string; cases: Case[] };

export type Lesson = {
  id: string;
  title: string;
  lesson: Problem[];
  review: Problem[];
  checkpoint: Problem[];
};

export const HASH: Lesson = {
  id: "ds-5-hash-tables",
  title: "Hash tables",
  lesson: [
    {
      id: "slot",
      cases: [
        { id: "slot-29", type: "pick", prompt: "8 slots, numbered from 0. The rule is key % 8. Where does card 29 go?", choices: ["3", "5", "6", "1"], accept: 1, feedbackRight: "8 goes into 29 three times, and 5 is left over.", feedbackWrong: "The slot is what is left over, not how many times 8 goes in. Slots start at 0." },
        { id: "slot-340", type: "pick", prompt: "10 slots, numbered from 0. The rule is key % 10. Where does card 340 go?", choices: ["34", "0", "1", "4"], accept: 1, feedbackRight: "Nothing is left over, and slot 0 is a real slot.", feedbackWrong: "34 is how many times 10 goes in. Nothing left over means slot 0." },
        { id: "slot-36", type: "pick", prompt: "5 slots, numbered from 0. The rule is key % 5. Where does card 36 go?", choices: ["7", "2", "1", "0"], accept: 2, feedbackRight: "5 goes in seven times, and 1 is left over.", feedbackWrong: "Keep the remainder. Slots start at 0, so leftover 1 is slot 1." },
        { id: "slot-grow", type: "pick", prompt: "The table grew from 8 slots to 16. The rule is now key % 16. Where does card 29 go?", choices: ["5", "1", "13", "16"], accept: 2, feedbackRight: "16 goes in once, and 13 is left over.", feedbackWrong: "5 was its slot when there were 8. Use the new size." },
      ],
    },
    {
      id: "one-or-all",
      cases: [
        { id: "email", type: "pick", prompt: "A dict goes from user name to email. Which question opens one slot?", choices: ["Who has k@example.org?", "What's Kim's email?", "Do two users share an email?", "Which email is longest?"], accept: 1, feedbackRight: "Kim is the key. The rule only works on the key.", feedbackWrong: "An email is the value here. Ask by the key, or you open every slot." },
        { id: "card", type: "pick", prompt: "A dict goes from card number to title. Which question opens one slot?", choices: ["Who's waiting for Dune?", "Which title has the most holds?", "What's card 21 waiting for?", "How many titles start with E?"], accept: 2, feedbackRight: "Card 21 is the key, so the table goes straight to its slot.", feedbackWrong: "A title is the value. Starting from a value means every slot." },
      ],
    },
    {
      id: "replace",
      cases: [
        { id: "blank", type: "fill", prompt: "holds starts empty. People ask by card number. This should print Dune.\nholds[____] = \"Dune\"\nprint(holds[21])", blankLabel: "key", accept: ["21"], feedbackRight: "People ask by card number, so 21 is the key.", feedbackWrong: "The text \"21\" and the number 21 are different keys. Store 21." },
        { id: "count", type: "fill", prompt: "Card 21 is borrowed twice. This stored 1.\nloans[card] = ____ + 1\nWhat belongs in the blank so the old count is kept?", blankLabel: "expression", accept: ["loans.get(card, 0)", "loans.get(card,0)"], feedbackRight: "A missing key starts at 0. Storing again no longer wipes the count.", feedbackWrong: "A key holds one value. Read the old count first, or the second loan replaces it." },
      ],
    },
  ],
  review: [
    { id: "rev-bigo", cases: [{ id: "rev-1", type: "pick", prompt: "Finding one known key in a hash table, when keys are spread out, takes about\u2026", choices: ["One step", "As many steps as there are keys", "Log of the keys", "The key's length"], accept: 0, feedbackRight: "The rule turns the key into a slot. No scan.", feedbackWrong: "Spread out, one key is about one step. A scan is what you do without a hash." }] },
  ],
  checkpoint: [
    {
      id: "cp-1",
      cases: [
        { id: "cp-a", type: "pick", prompt: "All keys landed in one slot. Finding a key still takes about one step?", choices: ["Yes, always", "Not always"], accept: 1, feedbackRight: "Then you are back to checking them one by one.", feedbackWrong: "One step needs the keys spread out. One slot is a scan." },
        { id: "cp-b", type: "fill", prompt: "8 slots. Rule is key % 8. Card 13 goes in slot ____.", blankLabel: "slot", accept: ["5"], feedbackRight: "8 goes into 13 once, and 5 is left.", feedbackWrong: "Divide 13 by 8 and keep what is left." },
      ],
    },
  ],
};
