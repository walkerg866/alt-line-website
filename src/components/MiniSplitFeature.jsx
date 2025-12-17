import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { Wind, ArrowRight } from "lucide-react";
const MiniSplitFeature = () => {
  return /* @__PURE__ */ jsx("section", { className: "py-6 px-6 md:px-12 bg-white", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsx(FadeIn, { children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-lg transition-shadow cursor-pointer group", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-500 shrink-0", children: /* @__PURE__ */ jsx(Wind, { size: 32 }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "text-xl md:text-2xl font-bold text-alt-navy mb-1", children: "Mini-Split & VRF Solutions" }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-600 text-sm md:text-base", children: "The perfect match for ductless systems. Pre-insulated rolls available." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("button", { className: "whitespace-nowrap bg-white text-blue-600 border border-blue-200 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-all", children: [
      "View Mini-Split Guide ",
      /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
    ] })
  ] }) }) }) });
};
export {
  MiniSplitFeature
};
