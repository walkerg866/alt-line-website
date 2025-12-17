import { jsx, jsxs } from "react/jsx-runtime";
import React from "react";
import { FadeIn } from "./FadeIn";
import { Home, Building2, Wind, Factory, Quote, TrendingUp, ShieldAlert, ArrowRight } from "lucide-react";
const ApplicationsPage = () => {
  const applications = [
    {
      id: "residential",
      title: "Residential Retrofits",
      subtitle: "Profit Margins",
      description: "Stop losing bids due to fluctuating copper prices. Alt-Line allows you to lock in lower material costs for standard 14 SEER2 change-outs, instantly increasing your margin per job by 15-20%.",
      icon: Home,
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
      stats: "Avg. Savings: $400/job",
      colSpan: "lg:col-span-1"
    },
    {
      id: "commercial",
      title: "Commercial Rooftops",
      subtitle: "Theft Prevention",
      description: "Rooftop units are prime targets for copper thieves. Alt-Line has zero scrap value, making it completely immune to theft. Secure your customer's asset and avoid costly downtime and insurance claims.",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
      stats: "Theft Risk: 0%",
      colSpan: "lg:col-span-2"
    },
    {
      id: "minisplit",
      title: "Ductless Mini-Splits",
      subtitle: "Ease of Use",
      description: "Our pre-insulated coils are engineered for the tight bends required in mini-split installations. The steel core provides superior rigidity, preventing kinks even without a bending tool in tight spaces.",
      icon: Wind,
      image: "https://images.unsplash.com/photo-1599557930962-d249d3209581?q=80&w=800&auto=format&fit=crop",
      stats: "Kink Resistant",
      colSpan: "lg:col-span-1"
    },
    {
      id: "industrial",
      title: "Industrial Refrigeration",
      subtitle: "High Pressure",
      description: "Compatible with high-pressure refrigerants including CO2 and Ammonia systems. The epoxy top-coat resists corrosive industrial environments better than bare copper.",
      icon: Factory,
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop",
      stats: ">7000 PSI Rating",
      colSpan: "lg:col-span-1"
    }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "pt-24 min-h-screen bg-slate-50", children: [
    /* @__PURE__ */ jsxs("section", { className: "px-6 md:px-12 py-12 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] -z-10" }),
      /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxs(FadeIn, { children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 w-fit shadow-sm mb-6", children: [
          /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-blue-500 animate-pulse" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-slate-600", children: "Field Proven" })
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6", children: [
          "Built for Every ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600", children: "Environment." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-slate-600 max-w-2xl leading-relaxed", children: "From secure commercial rooftops to tight residential retrofits, Alt-Line is engineered to outperform copper in the most demanding HVAC scenarios." })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "px-6 md:px-12 pb-24", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-auto", children: applications.map((app, index) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
      index === 1 && /* @__PURE__ */ jsx(FadeIn, { delay: 150, className: "lg:col-span-1", children: /* @__PURE__ */ jsxs("div", { className: "h-full bg-alt-orange p-8 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between shadow-lg shadow-orange-500/20 group hover:scale-[1.02] transition-transform duration-300", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 p-8 opacity-20", children: /* @__PURE__ */ jsx(Quote, { size: 80, className: "text-white rotate-180" }) }),
        /* @__PURE__ */ jsxs("div", { className: "relative z-10", children: [
          /* @__PURE__ */ jsx("div", { className: "flex gap-1 mb-4", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsx("div", { className: "w-2 h-2 bg-white rounded-full" }, s)) }),
          /* @__PURE__ */ jsx("blockquote", { className: "text-white text-xl font-bold leading-snug mb-6", children: '"We saved over $15,000 on a single school district project just by switching the rooftop units to Alt-Line. The security against theft was just a bonus."' })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-bold border border-white/30", children: "DK" }),
          /* @__PURE__ */ jsxs("div", { className: "text-white/80 text-sm", children: [
            /* @__PURE__ */ jsx("p", { className: "font-bold text-white", children: "Dan Kowalski" }),
            /* @__PURE__ */ jsx("p", { children: "Kowalski Mechanical" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(FadeIn, { delay: index * 100, className: app.colSpan, children: /* @__PURE__ */ jsxs("div", { className: `group relative h-full min-h-[320px] rounded-[2.5rem] overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col ${app.id === "commercial" ? "bg-slate-900" : "bg-white border border-slate-200"}`, children: [
        app.id === "commercial" && /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
          /* @__PURE__ */ jsx("img", { src: app.image, alt: app.title, className: "w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-8 flex flex-col h-full", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start mb-6", children: [
            /* @__PURE__ */ jsx("div", { className: `w-14 h-14 rounded-2xl flex items-center justify-center border ${app.id === "commercial" ? "bg-red-500/20 text-red-400 border-red-500/30 backdrop-blur-md" : "bg-slate-50 text-slate-500 border-slate-100 group-hover:bg-alt-orange group-hover:text-white group-hover:border-alt-orange transition-colors"}`, children: /* @__PURE__ */ jsx(app.icon, { size: 28 }) }),
            /* @__PURE__ */ jsxs("div", { className: `px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-2 ${app.id === "residential" ? "bg-green-50 text-green-600 border-green-200" : app.id === "commercial" ? "bg-red-500/20 text-red-400 border-red-500/30 backdrop-blur-md" : "bg-slate-50 text-slate-500 border-slate-200"}`, children: [
              app.id === "residential" && /* @__PURE__ */ jsx(TrendingUp, { size: 12 }),
              app.id === "commercial" && /* @__PURE__ */ jsx(ShieldAlert, { size: 12 }),
              app.stats
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-auto", children: [
            /* @__PURE__ */ jsx("h3", { className: `text-xl font-medium mb-1 ${app.id === "commercial" ? "text-slate-300" : "text-slate-500"}`, children: app.subtitle }),
            /* @__PURE__ */ jsx("h2", { className: `text-2xl md:text-3xl font-display font-bold mb-4 ${app.id === "commercial" ? "text-white" : "text-slate-900"}`, children: app.title }),
            /* @__PURE__ */ jsx("p", { className: `text-sm leading-relaxed mb-6 ${app.id === "commercial" ? "text-slate-300 max-w-xl" : "text-slate-600"}`, children: app.description }),
            /* @__PURE__ */ jsxs("button", { className: `flex items-center gap-2 text-sm font-bold group/btn ${app.id === "commercial" ? "text-white" : "text-slate-900"}`, children: [
              /* @__PURE__ */ jsx("span", { className: `border-b pb-0.5 transition-colors ${app.id === "commercial" ? "border-alt-orange group-hover/btn:border-white" : "border-alt-orange group-hover/btn:border-slate-900"}`, children: "View Case Study" }),
              /* @__PURE__ */ jsx(ArrowRight, { size: 16, className: `transition-colors group-hover/btn:translate-x-1 ${app.id === "commercial" ? "text-alt-orange group-hover/btn:text-white" : "text-alt-orange group-hover/btn:text-slate-900"}` })
            ] })
          ] })
        ] })
      ] }) })
    ] }, app.id)) }) })
  ] });
};
export {
  ApplicationsPage
};
