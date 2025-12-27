import { describe, expect, test } from "@jest/globals";
import Header from "../lib/header";

describe("Header", () => {
  test("Header returns html string", () => {
    const header = new Header();
    expect(header.render()).toBe(
      `<h2>TODO Today</h2><p>${new Date().toDateString()}</p>`
    );
  });
});
