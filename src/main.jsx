import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./main.css";
import "./components/AdUnit/AdUnit.css";
import "./components/AdUnit/DesktopAdSidebar.css";
import "./components/CalculatorGuide/CalculatorGuide.css";
import "./components/Navbar/Navbar.css";
import "./pages/utilities/AttendanceCalculator/AttendanceCalculator.css";
import "./pages/utilities/CGPACalculator/CGPACalculator.css";
import "./pages/utilities/ExpectedExternals/ExpectedExternals.css";
import "./pages/utilities/SGPACalculator/SGPACalculator.css";
import "./pages/utilities/SGPAforCGPA/SGPAforCGPA.css";
import App from "./App";
import { StrictMode } from "react";

document.querySelectorAll("[data-initial-metadata]").forEach((element) => {
  element.remove();
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
