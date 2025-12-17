import { jsx, jsxs } from "react/jsx-runtime";
import { Phone, Mail } from "lucide-react";
const Footer = () => {
  return /* @__PURE__ */ jsxs("footer", { className: "bg-white text-alt-navy border-t border-slate-200 py-16 px-6 md:px-12 mt-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "col-span-1 md:col-span-1", children: [
        /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-2xl block mb-6", children: "Alt-Line" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm leading-relaxed text-slate-500", children: "The intelligent evolution of HVAC transport. Superior strength, stable pricing, and theft-proof reliability." })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold mb-6", children: "Resources" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-sm text-slate-600", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Technical Specifications" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Installation Guide" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Warranty Information" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Distributor Locator" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold mb-6", children: "Applications" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-sm text-slate-600", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Residential & Commercial" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "VRF Systems" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Coastal Environments" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-alt-orange transition-colors", children: "Refrigeration" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold mb-6", children: "Contact" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("a", { href: "tel:8124677133", className: "flex items-center gap-3 text-slate-600 hover:text-alt-orange transition-colors", children: [
            /* @__PURE__ */ jsx(Phone, { size: 18 }),
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: "812-467-7133" })
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "mailto:info@alt-line.com", className: "flex items-center gap-3 text-slate-600 hover:text-alt-orange transition-colors", children: [
            /* @__PURE__ */ jsx(Mail, { size: 18 }),
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: "info@alt-line.com" })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-slate-500 mt-4 pl-8", children: [
            "1000 Industrial Blvd",
            /* @__PURE__ */ jsx("br", {}),
            "Gary, IN 46402"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400", children: [
      /* @__PURE__ */ jsx("p", { children: "\xA9 2024 Alt-Line Manufacturing. All rights reserved." }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-6 mt-4 md:mt-0", children: [
        /* @__PURE__ */ jsx("a", { href: "#", children: "Privacy Policy" }),
        /* @__PURE__ */ jsx("a", { href: "#", children: "Terms of Service" })
      ] })
    ] })
  ] });
};
export {
  Footer
};
