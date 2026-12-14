import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./native/App";
import { AuthProvider } from "./native/auth";
import "./native/styles.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><AuthProvider><BrowserRouter><App /></BrowserRouter></AuthProvider></React.StrictMode>
);