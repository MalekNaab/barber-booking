import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap-icons/font/bootstrap-icons.css";
import { HashRouter } from "react-router-dom";

import App from "./App";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";


import "./styles/global.css";
import "./styles/home.css";
import "./styles/booking.css";
import "./styles/animations.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/responsive.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);