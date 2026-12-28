import { describe, expect, it } from "vitest";

import { inquiryServiceOptions, reviewCards, services } from "@/config/siteConfig";
import { inquirySchema } from "@/lib/inquiry-schema";

describe("K.K interior inquiry details", () => {
  it("keeps the official service menu at twelve services", () => {
    expect(services).toHaveLength(12);
    expect(inquiryServiceOptions).toHaveLength(14);
  });

  it("keeps exactly two Google review cards", () => {
    expect(reviewCards).toHaveLength(2);
  });

  it("accepts a complete inquiry with a valid phone number", () => {
    const result = inquirySchema.safeParse({
      fullName: "Aarav Sharma",
      phoneNumber: "+91 98765 43210",
      service: "Kitchen design",
      propertyType: "2BHK",
      message: "Please arrange a site visit.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects malformed or too-short phone numbers", () => {
    const result = inquirySchema.safeParse({
      fullName: "Aarav Sharma",
      phoneNumber: "12345abc",
      service: "Kitchen design",
      propertyType: "2BHK",
      message: "",
    });

    expect(result.success).toBe(false);
  });
});