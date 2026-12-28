import React, { useEffect } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client?external=react";

function EntryAndSite() {
  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      if (!active) return;
      try { await import("./legacy-runtime.js"); }
      catch (error) { console.error("[Web of Gits] Site runtime failed:", error); }
    }));
    return () => { active = false; };
  }, []);
  const template = document.getElementById("site-markup");
  return React.createElement("div", {
    id: "react-site-root",
    dangerouslySetInnerHTML: { __html: template ? template.innerHTML : "" }
  });
}

function WebOfGitsApp() {
  return React.createElement(React.Fragment, null,
    React.createElement(EntryAndSite)
  );
}

const root = createRoot(document.getElementById("react-root"));
root.render(React.createElement(WebOfGitsApp));
