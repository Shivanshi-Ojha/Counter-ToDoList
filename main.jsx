import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";
import AllProvider from "./CounterByReducer/AllProvider";
import RoutingAreaa from "./routes/RoutingAreaa.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AllProvider>
      {/* <App /> */}
      <RoutingAreaa/>
    </AllProvider>
  </StrictMode>
);
