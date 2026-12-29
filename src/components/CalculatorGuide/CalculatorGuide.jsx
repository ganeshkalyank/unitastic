import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { BASE_URL } from "../../utils/constants";
import "./CalculatorGuide.css";

const guides = {
  sgpa: {
    title: "SGPA Calculator | Unitastic",
    description:
      "Calculate your semester GPA from subject credits and grades, and see how the credit-weighted calculation works.",
    heading: "How to calculate SGPA",
    explanation:
      "Add each subject, enter its credits and select its grade. SGPA is the sum of each subject's credits multiplied by its grade points, divided by total credits.",
    example:
      "For example, a 4-credit subject with an S grade (10 points) and a 3-credit subject with an A grade (8 points) give an SGPA of (40 + 24) / 7 = 9.1429.",
  },
  cgpa: {
    title: "CGPA Calculator | Unitastic",
    description:
      "Calculate your cumulative GPA from semester GPAs and credits using a credit-weighted average.",
    heading: "How to calculate CGPA",
    explanation:
      "Add each semester and enter its SGPA and credits. CGPA is the sum of each semester's SGPA multiplied by its credits, divided by total credits.",
    example:
      "For example, an SGPA of 8 over 20 credits and an SGPA of 9 over 20 credits give a CGPA of (160 + 180) / 40 = 8.5.",
  },
  targetcgpa: {
    title: "Required SGPA Calculator | Unitastic",
    description:
      "Estimate the SGPA you need this semester to reach a target CGPA, based on your current CGPA and credits.",
    heading: "How to calculate the SGPA you need",
    explanation:
      "Enter your target CGPA, current CGPA, current semester credits and credits completed through the last semester. The calculator finds the SGPA needed this semester to reach your target.",
    example:
      "For example, with a current CGPA of 8 over 40 credits, you need an SGPA of 9.5 over 20 credits to reach a CGPA of 8.5.",
  },
  attendance: {
    title: "Attendance Calculator - Class Skippability | Unitastic",
    description:
      "Estimate how many classes you can skip using subject credits and the number of classes already skipped.",
    heading: "How the attendance estimate works",
    explanation:
      "Enter the subject credits and the number of classes already skipped. The calculator assumes 16 classes per credit and allows 20% of those classes to be skipped, rounding down the remaining allowance.",
    example:
      "For example, for a 4-credit subject with 2 classes already skipped, the estimate is floor(4 × 16 × 0.2 − 2) = 10 more classes.",
  },
  externals: {
    title: "External Marks Calculator | Unitastic",
    description:
      "Estimate the external exam marks needed for each grade from your internal marks.",
    heading: "How to estimate external marks",
    explanation:
      "Enter your internal marks out of 50. For each grade, the calculator subtracts those marks from its overall cutoff and doubles the result to estimate the external mark needed out of 100.",
    example:
      "For example, with 40 internal marks and an overall cutoff of 75 for an A grade, the estimate is (75 − 40) × 2 = 70 external marks.",
  },
};

const CalculatorGuide = ({ type }) => {
  const guide = guides[type];

  return (
    <>
      <title>{guide.title}</title>
      <meta name="description" content={guide.description} />
      <link rel="canonical" href={`${BASE_URL}/${type}`} />
      <section className="calculator-guide col-lg-6 mx-auto p-3 p-md-4 mt-4 rounded-3 bg-white shadow-sm">
        <h2>{guide.heading}</h2>
        <p>{guide.explanation}</p>
        <p>{guide.example}</p>
        <p className="calculator-guide-note">
          This is an estimate based on this calculator&apos;s assumptions. Check
          your institution&apos;s current rules for official results.
        </p>
        <p className="mb-0">
          Explore the <Link to="/sgpa">SGPA calculator</Link>,{" "}
          <Link to="/cgpa">CGPA calculator</Link>, and{" "}
          <Link to="/attendance">attendance calculator</Link>.
        </p>
      </section>
    </>
  );
};

CalculatorGuide.propTypes = {
  type: PropTypes.oneOf(Object.keys(guides)).isRequired,
};

export default CalculatorGuide;
