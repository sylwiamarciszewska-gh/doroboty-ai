import { describe, expect, it } from "vitest";
import { initialState, transition } from "./model";
import { getAssistantReview } from "./assistant-review";

describe("prepared assistant review boundaries", () => {
  it("keeps the prepared review readable after a real local stage change", () => {
    const state = initialState();
    state.activePersonId = "employer-brightlabs";
    const changed = transition(state, {
      type: "stage",
      applicationId: "application-example",
      stage: "reviewed",
      note: "Check measurement.",
    });
    expect(getAssistantReview(changed.applications[0], changed.jobs[0])).not.toBeNull();
    expect(changed.applications[0].answer).toBe(state.applications[0].answer);
  });

  it("does not present authored answers as evidence for changed or different records", () => {
    const state = initialState();
    const record = state.applications[0];
    for (const change of [
      { id: "another-application" },
      { candidateId: "candidate-anna" },
      { answer: "Imported answer describing a completely different project." },
      { cv: "An imported CV with different work experience." },
      { candidateName: "Another person" },
      { jobTitle: "Another role" },
    ]) {
      expect(getAssistantReview({ ...record, ...change }, state.jobs[0])).toBeNull();
    }
  });

  it("hides the fixed recommendation when the role requirements change", () => {
    const state = initialState();
    expect(getAssistantReview(state.applications[0], undefined)).toBeNull();
    expect(
      getAssistantReview(state.applications[0], {
        ...state.jobs[0],
        description: "A different role that now requires hands-on model development.",
      }),
    ).toBeNull();
  });
});
