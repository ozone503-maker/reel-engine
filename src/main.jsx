import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import { ReelGame } from "./engine/index.js";
import { fruityPuppy } from "./themes/fruity-puppy.js";
import { kudokenShinobi } from "./themes/kudoken-shinobi.js";

// Theme selection: ?theme=shinobi for Kudoken Shinobi.
// Default stays Fruity Puppy so existing visitors see no change.
const params = new URLSearchParams(window.location.search);
const themeParam = (params.get("theme") || "").toLowerCase();
const theme = themeParam === "shinobi" || themeParam === "kudoken-shinobi" ? kudokenShinobi : fruityPuppy;

if (theme.id === "kudoken-shinobi") document.title = "Kudoken Shinobi";

createRoot(document.getElementById("root")).render(
  <ReelGame theme={theme} />
);
