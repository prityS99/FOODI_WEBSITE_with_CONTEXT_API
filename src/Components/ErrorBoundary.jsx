
import React from "react";
import { useRouteError } from "react-router-dom";

const ErrorBoundary = () => {
  const error = useRouteError();
  const errorMessage = error?.message || "Something went wrong!";

  console.error("Route Error:", error);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2 style={{ color: "red", marginBottom: "1rem" }}>Oops!</h2>
      <p>{errorMessage}</p>
      {error?.status && <p>Status: {error.status}</p>}
      {error?.statusText && <p>{error.statusText}</p>}
    </div>
  );
};

export default ErrorBoundary;



// import React from 'react'
// import { useRouteError } from 'react-router-dom'

// const ErrorBoundery = () => {
//     const error = useRouteError();
//     console.log("error", error.message)
//   return (
//     <div><p style={{color: "red"}}>{error.message}</p></div>
//   )
// }

// export default ErrorBoundery