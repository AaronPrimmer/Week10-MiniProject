import { describe, expect, test } from "@jest/globals";
import Component from "../lib/component.js";

describe("Component", () => {
  test("Component render method returns an error", () => {
    const component = new Component();
    expect(component.render).toThrow(
      Error("Child class must implement render() method")
    );
  });
});
