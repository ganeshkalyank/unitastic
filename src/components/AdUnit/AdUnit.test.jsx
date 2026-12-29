import { StrictMode } from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import AdUnit from "./AdUnit";

afterEach(() => {
  cleanup();
  delete window.adsbygoogle;
  vi.restoreAllMocks();
});

describe("AdUnit", () => {
  test("queues one request per mounted unit even in Strict Mode", () => {
    const ads = [];
    ads.loaded = true;
    window.adsbygoogle = ads;

    const { unmount } = render(
      <StrictMode>
        <AdUnit />
      </StrictMode>,
    );
    expect(ads).toHaveLength(1);

    unmount();
    render(<AdUnit />);
    expect(ads).toHaveLength(2);
  });

  test("creates the queue before the AdSense script loads", () => {
    delete window.adsbygoogle;
    render(<AdUnit />);
    expect(window.adsbygoogle).toEqual([{}]);
  });

  test("reports initialization errors", () => {
    const error = new Error("AdSense unavailable");
    window.adsbygoogle = {
      push: () => {
        throw error;
      },
    };
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    render(<AdUnit />);
    expect(log).toHaveBeenCalledWith(
      "Could not initialize the ad unit:",
      error,
    );
  });
});
