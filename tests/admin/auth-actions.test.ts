import { loginInputSchema } from "@/app/(admin)/admin/login/actions";

describe("loginInputSchema", () => {
  it("exige e-mail válido e senha", () => {
    expect(
      loginInputSchema.safeParse({ email: "x", password: "" }).success,
    ).toBe(false);
    expect(
      loginInputSchema.safeParse({
        email: "casal@example.com",
        password: "segura",
      }).success,
    ).toBe(true);
  });
});
