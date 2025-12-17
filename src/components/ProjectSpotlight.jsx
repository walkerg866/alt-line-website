import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { MapPin, DollarSign, Building2 } from "lucide-react";
const ProjectSpotlight = () => {
  return /* @__PURE__ */ jsx("section", { className: "py-12 px-6 md:px-12 bg-slate-50", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsx(FadeIn, { children: /* @__PURE__ */ jsxs("div", { className: "relative rounded-[3rem] overflow-hidden bg-alt-navy min-h-[500px] flex flex-col md:flex-row shadow-2xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "w-full md:w-3/5 relative min-h-[300px]", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-8 left-8 z-20 bg-alt-orange text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg", children: "JOB SITE OF THE MONTH" }),
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=2000&auto=format&fit=crop",
          alt: "Large hotel construction site",
          className: "absolute inset-0 w-full h-full object-cover opacity-90"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-alt-navy/80 to-transparent md:hidden" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "w-full md:w-2/5 p-10 md:p-16 flex flex-col justify-center text-white relative z-10 bg-alt-navy", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-slate-400 text-sm mb-4 font-semibold uppercase tracking-wider", children: [
        /* @__PURE__ */ jsx(Building2, { size: 16 }),
        " Hospitality Retrofit"
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "text-3xl md:text-4xl font-display font-bold mb-6", children: "Grand Meridian Renovation" }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(MapPin, { className: "text-alt-orange", size: 20 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400", children: "Location" }),
            /* @__PURE__ */ jsx("p", { className: "font-semibold text-lg", children: "Austin, Texas" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(DollarSign, { className: "text-green-400", size: 20 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400", children: "Material Savings" }),
            /* @__PURE__ */ jsx("p", { className: "font-bold text-2xl text-green-400", children: "$28,500" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Compared to Copper Type L" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("blockquote", { className: "mt-8 pt-8 border-t border-white/10 text-slate-300 italic text-sm leading-relaxed", children: `"We were hesitant to switch from copper on a project this size. Alt-Line's consistency made the install faster, and the savings paid for our labor."` }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold", children: "JD" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-bold", children: "Jason Davis" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Lead Project Manager, Davis Mechanical" })
        ] })
      ] })
    ] })
  ] }) }) }) });
};
export {
  ProjectSpotlight
};
