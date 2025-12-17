import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { Layers, Wrench, BadgeCheck, ArrowUpRight } from "lucide-react";
const Card = ({ children, className = "", dark = false }) => /* @__PURE__ */ jsx("div", { className: `relative p-8 rounded-[2.5rem] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group ${dark ? "bg-alt-navy text-white" : "bg-white text-alt-navy border border-slate-100 shadow-sm"} ${className}`, children });
const BentoGrid = () => {
  return /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 md:px-12 bg-slate-50", id: "technology", children: [
    /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto mb-16", children: /* @__PURE__ */ jsxs(FadeIn, { children: [
      /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl font-display font-bold mb-6", children: "Engineered for Reliability." }),
      /* @__PURE__ */ jsx("p", { className: "text-xl text-slate-500 max-w-2xl", children: "Advanced metallurgy meets modern HVAC demands. Compatible with the tools you already use." })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]", children: [
      /* @__PURE__ */ jsx(FadeIn, { delay: 100, className: "md:col-span-2", children: /* @__PURE__ */ jsx(Card, { dark: true, className: "h-full flex flex-col justify-center relative", children: /* @__PURE__ */ jsxs("div", { className: "relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur-sm", children: /* @__PURE__ */ jsx(Layers, { className: "text-white" }) }),
          /* @__PURE__ */ jsx("h3", { className: "text-3xl font-bold mb-4", children: "Multi-Layer Protection" }),
          /* @__PURE__ */ jsx("p", { className: "text-slate-300 text-lg mb-6", children: "Our 4-stage defense system creates a barrier impervious to the elements." }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-slate-400", children: [
            /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-alt-orange" }),
              "Low Carbon Steel Core"
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-slate-400" }),
              "Diffused Nickel (Inner & Outer)"
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-slate-300" }),
              "Aluminum/Zinc Alloy Coating"
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-alt-navy border border-slate-600" }),
              "Epoxy Paint Top Coat"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "h-full min-h-[200px] bg-[url('https://images.unsplash.com/photo-1616788494700-1175658e37d5?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center rounded-2xl opacity-80 mix-blend-luminosity border border-white/10" })
      ] }) }) }),
      /* @__PURE__ */ jsx(FadeIn, { delay: 200, children: /* @__PURE__ */ jsxs(Card, { className: "h-full flex flex-col bg-slate-100", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-alt-navy flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(Wrench, { className: "text-white" }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold mb-2", children: "No Brazing Required" }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-500 mb-6", children: "Install faster and safer. Fully compatible with standard press fittings (RLS, ZoomLock) and compression fittings." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-auto flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600", children: "RLS" }),
          /* @__PURE__ */ jsx("span", { className: "px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600", children: "ZoomLock" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(FadeIn, { delay: 300, children: /* @__PURE__ */ jsxs(Card, { className: "h-full bg-white", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center mb-6 shadow-sm", children: /* @__PURE__ */ jsx(BadgeCheck, { className: "text-green-600" }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold mb-2", children: "Future-Proof" }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-500 mb-4", children: "Ready for the refrigerant transition." }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-3 mt-4", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm font-semibold text-alt-navy", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            " UL Listed"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm font-semibold text-alt-navy", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            " A2L Compatible"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm font-semibold text-alt-navy", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            " A3 Compatible"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(FadeIn, { delay: 400, className: "md:col-span-2", children: /* @__PURE__ */ jsxs(Card, { className: "h-full relative overflow-hidden group", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
            alt: "Commercial HVAC Application",
            className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-alt-navy via-alt-navy/50 to-transparent" }),
        /* @__PURE__ */ jsxs("div", { className: "relative z-10 h-full flex flex-col justify-end max-w-lg", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-3xl font-bold mb-4 text-white", children: "Universal Application" }),
          /* @__PURE__ */ jsx("p", { className: "text-slate-200 text-lg mb-6", children: "Perfect for Residential & Commercial, VRF Systems, Mini-Splits, and even corrosive Coastal Environments." }),
          /* @__PURE__ */ jsxs("button", { className: "text-alt-orange font-bold flex items-center gap-2 group-hover:gap-4 transition-all w-fit", children: [
            "View Installation Guide ",
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })
          ] })
        ] })
      ] }) })
    ] })
  ] });
};
const CheckIcon = () => /* @__PURE__ */ jsx("div", { className: "w-5 h-5 rounded-full bg-green-100 flex items-center justify-center", children: /* @__PURE__ */ jsx("svg", { className: "w-3 h-3 text-green-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "3", d: "M5 13l4 4L19 7" }) }) });
export {
  BentoGrid
};
