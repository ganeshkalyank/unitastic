import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import AttendanceCalculator from "../../pages/utilities/AttendanceCalculator/AttendanceCalculator";
import CGPACalculator from "../../pages/utilities/CGPACalculator/CGPACalculator";
import SGPACalculator from "../../pages/utilities/SGPACalculator/SGPACalculator";
import SGPAforCGPA from "../../pages/utilities/SGPAforCGPA/SGPAforCGPA";
import ExpectedExternals from "../../pages/utilities/ExpectedExternals/ExpectedExternals";

vi.mock("../Navbar/Navbar", () => ({ default: () => null }));
vi.mock("../Footer/Footer", () => ({ default: () => null }));

const originalWidth = window.innerWidth;
const resize = (width) => {
  window.innerWidth = width;
  act(() => window.dispatchEvent(new Event("resize")));
};

afterEach(() => {
  cleanup();
  window.innerWidth = originalWidth;
  delete window.adsbygoogle;
});

describe("calculator sidebar ads", () => {
  test.each([
    ["attendance", AttendanceCalculator],
    ["CGPA", CGPACalculator],
    ["SGPA", SGPACalculator],
    ["target CGPA", SGPAforCGPA],
    ["externals", ExpectedExternals],
  ])("shows one sidebar unit on the %s calculator", (_, Calculator) => {
    window.innerWidth = 1400;
    const { container } = render(<Calculator />, { wrapper: MemoryRouter });
    const ads = container.querySelectorAll(".adsbygoogle");

    expect(ads).toHaveLength(1);
    expect(ads[0]).toHaveAttribute("data-ad-slot", "9106074958");
    expect(screen.getByLabelText("Advertisement")).toContainElement(ads[0]);
    expect(window.adsbygoogle).toHaveLength(1);
  });

  test("requests an ad only when the viewport is wide enough", () => {
    window.innerWidth = 1399;
    render(<CGPACalculator />, { wrapper: MemoryRouter });
    expect(screen.queryByLabelText("Advertisement")).toBeNull();
    expect(window.adsbygoogle).toBeUndefined();

    resize(1400);
    expect(screen.getByLabelText("Advertisement")).toBeInTheDocument();
    expect(window.adsbygoogle).toHaveLength(1);

    resize(1399);
    expect(screen.queryByLabelText("Advertisement")).toBeNull();
    expect(window.adsbygoogle).toHaveLength(1);

    resize(1400);
    expect(window.adsbygoogle).toHaveLength(2);
  });

  test.each([
    ["semester", CGPACalculator, "Add Semester"],
    ["subject", SGPACalculator, "Add Subject"],
  ])("does not add extra ads when adding a %s", (_, Calculator, button) => {
    window.innerWidth = 1400;
    const { container } = render(<Calculator />, { wrapper: MemoryRouter });
    fireEvent.click(screen.getByRole("button", { name: button }));
    fireEvent.click(screen.getByRole("button", { name: button }));

    expect(container.querySelectorAll(".adsbygoogle")).toHaveLength(1);
    expect(window.adsbygoogle).toHaveLength(1);
  });
});
