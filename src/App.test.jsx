import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, test, expect } from "vitest";
import App from "./App";

describe("App Component Test", () => {

  test("renders main title correctly", () => {
  render(<App />);
  const title = screen.getByRole("heading", { level: 1 });
  expect(title.textContent).toBe("Hello Jayjay Student!");
});

 test("renders subtitle correctly", () => {
    render(<App />);
    const subtitle = screen.getByRole("heading", { level: 2 });
    expect(subtitle.textContent).toBe("Let's create unit test");
  });

    test("does not render wrong text", () => {
    render(<App />);
    const wrongText = screen.queryByText("Welcome Jayjay");
    expect(wrongText).toBe(null);
  });


});