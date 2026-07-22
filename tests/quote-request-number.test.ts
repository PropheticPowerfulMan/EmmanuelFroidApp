import { describe, expect, it } from "vitest";
import { createQuoteRequestNumber } from "@/features/quotations/request-number";

describe("createQuoteRequestNumber", () => {
  it("uses the Emmanuel Froid request prefix and current date", () => {
    const requestNumber = createQuoteRequestNumber(new Date("2026-07-22T10:00:00.000Z"));

    expect(requestNumber).toMatch(/^EF-20260722-[A-Z0-9]{6}$/);
  });
});
