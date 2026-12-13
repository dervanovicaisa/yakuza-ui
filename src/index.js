import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import SideMenu from "./layouts/SideMenu";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <SideMenu className="w-15" />
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
