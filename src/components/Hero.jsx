import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { FileText, MapPin } from "lucide-react";
const Hero = () => {
  return /* @__PURE__ */ jsxs("section", { className: "relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pb-12 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-1/2 h-full bg-slate-100 -z-10 rounded-bl-[100px] opacity-60" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-8", children: [
        /* @__PURE__ */ jsx(FadeIn, { delay: 100, children: /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/50 border border-slate-300 w-fit", children: [
          /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-alt-orange animate-pulse" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-slate-600", children: "The Proven Alternative to Copper" })
        ] }) }),
        /* @__PURE__ */ jsx(FadeIn, { delay: 200, children: /* @__PURE__ */ jsxs("h1", { className: "font-display font-bold text-5xl md:text-7xl lg:text-7xl leading-[0.9] text-alt-navy tracking-tight", children: [
          "STOP PAYING ",
          /* @__PURE__ */ jsx("br", {}),
          "FOR COPPER'S ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-alt-orange to-red-600", children: "PROBLEMS." })
        ] }) }),
        /* @__PURE__ */ jsx(FadeIn, { delay: 300, children: /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed", children: "Manufactured in the USA, backed by a 20-year warranty, and engineered to outperform copper in burst strength and pricing stability." }) }),
        /* @__PURE__ */ jsx(FadeIn, { delay: 400, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
          /* @__PURE__ */ jsxs("button", { className: "bg-alt-navy text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(MapPin, { size: 20 }),
            " Find a Distributor"
          ] }),
          /* @__PURE__ */ jsxs("button", { className: "bg-white text-alt-navy border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileText, { size: 20 }),
            " Download Specs"
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "relative h-[50vh] lg:h-[70vh] w-full", children: /* @__PURE__ */ jsx(FadeIn, { delay: 500, className: "w-full h-full", children: /* @__PURE__ */ jsxs("div", { className: "relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "https://images.unsplash.com/photo-1565610217983-503db3e60156?q=80&w=2000&auto=format&fit=crop",
            alt: "Alt-Line Steel Tubing vs Copper",
            className: "absolute inset-0 w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-alt-navy/60 to-transparent pointer-events-none" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-8 right-8", children: /* @__PURE__ */ jsxs("div", { className: "bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-white/50 inline-block shadow-lg", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-bold text-slate-500 uppercase tracking-wide mb-1", children: "Burst Strength" }),
          /* @__PURE__ */ jsx("p", { className: "text-3xl font-display font-bold text-alt-navy", children: "> 7,000 PSI" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-alt-orange font-semibold mt-1", children: "40% Higher than Copper" })
        ] }) })
      ] }) }) })
    ] })
  ] });
};
export {
  Hero
};
