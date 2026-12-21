"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { demoFeedback } from "@/data/feedback";
import { feedbackRepository } from "./repository";
import { summarize } from "./stats";
import type { FeedbackEntry, NewFeedback } from "./types";

export function useFeedback() {
  // Start from the demo data so the server and first client render match.
  const [entries, setEntries] = useState<FeedbackEntry[]>(demoFeedback);

  useEffect(() => {
    let active = true;
    feedbackRepository.list().then((list) => {
      if (active) setEntries(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const submit = useCallback(async (input: NewFeedback) => {
    await feedbackRepository.add(input);
    setEntries(await feedbackRepository.list());
  }, []);

  const clearOwn = useCallback(async () => {
    await feedbackRepository.clearOwn();
    setEntries(await feedbackRepository.list());
  }, []);

  // Number by arrival order, then show the newest first.
  const labelled = useMemo(
    () =>
      entries
        .map((entry, i) => ({
          ...entry,
          label: `Anonymous Customer ${String(i + 1).padStart(2, "0")}`,
        }))
        .reverse(),
    [entries],
  );

  const summary = useMemo(() => summarize(entries), [entries]);

  return { entries: labelled, summary, submit, clearOwn };
}
