import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { FadeIn } from "./FadeIn";
import { Search, Phone, Navigation, CheckCircle, Truck, ArrowRight, Map as MapIcon, Loader2 } from "lucide-react";
const DistributorsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const distributors = [
    {
      id: 1,
      name: "Jackson Supply",
      city: "Toronto, ON",
      address: "8800 Industrial Blvd, Unit 4",
      phone: "(416) 555-0192",
      status: "In Stock",
      distance: "2.4 mi"
    },
    {
      id: 2,
      name: "Madden HVAC Supply",
      city: "Houston, TX",
      address: "2200 Energy Corridor Dr",
      phone: "(713) 555-3821",
      status: "In Stock",
      distance: "12.1 mi"
    },
    {
      id: 3,
      name: "Ferguson HVAC",
      city: "Orlando, FL",
      address: "4500 Orange Blossom Trl",
      phone: "(407) 555-7782",
      status: "Low Stock",
      distance: "15.8 mi"
    },
    {
      id: 4,
      name: "United Refrigeration",
      city: "Chicago, IL",
      address: "1100 W Randolph St",
      phone: "(312) 555-9981",
      status: "In Stock",
      distance: "8.3 mi"
    },
    {
      id: 5,
      name: "Johnstone Supply",
      city: "Los Angeles, CA",
      address: "7700 S Alameda St",
      phone: "(323) 555-1102",
      status: "In Stock",
      distance: "5.6 mi"
    }
  ];
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 800);
  };
  return /* @__PURE__ */ jsxs("div", { className: "pt-24 min-h-screen bg-slate-50", children: [
    /* @__PURE__ */ jsx("section", { className: "px-6 md:px-12 py-12", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxs(FadeIn, { children: [
      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 w-fit shadow-sm mb-6", children: [
        /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-alt-orange animate-pulse" }),
        /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-slate-600", children: "National Network" })
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6", children: [
        "Find Alt-Line ",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "text-alt-orange", children: "Near You." })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "px-6 md:px-12 pb-24", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 h-[800px] lg:h-[700px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 flex flex-col h-full gap-6", children: [
        /* @__PURE__ */ jsx(FadeIn, { delay: 100, children: /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-alt-orange/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" }),
          /* @__PURE__ */ jsxs("div", { className: "relative flex items-center bg-white border border-slate-200 rounded-full overflow-hidden shadow-md focus-within:ring-2 focus-within:ring-alt-orange/20 transition-all", children: [
            /* @__PURE__ */ jsx(Search, { className: "ml-5 text-slate-400", size: 20 }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                placeholder: "Enter Zip Code or City...",
                className: "w-full bg-transparent border-none text-slate-900 px-4 py-4 focus:outline-none placeholder:text-slate-400 font-medium",
                value: searchTerm,
                onChange: handleSearch
              }
            ),
            isSearching && /* @__PURE__ */ jsx(Loader2, { className: "mr-5 text-alt-orange animate-spin", size: 20 })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-hide", children: distributors.map((dist, i) => /* @__PURE__ */ jsx(FadeIn, { delay: 150 + i * 50, children: /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 p-6 rounded-2xl hover:shadow-lg hover:border-alt-orange/30 transition-all group cursor-pointer relative overflow-hidden", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start mb-2", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-slate-900", children: dist.name }),
            /* @__PURE__ */ jsxs("span", { className: `text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border flex items-center gap-1 ${dist.status === "In Stock" ? "bg-green-50 text-green-600 border-green-200" : "bg-yellow-50 text-yellow-600 border-yellow-200"}`, children: [
              dist.status === "In Stock" ? /* @__PURE__ */ jsx(CheckCircle, { size: 10 }) : /* @__PURE__ */ jsx(Truck, { size: 10 }),
              dist.status
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-alt-orange text-sm font-medium mb-1", children: dist.city }),
          /* @__PURE__ */ jsx("p", { className: "text-slate-500 text-sm mb-6", children: dist.address }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxs("button", { className: "flex-1 bg-slate-900 text-white py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsx(Phone, { size: 14 }),
              " Call"
            ] }),
            /* @__PURE__ */ jsxs("button", { className: "flex-1 bg-white text-slate-700 border border-slate-200 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsx(Navigation, { size: 14 }),
              " Directions"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "absolute top-6 right-6 text-slate-400 text-xs font-mono", children: dist.distance })
        ] }) }, dist.id)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-7 h-full", children: /* @__PURE__ */ jsx(FadeIn, { delay: 200, className: "h-full", children: /* @__PURE__ */ jsxs("div", { className: "w-full h-full bg-slate-100 rounded-[2.5rem] border border-slate-200 relative overflow-hidden shadow-inner group", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-multiply" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "w-64 h-64 border border-alt-orange/20 rounded-full animate-ping opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ jsx("div", { className: "w-48 h-48 border border-alt-orange/30 rounded-full animate-ping opacity-30 animation-delay-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ jsxs("div", { className: "bg-white/90 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200 flex items-center gap-3 shadow-xl z-10", children: [
            /* @__PURE__ */ jsx(Loader2, { className: "animate-spin text-alt-orange", size: 20 }),
            /* @__PURE__ */ jsx("span", { className: "text-slate-900 font-mono text-sm", children: "Scanning Area..." })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "absolute top-1/4 left-1/3 group/pin hover:z-20", children: [
          /* @__PURE__ */ jsx("div", { className: "w-4 h-4 bg-alt-orange rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform" }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap pointer-events-none", children: "Jackson Supply" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-1/3 right-1/4 group/pin hover:z-20", children: [
          /* @__PURE__ */ jsx("div", { className: "w-4 h-4 bg-alt-orange rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform" }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap pointer-events-none", children: "United Refrigeration" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-6 right-6 bg-white/80 backdrop-blur-md px-4 py-2 rounded-lg text-xs text-slate-600 border border-slate-200 flex items-center gap-2 shadow-sm", children: [
          /* @__PURE__ */ jsx(MapIcon, { size: 12 }),
          " Interactive Map"
        ] })
      ] }) }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "px-6 md:px-12 pb-12", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsx(FadeIn, { delay: 300, children: /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-[400px] h-[400px] bg-alt-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" }),
      /* @__PURE__ */ jsxs("div", { className: "relative z-10 max-w-2xl", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-4 text-alt-orange font-bold text-sm uppercase tracking-wider", children: [
          /* @__PURE__ */ jsx(Truck, { size: 16 }),
          " Partner Program"
        ] }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4", children: "Become a Stocking Distributor." }),
        /* @__PURE__ */ jsx("p", { className: "text-slate-600 text-lg", children: "Join the fastest growing network in HVAC. Exclusive territories available for qualified supply houses. High margin, zero scrap risk inventory." })
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "relative z-10 bg-alt-orange hover:bg-alt-orange-hover text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-orange-500/20 transition-all hover:scale-105 flex items-center gap-2 whitespace-nowrap", children: [
        "Apply Now ",
        /* @__PURE__ */ jsx(ArrowRight, { size: 20 })
      ] })
    ] }) }) }) })
  ] });
};
export {
  DistributorsPage
};
