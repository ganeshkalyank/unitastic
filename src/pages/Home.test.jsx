import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test, vi } from "vitest";
import Home from "./Home";

vi.mock("../components/Navbar/Navbar", () => ({ default: () => null }));
vi.mock("../components/Footer/Footer", () => ({ default: () => null }));
vi.mock("../components/Quote/Quote", () => ({ default: () => null }));

afterEach(() => {
  cleanup();
  delete window.adsbygoogle;
});

test("places one ad after the home page services", () => {
  const { container } = render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
  const ads = container.querySelectorAll(".adsbygoogle");

  expect(ads).toHaveLength(1);
  expect(
    screen
      .getByText("Expected Externals Calculator")
      .compareDocumentPosition(ads[0]) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(window.adsbygoogle).toHaveLength(1);
});
