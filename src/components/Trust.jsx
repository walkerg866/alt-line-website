import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { Flag, Truck, ShieldCheck } from "lucide-react";
const Trust = () => {
  return /* @__PURE__ */ jsxs("section", { className: "py-24 bg-alt-navy text-white relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-5", style: { backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" } }),
    /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-6 md:px-12 relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left", children: [
      /* @__PURE__ */ jsxs(FadeIn, { delay: 100, className: "flex flex-col items-center md:items-start", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(Flag, { className: "text-alt-orange", size: 32 }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-display font-bold mb-4", children: "Made in USA" }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-400 leading-relaxed", children: "Manufactured domestically to ensure highest quality standards. Eliminate the risk of foreign supply chain disruptions affecting your project timelines." })
      ] }),
      /* @__PURE__ */ jsxs(FadeIn, { delay: 200, className: "flex flex-col items-center md:items-start", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "text-alt-orange", size: 32 }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-display font-bold mb-4", children: "20-Year Warranty" }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-400 leading-relaxed", children: "Install once, count on it forever. We stand behind our proprietary coating technology with industry-leading protection against failure." })
      ] }),
      /* @__PURE__ */ jsxs(FadeIn, { delay: 300, className: "flex flex-col items-center md:items-start", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(Truck, { className: "text-alt-orange", size: 32 }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-display font-bold mb-4", children: "Consistent Supply" }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-400 leading-relaxed", children: "While copper availability fluctuates with global markets, Alt-Line maintains stable inventory levels for immediate distributor restocking." })
      ] })
    ] }) })
  ] });
};
export {
  Trust
};
