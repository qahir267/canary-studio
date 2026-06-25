import { describe, expect, it } from "vitest";
import { platformRuntime } from "@/services/platform/runtime";

describe("Platform runtime", () => {
  it("registers provider plugins", () => {
    const providers = platformRuntime.pluginRegistry.listProviders();
    expect(providers.length).toBeGreaterThanOrEqual(3);
  });

  it("finds providers by capability", () => {
    const providers = platformRuntime.pluginRegistry.findProvidersByCapability("image");
    expect(providers.length).toBeGreaterThan(0);
  });
});
