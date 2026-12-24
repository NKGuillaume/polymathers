"use client";

import { useEffect } from "react";
import { markOpened } from "@/app/(app)/lesson/[slug]/actions";

export function Opened({ slug }: { slug: string }) {
  useEffect(() => {
    markOpened(slug).catch((e) => console.error("Opened:", e));
  }, [slug]);
  return null;
}
