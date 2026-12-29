import { beforeEach, describe, expect, test, vi } from "vitest";
import { postContribution, postFeedback } from "./contribution";
import { logEvent } from "firebase/analytics";

const mocks = vi.hoisted(() => ({ post: vi.fn(), config: undefined }));

vi.mock("axios", () => ({
  default: {
    create: (config) => {
      mocks.config = config;
      return { post: mocks.post };
    },
  },
}));
vi.mock("firebase/analytics", () => ({ logEvent: vi.fn() }));
vi.mock("../firebase", () => ({ analytics: "analytics" }));

describe.each([
  {
    submit: postContribution,
    path: "/v1/unitastic/contributions",
    payload: {
      name: "Ann",
      email: "ann@example.com",
      semester: "1",
      department: "Engineering",
      course: "Math",
      driveurl: "https://example.com/material",
      info: "Notes",
    },
    event: "contribution",
    success: "Thank you for your contribution. We will review it and add it to our database.",
  },
  {
    submit: postFeedback,
    path: "/v1/unitastic/feedback",
    payload: {
      name: "Ann",
      email: "ann@example.com",
      type: "suggestion",
      message: "Thanks",
    },
    event: "feedback",
    success: "Thank you for your feedback.",
  },
])("$event submission", ({ submit, path, payload, event, success }) => {
  beforeEach(() => {
    mocks.post.mockReset();
    logEvent.mockClear();
  });

  test("posts the contract payload and handles a 202 response", async () => {
    mocks.post.mockResolvedValue({ status: 202, data: { message: "Accepted" } });

    await expect(submit(payload)).resolves.toBe(success);
    expect(mocks.config).toEqual({
      baseURL: "https://api.ganeshkalyan.in",
    });
    expect(mocks.post).toHaveBeenCalledWith(path, payload);
    expect(logEvent).toHaveBeenCalledWith(
      "analytics",
      `${event}_submitted`,
      { [event]: payload },
    );
  });

  test("reports a problem response as a failure", async () => {
    mocks.post.mockRejectedValue({
      response: { status: 400, data: { detail: "Request validation failed." } },
    });

    await expect(submit(payload)).resolves.toBe(
      "Oops! Something went wrong. Please try again.",
    );
    expect(logEvent).toHaveBeenCalledWith(
      "analytics",
      `${event}_submission_failed`,
      { [event]: payload },
    );
  });

  test("reports an unexpected successful status as a failure", async () => {
    mocks.post.mockResolvedValue({ status: 200 });

    await expect(submit(payload)).resolves.toBe(
      "Oops! Something went wrong. Please try again.",
    );
    expect(logEvent).toHaveBeenCalledWith(
      "analytics",
      `${event}_submission_failed`,
      { [event]: payload },
    );
  });
});
