import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { Check, TrendingUp, ShieldAlert, Hammer, Droplets } from "lucide-react";
const Comparison = () => {
  return /* @__PURE__ */ jsx("section", { className: "py-24 px-6 md:px-12 bg-white relative overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsx(FadeIn, { children: /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl font-display font-bold text-alt-navy mb-4", children: "The Better Choice." }),
      /* @__PURE__ */ jsx("p", { className: "text-xl text-slate-500 max-w-2xl mx-auto", children: "See why contractors are switching from copper to Alt-Line for their next generation of HVAC projects." })
    ] }) }),
    /* @__PURE__ */ jsx(FadeIn, { delay: 200, children: /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-3xl border border-slate-200 shadow-xl bg-white", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12", children: [
      /* @__PURE__ */ jsx("div", { className: "hidden md:block md:col-span-4 p-8 bg-slate-50 border-r border-slate-100", children: /* @__PURE__ */ jsxs("div", { className: "h-full flex flex-col justify-center gap-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "p-3 bg-blue-100 rounded-xl text-alt-navy", children: /* @__PURE__ */ jsx(TrendingUp, { size: 24 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "font-bold text-alt-navy", children: "Price Stability" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Market volatility impact" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "p-3 bg-red-100 rounded-xl text-red-600", children: /* @__PURE__ */ jsx(ShieldAlert, { size: 24 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "font-bold text-alt-navy", children: "Theft Risk" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Jobsite security concern" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "p-3 bg-orange-100 rounded-xl text-alt-orange", children: /* @__PURE__ */ jsx(Hammer, { size: 24 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "font-bold text-alt-navy", children: "Strength" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Burst pressure handling" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "p-3 bg-teal-100 rounded-xl text-teal-600", children: /* @__PURE__ */ jsx(Droplets, { size: 24 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "font-bold text-alt-navy", children: "Durability" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Corrosion resistance" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-8 grid grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-6 md:p-8 bg-slate-50/50 border-r border-slate-100", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-display font-bold text-slate-400", children: "Copper" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400", children: "The Old Standard" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsx("p", { className: "font-bold text-red-500 mb-1", children: "Volatile" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Subject to 40-60% market swings unpredictably." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsx("p", { className: "font-bold text-red-500 mb-1", children: "High Risk" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "$1 Billion stolen annually. A target for thieves." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsx("p", { className: "font-bold text-slate-600 mb-1", children: "Standard" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Adequate, but lower limits than steel." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsx("p", { className: "font-bold text-slate-600 mb-1", children: "Vulnerable" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Susceptible to formicary corrosion." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-6 md:p-8 bg-white relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-0 w-full h-1 bg-alt-orange" }),
          /* @__PURE__ */ jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-display font-bold text-alt-navy", children: "Alt-Line" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-alt-orange font-bold", children: "The Proven Alternative" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsx(Check, { size: 18, className: "text-green-500" }),
                /* @__PURE__ */ jsx("p", { className: "font-bold text-alt-navy", children: "Stable & Predictable" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Lock in job costs with confidence." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsx(Check, { size: 18, className: "text-green-500" }),
                /* @__PURE__ */ jsx("p", { className: "font-bold text-alt-navy", children: "Zero Scrap Value" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Not a target. Secure your jobsite." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsx(Check, { size: 18, className: "text-green-500" }),
                /* @__PURE__ */ jsx("p", { className: "font-bold text-alt-navy", children: "Superior Strength" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "40% higher operating pressure. >7,000 PSI burst." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "min-h-[64px]", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsx(Check, { size: 18, className: "text-green-500" }),
                /* @__PURE__ */ jsx("p", { className: "font-bold text-alt-navy", children: "Engineered Coating" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Multi-layer Diffused Nickel & Al/Zn protection." })
            ] })
          ] })
        ] })
      ] })
    ] }) }) })
  ] }) });
};
export {
  Comparison
};
