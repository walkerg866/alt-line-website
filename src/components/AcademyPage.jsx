import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { Play, Clock, Download, FileText, Award, Lock } from "lucide-react";
const AcademyPage = () => {
  const videos = [
    {
      id: 1,
      title: "Bending Basics: Zero Kinks",
      duration: "4:15",
      level: "Beginner",
      thumbnail: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Cutting & Deburring Standards",
      duration: "3:45",
      level: "Beginner",
      thumbnail: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Press Fittings vs. Compression",
      duration: "6:30",
      level: "Intermediate",
      thumbnail: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Brazing Steel: Heat Control",
      duration: "8:20",
      level: "Advanced",
      thumbnail: "https://images.unsplash.com/photo-1535970793554-44c1423a8d98?q=80&w=800&auto=format&fit=crop"
    }
  ];
  const resources = [
    { title: "Installation Manual v2.4", size: "4.2 MB" },
    { title: "Technical Data Sheet", size: "1.8 MB" },
    { title: "20-Year Warranty Spec", size: "2.1 MB" },
    { title: "Engineering Submittal", size: "3.5 MB" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "pt-24 min-h-screen bg-slate-50", children: [
    /* @__PURE__ */ jsxs("section", { className: "px-6 md:px-12 py-12 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-[100px] -z-10" }),
      /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxs(FadeIn, { children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 w-fit shadow-sm mb-6", children: [
          /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-green-500 animate-pulse" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-slate-600", children: "Training Portal" })
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6", children: [
          "Become a Certified ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-alt-orange", children: "Alt-Line Installer." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-slate-600 max-w-2xl leading-relaxed", children: 'Master the techniques of high-pressure steel tubing. Complete the modules below to earn your "Verified Pro" badge and unlock exclusive distributor pricing.' })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "px-6 md:px-12 pb-24", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxs(FadeIn, { delay: 200, children: [
        /* @__PURE__ */ jsxs("h2", { className: "text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("span", { className: "w-8 h-8 rounded-lg bg-alt-orange flex items-center justify-center text-white text-sm font-bold", children: "1" }),
          "Training Modules"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: videos.map((video) => /* @__PURE__ */ jsxs("div", { className: "group relative bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative h-48 overflow-hidden", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: video.thumbnail,
                alt: video.title,
                className: "w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center border border-white group-hover:scale-110 group-hover:bg-alt-orange group-hover:border-alt-orange transition-all duration-300 shadow-lg", children: /* @__PURE__ */ jsx(Play, { fill: "currentColor", className: "text-alt-orange group-hover:text-white ml-1 transition-colors", size: 20 }) }) }),
            /* @__PURE__ */ jsxs("div", { className: "absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md text-xs font-bold text-slate-800 flex items-center gap-1 border border-slate-200 shadow-sm", children: [
              /* @__PURE__ */ jsx(Clock, { size: 12 }),
              " ",
              video.duration
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
            /* @__PURE__ */ jsx("div", { className: "flex justify-between items-start mb-2", children: /* @__PURE__ */ jsx("span", { className: `text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border ${video.level === "Beginner" ? "bg-green-50 text-green-600 border-green-200" : video.level === "Intermediate" ? "bg-blue-50 text-blue-600 border-blue-200" : "bg-orange-50 text-alt-orange border-orange-200"}`, children: video.level }) }),
            /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-slate-900 mb-1 group-hover:text-alt-orange transition-colors", children: video.title }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: "Learn the essential skills for a leak-free install." })
          ] })
        ] }, video.id)) })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxs(FadeIn, { delay: 300, children: [
          /* @__PURE__ */ jsxs("h2", { className: "text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("span", { className: "w-8 h-8 rounded-lg bg-alt-orange flex items-center justify-center text-white text-sm font-bold", children: "2" }),
            "Your Certification"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 p-8 rounded-[2.5rem] text-center relative overflow-hidden group shadow-lg", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex flex-col items-center", children: [
              /* @__PURE__ */ jsx("div", { className: "w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100 shadow-inner group-hover:shadow-lg transition-shadow duration-500", children: /* @__PURE__ */ jsx(Award, { size: 48, className: "text-slate-400 group-hover:text-alt-orange transition-colors duration-500" }) }),
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-slate-900 mb-2", children: "Verified Pro Status" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500 mb-6", children: "Watch all modules to unlock your badge and appear in our installer network." }),
              /* @__PURE__ */ jsx("div", { className: "w-full bg-slate-100 h-2 rounded-full mb-2 overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "w-[15%] h-full bg-alt-orange" }) }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between w-full text-xs font-bold text-slate-400 uppercase tracking-wide", children: [
                /* @__PURE__ */ jsx("span", { children: "Progress" }),
                /* @__PURE__ */ jsx("span", { children: "15%" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100", children: [
                /* @__PURE__ */ jsx(Lock, { size: 12 }),
                " Badge Locked"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(FadeIn, { delay: 400, children: /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 p-6 rounded-3xl shadow-sm", children: [
          /* @__PURE__ */ jsxs("h3", { className: "text-lg font-bold text-slate-900 mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileText, { size: 18, className: "text-alt-orange" }),
            " Resources"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: resources.map((res, idx) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer border border-transparent hover:border-slate-100", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:text-alt-orange transition-colors", children: /* @__PURE__ */ jsx(FileText, { size: 14 }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-slate-700 group-hover:text-alt-orange transition-colors", children: res.title }),
                /* @__PURE__ */ jsxs("p", { className: "text-xs text-slate-500", children: [
                  res.size,
                  " \u2022 PDF"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx(Download, { size: 16, className: "text-slate-300 group-hover:text-slate-600 transition-colors" })
          ] }, idx)) })
        ] }) })
      ] })
    ] }) })
  ] });
};
export {
  AcademyPage
};
