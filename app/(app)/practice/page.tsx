import type { Metadata } from "next";
import { morePractice } from "@/app/(app)/assess-actions";
import { PracticeFeed } from "@/components/practice/PracticeFeed";

export const metadata: Metadata = { title: "Endless practice · Polymathers" };

export default async function PracticePage() {
  return <PracticeFeed start={await morePractice([])} />; // redirects when signed out
}
