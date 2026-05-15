import React from "react";
import "./Preloader.css";

const Preloader = () => {
  return (
    <div className="loader">
      <div className="loader-inner">
        <div className="circle"></div>
      </div>
    </div>
  );
};

export default Preloader;