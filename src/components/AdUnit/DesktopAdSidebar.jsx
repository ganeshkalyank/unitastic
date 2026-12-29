import { useEffect, useState } from "react";
import AdUnit from "./AdUnit";
import "./DesktopAdSidebar.css";

const DesktopAdSidebar = () => {
  const [hasRoom, setHasRoom] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1400,
  );

  useEffect(() => {
    const updateWidth = () => setHasRoom(window.innerWidth >= 1400);
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  if (!hasRoom) return null;

  return (
    <aside className="calculator-sidebar" aria-label="Advertisement">
      <AdUnit slot="9106074958" />
    </aside>
  );
};

export default DesktopAdSidebar;
