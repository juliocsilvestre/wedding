import { afterEach, describe, expect, it } from "vitest";

import { getPublicSiteUrl } from "@/lib/site-url";

describe("getPublicSiteUrl", () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.VERCEL_URL;
  });

  it("prioriza NEXT_PUBLIC_SITE_URL", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://thaianyjulio.com.br/";
    expect(getPublicSiteUrl()).toBe("https://thaianyjulio.com.br");
  });

  it("usa VERCEL_URL quando não há SITE_URL", () => {
    process.env.VERCEL_URL = "casamento-tj.vercel.app";
    expect(getPublicSiteUrl()).toBe("https://casamento-tj.vercel.app");
  });

  it("cai no localhost em desenvolvimento", () => {
    expect(getPublicSiteUrl()).toBe("http://localhost:3000");
  });
});
