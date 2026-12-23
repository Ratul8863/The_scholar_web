import { describe, expect, it } from "vitest";
import { daysLeftLabel } from "@/modules/catalog/application/visibility";

const now = new Date("2027-02-08T12:00:00Z");

describe("daysLeftLabel", () => {
  it.each([
    ["2027-02-20T12:00:00Z", "12 days left"],
    ["2027-02-09T13:00:00Z", "1 day left"],
    ["2027-02-08T18:00:00Z", "Less than a day left"],
    ["2027-02-07T12:00:00Z", undefined],
    [undefined, undefined],
  ])("describes %s as %s", (deadlineAt, label) => {
    expect(daysLeftLabel(deadlineAt, now)).toBe(label);
  });
});
