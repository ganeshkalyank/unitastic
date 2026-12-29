import axios from "axios";
import { logEvent } from "firebase/analytics";
import { analytics } from "../firebase";

const contributionApi = axios.create({
  baseURL: "https://api.ganeshkalyan.in",
});

const postContribution = async (contribution) => {
  try {
    const response = await contributionApi.post(
      "/v1/unitastic/contributions",
      contribution,
    );
    if (response.status === 202) {
      logEvent(analytics, "contribution_submitted", {
        contribution: contribution,
      });
      return "Thank you for your contribution. We will review it and add it to our database.";
    }
    throw new Error(
      `Unexpected contribution response status: ${response.status}`,
    );
  } catch {
    logEvent(analytics, "contribution_submission_failed", {
      contribution: contribution,
    });
    return "Oops! Something went wrong. Please try again.";
  }
};

const postFeedback = async (feedback) => {
  try {
    const response = await contributionApi.post(
      "/v1/unitastic/feedback",
      feedback,
    );
    if (response.status === 202) {
      logEvent(analytics, "feedback_submitted", { feedback: feedback });
      return "Thank you for your feedback.";
    }
    throw new Error(`Unexpected feedback response status: ${response.status}`);
  } catch {
    logEvent(analytics, "feedback_submission_failed", { feedback: feedback });
    return "Oops! Something went wrong. Please try again.";
  }
};

export { postContribution, postFeedback };
