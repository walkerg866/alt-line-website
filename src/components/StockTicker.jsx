import { jsx, jsxs } from "react/jsx-runtime";
const StockTicker = () => {
  return /* @__PURE__ */ jsxs("div", { className: "bg-alt-navy text-white py-3 overflow-hidden border-y border-white/10 relative z-20", children: [
    /* @__PURE__ */ jsx("div", { className: "flex whitespace-nowrap animate-marquee", children: [...Array(4)].map((_, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-12 mx-6 font-mono text-sm tracking-wider", children: [
      /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2 text-red-400", children: [
        "COPPER SPOT: $4.15/lb ",
        /* @__PURE__ */ jsx("span", { className: "animate-pulse", children: "\u25B2" }),
        " HIGH VOLATILITY"
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2 text-alt-orange", children: [
        "THEFT RISK: CRITICAL ",
        /* @__PURE__ */ jsx("span", { className: "text-xs border border-red-500/50 px-1 rounded text-red-400", children: "ALERT" })
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2 text-green-400", children: [
        "ALT-LINE PRICE: FIXED ",
        /* @__PURE__ */ jsx("span", { className: "bg-green-500/20 px-2 py-0.5 rounded text-xs", children: "LOCKED 2024" })
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "text-slate-400", children: [
        "INVENTORY STATUS: ",
        /* @__PURE__ */ jsx("span", { className: "text-white", children: "IMMEDIATE SHIP" })
      ] })
    ] }, i)) }),
    /* @__PURE__ */ jsx("style", { children: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      ` })
  ] });
};
export {
  StockTicker
};
