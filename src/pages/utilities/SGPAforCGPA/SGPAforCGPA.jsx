import { useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import DesktopAdSidebar from "../../../components/AdUnit/DesktopAdSidebar";
import CalculatorGuide from "../../../components/CalculatorGuide/CalculatorGuide";
import "./SGPAforCGPA.css";

import { calculateSGPAForCGPA } from "../../../utils/calculators";

const SGPAforCGPA = () => {
  const [cgpaGoal, setCGPAGoal] = useState(0.0);
  const [currentCGPA, setCurrentCGPA] = useState(0.0);
  const [currentCredits, setCurrentCredits] = useState(0);
  const [pastCredits, setPastCredits] = useState(0);
  const [sgpa, setSGPA] = useState(0.0);

  return (
    <>
      <Navbar />
      <div className="container sgforcg-container">
        <div className="row calculator-layout justify-content-center p-3">
          <div className="col-lg-6 container shadow bg-white p-3 rounded-3 calculator-card">
            <h1 className="h4 text-center">Required SGPA Calculator</h1>
            <p>Calculate required SGPA for achieving a target CGPA.</p>
            <hr />
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="cgpagoal"
                placeholder="."
                onChange={(e) => setCGPAGoal(parseFloat(e.target.value))}
              />
              <label htmlFor="cgpagoal">CGPA Goal</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="currentcgpa"
                placeholder="."
                onChange={(e) => setCurrentCGPA(parseFloat(e.target.value))}
              />
              <label htmlFor="currentcgpa">Current CGPA</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="currentcredits"
                placeholder="."
                onChange={(e) => setCurrentCredits(parseFloat(e.target.value))}
              />
              <label htmlFor="currentcredits">Current Semester Credits</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="pastcredits"
                placeholder="."
                onChange={(e) => setPastCredits(parseFloat(e.target.value))}
              />
              <label htmlFor="pastcredits">Credits till Last Semester</label>
            </div>
            <hr />
            <button
              className="btn btn-primary rounded-5"
              onClick={() =>
                setSGPA(
                  calculateSGPAForCGPA(
                    cgpaGoal,
                    currentCredits,
                    pastCredits,
                    currentCGPA,
                  ),
                )
              }
            >
              Calculate
            </button>
            <h5 className="text-center mt-3">
              {sgpa <= 10 && sgpa >= 0
                ? "Required SGPA is " + sgpa.toFixed(4)
                : "Not Achievable"}
            </h5>
          </div>
          <DesktopAdSidebar />
        </div>
        <CalculatorGuide type="targetcgpa" />
      </div>
      <Footer />
    </>
  );
};

export default SGPAforCGPA;
