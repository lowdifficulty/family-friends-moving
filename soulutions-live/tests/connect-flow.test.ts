import { describe, expect, it } from "vitest";
import { FLOWS, summarize } from "@/lib/connect-flow";

describe("summarize", () => {
  it("writes a retreat inquiry from the chosen labels", () => {
    expect(summarize("retreat", { type: "weekend", when: "spring", size: "2", note: "" })).toBe("Retreat inquiry: Weekend retreat · Spring · 2 people");
  });

  it("adds the visitor's note under an intro request", () => {
    expect(summarize("talk", { focus: "grief", returning: "new", note: "Lost my father" })).toBe("Intro conversation request: Grief or loss · I'm new\n\nLost my father");
  });

  it("labels a community sign-up so the team can filter it", () => {
    expect(summarize("community", {})).toBe("Community sign-up (updates only)");
  });

  it("skips answers that are missing or unknown", () => {
    expect(summarize("retreat", { type: "day", when: "bogus" })).toBe("Retreat inquiry: Day retreat");
  });
});

describe("FLOWS", () => {
  it("ends the talk and retreat flows with contact then review", () => {
    for (const id of ["talk", "retreat"] as const) {
      expect(FLOWS[id].steps.slice(-2).map((s) => s.kind)).toEqual(["contact", "review"]);
    }
  });

  it("asks the community flow for contact details only", () => {
    expect(FLOWS.community.steps.map((s) => s.kind)).toEqual(["contact"]);
  });

  it("fires one conversion event per flow", () => {
    expect([FLOWS.talk.event, FLOWS.retreat.event, FLOWS.community.event]).toEqual(["lead_intro_request", "lead_retreat_request", "lead_community_join"]);
  });
});
