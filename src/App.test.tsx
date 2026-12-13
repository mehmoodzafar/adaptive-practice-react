import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function solve() {
  const [a, b] = screen.getByText(/= \?/).textContent!.match(/\d+/g)!.map(Number);
  return a + b;
}

it("praises a right answer and counts it", async () => {
  render(<App seed={1} />);
  await userEvent.click(screen.getByRole("button", { name: String(solve()) }));
  expect(screen.getByRole("status").textContent).toContain("Well done");
  expect(screen.getByText("1 of 1 right first time")).toBeTruthy();
});

it("a wrong answer disables that button and keeps the question", async () => {
  render(<App seed={2} />);
  const before = screen.getByText(/= \?/).textContent;
  const wrong = screen.getAllByRole("button").find((b) => /^\d+$/.test(b.textContent!) && b.textContent !== String(solve()))!;
  await userEvent.click(wrong);
  expect((wrong as HTMLButtonElement).disabled).toBe(true);
  expect(screen.getByText(/= \?/).textContent).toBe(before);
  expect(screen.getByRole("status").textContent).toContain("try again");
});

it("switches to Urdu, right to left, and keeps the sum left to right", async () => {
  const { container } = render(<App seed={3} />);
  await userEvent.click(screen.getByRole("button", { name: "اردو" }));
  const main = container.querySelector("main")!;
  expect(main.getAttribute("dir")).toBe("rtl");
  expect(main.getAttribute("lang")).toBe("ur");
  expect(screen.getByRole("heading").textContent).toBe("پہلی جماعت: جمع کریں");
  expect(screen.getByText(/= \?/).getAttribute("dir")).toBe("ltr");
  await userEvent.click(screen.getByRole("button", { name: String(solve()) }));
  expect(screen.getByRole("status").textContent).toContain("شاباش");
});
