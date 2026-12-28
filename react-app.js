import React, { useEffect } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client?deps=react@18.3.1";

const ATTRS = {
  "class":"className","for":"htmlFor","tabindex":"tabIndex","maxlength":"maxLength",
  "minlength":"minLength","colspan":"colSpan","rowspan":"rowSpan","readonly":"readOnly",
  "contenteditable":"contentEditable","spellcheck":"spellCheck","autoplay":"autoPlay",
  "autofocus":"autoFocus","novalidate":"noValidate","formnovalidate":"formNoValidate",
  "viewbox":"viewBox","preserveaspectratio":"preserveAspectRatio","stroke-width":"strokeWidth",
  "stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","fill-rule":"fillRule",
  "clip-rule":"clipRule","stop-color":"stopColor","stop-opacity":"stopOpacity",
  "text-anchor":"textAnchor","font-family":"fontFamily","font-size":"fontSize",
  "dominant-baseline":"dominantBaseline","xlink:href":"xlinkHref","usemap":"useMap"
};
const BOOLEAN_ATTRS = new Set(["hidden","disabled","multiple","required","open","checked","selected","autofocus","novalidate","formnovalidate"]);
function styleObject(source) {
  const result = {};
  source.split(";").forEach(part => {
    const at = part.indexOf(":");
    if (at < 0) return;
    const raw = part.slice(0, at).trim();
    const value = part.slice(at + 1).trim();
    if (!raw || !value) return;
    const key = raw.startsWith("--") ? raw : raw.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    result[key] = value;
  });
  return result;
}
function toReact(node, key) {
  if (node.nodeType === Node.TEXT_NODE) return node.nodeValue;
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const props = { key };
  for (const attr of Array.from(node.attributes)) {
    const lower = attr.name.toLowerCase();
    const name = ATTRS[lower] || attr.name;
    if (lower === "style") props.style = styleObject(attr.value);
    else if (BOOLEAN_ATTRS.has(lower)) props[name] = true;
    else props[name] = attr.value;
  }
  const children = Array.from(node.childNodes).map((child, index) => toReact(child, index));
  return React.createElement(node.tagName.toLowerCase(), props, ...children);
}

const source = document.getElementById("site-markup");
const sourceNodes = source ? Array.from(source.content.childNodes) : [];
const findNode = id => sourceNodes.find(node => node.nodeType === Node.ELEMENT_NODE && node.id === id);
const backdropNode = findNode("airforceBackdrop");
const introNode = findNode("airforceIntro");
const siteNodes = sourceNodes.filter(node => node !== backdropNode && node !== introNode);

function AirForceBackdrop() { return backdropNode ? toReact(backdropNode, "airforce-backdrop") : null; }
function EntryAnimation() { return introNode ? toReact(introNode, "airforce-entry-animation") : null; }
function WebsiteSections() { return React.createElement(React.Fragment, null, ...siteNodes.map((node, index) => toReact(node, index))); }

function WebOfGitsApp() {
  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      if (!active) return;
      try { await import("./legacy-runtime.js"); }
      catch (error) { console.error("[Web of Gits] Site runtime failed:", error); }
    }));
    return () => { active = false; };
  }, []);
  return React.createElement(React.Fragment, null,
    React.createElement(AirForceBackdrop),
    React.createElement(EntryAnimation),
    React.createElement(WebsiteSections)
  );
}

createRoot(document.getElementById("react-root")).render(React.createElement(WebOfGitsApp));
