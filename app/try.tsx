"use client";

import { useRouter } from "next/navigation";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { gradeByRule, SKIP } from "@/lib/assess/rule";
import type { Solution } from "@/lib/content/task";

export function Try({ question, solution, explanation }: { question: QuestionView; solution: Solution; explanation: React.ReactNode }) {
  const router = useRouter();
  return (
    <QuestionForm
      question={question}
      submit={async (answer) => ({
        status: "ok",
        feedback: { score: gradeByRule("blanks", answer, { solution }, "")!.score, skipped: answer === SKIP, correct: JSON.stringify(solution), explanation, note: null, criteria: [], last: false },
      })}
      onNext={() => router.push("/sign-up")}
      nextLabel={() => "Create an account"}
    />
  );
}
