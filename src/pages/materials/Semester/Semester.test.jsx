import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, expect, test, vi } from "vitest";
import Semester from "./Semester";
import { getDocs } from "firebase/firestore";

vi.mock("../../../components/Navbar/Navbar", () => ({ default: () => null }));
vi.mock("../../../components/Footer/Footer", () => ({ default: () => null }));
vi.mock("../../../firebase", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
  collection: vi.fn(),
  query: vi.fn(),
  orderBy: vi.fn(),
  getDocs: vi.fn(),
}));

afterEach(() => {
  cleanup();
  delete window.adsbygoogle;
  vi.clearAllMocks();
});

test("places one ad after loaded subject cards", async () => {
  getDocs
    .mockResolvedValueOnce({
      docs: [{ id: "sem1", data: () => ({ name: "Semester 1" }) }],
    })
    .mockResolvedValueOnce({
      docs: [
        {
          id: "subject1",
          data: () => ({ name: "Math", url: "https://example.com" }),
        },
      ],
    })
    .mockResolvedValueOnce({ docs: [] });

  const { container } = render(
    <MemoryRouter initialEntries={["/semesters/sem1"]}>
      <Routes>
        <Route path="/semesters/:id" element={<Semester />} />
      </Routes>
    </MemoryRouter>,
  );
  expect(container.querySelector(".adsbygoogle")).toBeNull();

  await waitFor(() => expect(screen.getByText("Math")).toBeInTheDocument());
  const ads = container.querySelectorAll(".adsbygoogle");
  expect(ads).toHaveLength(1);
  expect(
    screen.getByText("Math").compareDocumentPosition(ads[0]) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(window.adsbygoogle).toHaveLength(1);
});
