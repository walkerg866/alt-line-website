import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { BadgeCheck, Star } from "lucide-react";
const Testimonials = () => {
  const reviews = [
    {
      name: "Mike Stevenson",
      company: "Stevenson HVAC & Plumbing",
      quote: "I've been in this trade for 30 years. Copper prices were killing my bids. Alt-Line lets me stay competitive without sacrificing quality. The bending tool is a game changer.",
      rating: 5
    },
    {
      name: "Sarah Jenkins",
      company: "Premier Air Solutions",
      quote: "My guys were skeptical about steel. After one job, they realized it handles just like copper but feels sturdier. Zero leaks on our first 50-unit install.",
      rating: 5
    },
    {
      name: "Robert Chen",
      company: "Urban Climate Control",
      quote: "The price stability is what sold me. I can quote jobs 3 months out without worrying if materials will bankrupt me. It's the only smart business move right now.",
      rating: 5
    }
  ];
  return /* @__PURE__ */ jsx("section", { className: "py-24 px-6 md:px-12 bg-slate-50", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsx(FadeIn, { children: /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-display font-bold text-alt-navy mb-4", children: "Trusted by the Trades." }),
      /* @__PURE__ */ jsx("p", { className: "text-slate-500", children: "Real verified feedback from contractors using Alt-Line in the field." })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: reviews.map((review, i) => /* @__PURE__ */ jsx(FadeIn, { delay: i * 100, children: /* @__PURE__ */ jsxs("div", { className: "bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col", children: [
      /* @__PURE__ */ jsx("div", { className: "flex gap-1 mb-6", children: [...Array(review.rating)].map((_, r) => /* @__PURE__ */ jsx(Star, { size: 16, className: "text-alt-orange fill-alt-orange" }, r)) }),
      /* @__PURE__ */ jsxs("blockquote", { className: "text-slate-600 leading-relaxed mb-8 flex-1", children: [
        '"',
        review.quote,
        '"'
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "border-t border-slate-100 pt-6 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-bold text-alt-navy text-sm", children: review.name }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 font-semibold", children: review.company })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100", children: [
          /* @__PURE__ */ jsx(BadgeCheck, { size: 14 }),
          /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold uppercase tracking-wide", children: "Verified Pro" })
        ] })
      ] })
    ] }) }, i)) })
  ] }) });
};
export {
  Testimonials
};
