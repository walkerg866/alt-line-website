import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { FadeIn } from "./FadeIn";
import { ShieldCheck, TrendingUp, AlertTriangle, Lock } from "lucide-react";
const ProfitSection = () => {
  const [copperSpend, setCopperSpend] = useState(5e4);
  const [savings, setSavings] = useState(0);
  const [riskCapital, setRiskCapital] = useState(0);
  useEffect(() => {
    setSavings(Math.floor(copperSpend * 0.2));
    setRiskCapital(Math.floor(copperSpend * 0.08));
  }, [copperSpend]);
  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);
  };
  return /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 md:px-12 bg-slate-900 text-white relative overflow-hidden", id: "profit-calculator", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-[600px] h-[600px] bg-alt-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs(FadeIn, { children: [
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-display font-bold mb-6", children: [
            "Visualizing the ",
            /* @__PURE__ */ jsx("span", { className: "text-alt-orange", children: "Risk Gap" }),
            "."
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-slate-400 text-lg mb-12 max-w-md", children: "While copper prices fluctuate wildly based on global scarcity, Alt-Line remains flat, predictable, and secure." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-slate-800/50 rounded-3xl p-8 border border-white/10 relative overflow-hidden group", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid-white/[0.05]", style: { backgroundSize: "20px 20px", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)" } }),
          /* @__PURE__ */ jsxs("div", { className: "relative h-64 w-full flex items-end justify-between px-4 pb-8", children: [
            /* @__PURE__ */ jsxs("svg", { className: "absolute inset-0 w-full h-full overflow-visible", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ jsx(
                "path",
                {
                  d: "M0,200 Q50,180 100,220 T200,150 T300,240 T400,100 T500,180 T600,80",
                  fill: "none",
                  stroke: "#ef4444",
                  strokeWidth: "3",
                  className: "opacity-80"
                }
              ),
              /* @__PURE__ */ jsx(
                "path",
                {
                  d: "M0,200 Q50,180 100,220 T200,150 T300,240 T400,100 T500,180 T600,80",
                  fill: "none",
                  stroke: "#ef4444",
                  strokeWidth: "8",
                  className: "opacity-20 blur-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "absolute top-[160px] left-0 right-0 h-1 bg-alt-orange shadow-[0_0_20px_rgba(249,115,22,0.6)] flex items-center", children: /* @__PURE__ */ jsx("div", { className: "absolute right-0 -top-8 bg-alt-orange text-white text-xs font-bold px-2 py-1 rounded", children: "Alt-Line Fixed" }) }),
            /* @__PURE__ */ jsx("div", { className: "absolute top-10 left-10 animate-pulse", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-red-400 font-bold bg-red-950/50 px-3 py-1 rounded-full border border-red-500/30", children: [
              /* @__PURE__ */ jsx(AlertTriangle, { size: 14 }),
              " Copper Volatility"
            ] }) }),
            /* @__PURE__ */ jsx("div", { className: "absolute bottom-10 right-10", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-alt-orange font-bold bg-orange-950/50 px-3 py-1 rounded-full border border-orange-500/30", children: [
              /* @__PURE__ */ jsx(Lock, { size: 14 }),
              " Price Secure"
            ] }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(FadeIn, { delay: 200, children: /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-[2.5rem] p-8 md:p-10 text-alt-navy shadow-2xl relative", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
          /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-xl bg-alt-navy text-white flex items-center justify-center", children: /* @__PURE__ */ jsx(TrendingUp, {}) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-bold text-xl", children: "Profit Protector" }),
            /* @__PURE__ */ jsx("p", { className: "text-slate-500 text-sm", children: "Estimate your annual advantage" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("label", { className: "flex justify-between font-semibold mb-4", children: [
              /* @__PURE__ */ jsx("span", { children: "Annual Copper Spend" }),
              /* @__PURE__ */ jsx("span", { className: "text-alt-orange font-display text-xl", children: formatCurrency(copperSpend) })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "range",
                min: "10000",
                max: "1000000",
                step: "5000",
                value: copperSpend,
                onChange: (e) => setCopperSpend(Number(e.target.value)),
                className: "w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-alt-orange hover:accent-alt-orange-hover transition-all"
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-xs text-slate-400 mt-2 font-medium", children: [
              /* @__PURE__ */ jsx("span", { children: "$10k" }),
              /* @__PURE__ */ jsx("span", { children: "$1M+" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "bg-slate-50 p-6 rounded-2xl border border-slate-100", children: [
              /* @__PURE__ */ jsx("p", { className: "text-slate-500 text-sm font-semibold mb-2", children: "Direct Savings" }),
              /* @__PURE__ */ jsx("p", { className: "text-3xl font-display font-bold text-alt-navy", children: formatCurrency(savings) }),
              /* @__PURE__ */ jsxs("p", { className: "text-xs text-green-600 font-bold mt-1 flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(ShieldCheck, { size: 12 }),
                " Guaranteed"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-slate-50 p-6 rounded-2xl border border-slate-100", children: [
              /* @__PURE__ */ jsx("p", { className: "text-slate-500 text-sm font-semibold mb-2", children: "Risk Avoided" }),
              /* @__PURE__ */ jsx("p", { className: "text-3xl font-display font-bold text-alt-navy opacity-60", children: formatCurrency(riskCapital) }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 mt-1", children: "Theft & Volatility Buffer" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "bg-alt-navy text-white p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-800 transition-colors", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400", children: "Total Projected Benefit" }),
              /* @__PURE__ */ jsx("p", { className: "text-4xl font-display font-bold text-alt-orange group-hover:scale-105 transition-transform origin-left", children: formatCurrency(savings + riskCapital) })
            ] }),
            /* @__PURE__ */ jsx("button", { className: "bg-white text-alt-navy px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors", children: "Lock Pricing" })
          ] })
        ] })
      ] }) })
    ] })
  ] });
};
export {
  ProfitSection
};
