import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import AttendanceCalculator from "./pages/utilities/AttendanceCalculator/AttendanceCalculator";
import CGPACalculator from "./pages/utilities/CGPACalculator/CGPACalculator";
import ExpectedExternals from "./pages/utilities/ExpectedExternals/ExpectedExternals";
import SGPACalculator from "./pages/utilities/SGPACalculator/SGPACalculator";
import SGPAforCGPA from "./pages/utilities/SGPAforCGPA/SGPAforCGPA";

const pages = {
  attendance: AttendanceCalculator,
  cgpa: CGPACalculator,
  externals: ExpectedExternals,
  sgpa: SGPACalculator,
  targetcgpa: SGPAforCGPA,
};

const renderPage = (route) => {
  const Page = pages[route];
  if (!Page) throw new Error(`Unknown prerender route: ${route}`);
  return renderToString(
    <MemoryRouter initialEntries={[`/${route}`]}>
      <Page />
    </MemoryRouter>,
  );
};

export { pages, renderPage };
