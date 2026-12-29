import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import "./AdUnit.css";

const AdUnit = ({ slot = "1796885446" }) => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error("Could not initialize the ad unit:", error);
    }
  }, []);

  return (
    <div className="ad-unit">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-7240094938519313"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};

AdUnit.propTypes = {
  slot: PropTypes.string,
};

export default AdUnit;
