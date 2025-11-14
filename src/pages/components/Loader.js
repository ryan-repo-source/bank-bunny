import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const Loader = () => {
  // const [loading, setLoading] = useState(true);
  // const location = useLocation();

  // useEffect(() => {
  //   setLoading(true);

  //   const timeout = setTimeout(() => {
  //     setLoading(false);
  //   }, 1000);

  //   return () => clearTimeout(timeout);
  // }, [location]);

  // if (loading) {
  return (
    <div className="loader-wrapper">
      <div className="loader"></div>
    </div>
  );
  // }

  return null;
};

export default Loader;
