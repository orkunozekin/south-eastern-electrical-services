import { describe, expect, it } from "vitest";

import { googleAnalyticsId } from "../lib/analytics";

describe("googleAnalyticsId", () => {
  it("returns the ID for production deployments", () => {
    expect(googleAnalyticsId("G-ABC123", "production", "production")).toBe(
      "G-ABC123",
    );
    expect(googleAnalyticsId(" G-ABC123 ", "production", undefined)).toBe(
      "G-ABC123",
    );
  });

  it("stays disabled in development, tests, and previews", () => {
    expect(googleAnalyticsId("G-ABC123", "development", undefined)).toBeNull();
    expect(googleAnalyticsId("G-ABC123", "test", undefined)).toBeNull();
    expect(googleAnalyticsId("G-ABC123", "production", "preview")).toBeNull();
  });

  it("stays disabled without a valid measurement ID", () => {
    expect(googleAnalyticsId(undefined, "production", undefined)).toBeNull();
    expect(googleAnalyticsId("", "production", undefined)).toBeNull();
    expect(googleAnalyticsId("UA-12345-1", "production", undefined)).toBeNull();
  });
});
