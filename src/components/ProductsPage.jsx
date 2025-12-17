import { jsx, jsxs } from "react/jsx-runtime";
import { FadeIn } from "./FadeIn";
import { ShieldCheck, Lock, AlertTriangle, ArrowRight, Beaker, Layers, Hammer, Disc } from "lucide-react";
import products from '../data/products.json';

const ProductsPage = () => {
  const coatings = [
    { name: "Low Carbon Steel Core", icon: Hammer, desc: "Pressure rated > 7000 PSI" },
    { name: "Diffused Nickel", icon: Beaker, desc: "Chemical bonding layer" },
    { name: "Al/Zn Alloy", icon: ShieldCheck, desc: "Sacrificial corrosion barrier" },
    { name: "Epoxy Top Coat", icon: Layers, desc: "Abrasion & element resistance" }
  ];
  return /* @__PURE__ */ jsxs("div", {
    className: "pt-24 min-h-screen bg-slate-50", children: [
    /* @__PURE__ */ jsxs("section", {
      className: "px-6 md:px-12 py-12 md:py-24 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-blue-100/50 rounded-full blur-[100px] -z-10" }),
      /* @__PURE__ */ jsx("div", {
        className: "max-w-7xl mx-auto text-center", children: /* @__PURE__ */ jsxs(FadeIn, {
          children: [
        /* @__PURE__ */ jsxs("div", {
            className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 w-fit shadow-sm mb-8", children: [
          /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-alt-orange animate-pulse" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-slate-600", children: "Engineering Grade" })
            ]
          }),
        /* @__PURE__ */ jsxs("h1", {
            className: "text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6", children: [
              "Beyond ",
          /* @__PURE__ */ jsx("span", { className: "text-alt-orange", children: "Burst Limits." })
            ]
          }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed", children: "Alt-Line tubing is engineered to withstand pressures exceeding 7,000 PSI, making it the safest choice for modern high-pressure refrigerants like R-410A, R-32, and CO2." })
          ]
        })
      })
      ]
    }),
    /* @__PURE__ */ jsx("section", {
      className: "px-6 md:px-12 py-12", children: /* @__PURE__ */ jsx("div", {
        className: "max-w-5xl mx-auto", children: /* @__PURE__ */ jsx(FadeIn, {
          delay: 200, children: /* @__PURE__ */ jsx("div", {
            className: "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl", children: /* @__PURE__ */ jsx("div", {
              className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", {
                className: "w-full text-left border-collapse min-w-[600px]", children: [
      /* @__PURE__ */ jsx("thead", {
                  children: /* @__PURE__ */ jsxs("tr", {
                    className: "border-b border-slate-100", children: [
        /* @__PURE__ */ jsx("th", { className: "p-6 text-slate-500 font-medium text-sm uppercase tracking-wider", children: "Metric" }),
        /* @__PURE__ */ jsx("th", { className: "p-6 text-slate-900 font-bold text-lg bg-slate-50 border-l border-slate-100", children: "Alt-Line Steel" }),
        /* @__PURE__ */ jsx("th", { className: "p-6 text-slate-500 font-medium border-l border-slate-100", children: "Copper Type L" })
                    ]
                  })
                }),
      /* @__PURE__ */ jsxs("tbody", {
                  className: "divide-y divide-slate-100", children: [
        /* @__PURE__ */ jsxs("tr", {
                    children: [
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-600 font-medium", children: "Cost Stability" }),
          /* @__PURE__ */ jsxs("td", {
                      className: "p-6 text-green-600 font-bold flex items-center gap-2 bg-slate-50 border-l border-slate-100", children: [
            /* @__PURE__ */ jsx(Lock, { size: 16 }),
                        " Stable / Fixed"
                      ]
                    }),
          /* @__PURE__ */ jsx("td", { className: "p-6 text-red-500 border-l border-slate-100", children: "Volatile" })
                    ]
                  }),
        /* @__PURE__ */ jsxs("tr", {
                    children: [
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-600 font-medium", children: "Burst Strength" }),
          /* @__PURE__ */ jsx("td", { className: "p-4 font-bold bg-slate-50 border-l border-slate-100", children: "> 7,000 PSI" }),
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-500 border-l border-slate-100", children: "~ 4,500 PSI" })
                    ]
                  }),
        /* @__PURE__ */ jsxs("tr", {
                    children: [
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-600 font-medium", children: "Theft Risk" }),
          /* @__PURE__ */ jsx("td", { className: "p-6 text-green-600 font-bold bg-slate-50 border-l border-slate-100", children: "Zero (No Scrap Value)" }),
          /* @__PURE__ */ jsxs("td", {
                      className: "p-6 text-red-500 flex items-center gap-2 border-l border-slate-100", children: [
            /* @__PURE__ */ jsx(AlertTriangle, { size: 16 }),
                        " High Target"
                      ]
                    })
                    ]
                  }),
        /* @__PURE__ */ jsxs("tr", {
                    children: [
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-600 font-medium", children: "Warranty" }),
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-900 font-bold bg-slate-50 border-l border-slate-100", children: "20-Year Limited" }),
          /* @__PURE__ */ jsx("td", { className: "p-6 text-slate-500 border-l border-slate-100", children: "Varies (10-50 yr)" })
                    ]
                  })
                  ]
                })
                ]
              })
            })
          })
        })
      })
    }),
    /* @__PURE__ */ jsx("section", {
      className: "px-6 md:px-12 py-24", children: /* @__PURE__ */ jsx("div", {
        className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxs(FadeIn, {
          children: [
      /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-4 mb-12", children: [
        /* @__PURE__ */ jsx("div", { className: "p-3 bg-alt-orange/10 rounded-xl text-alt-orange border border-alt-orange/20", children: /* @__PURE__ */ jsx(Disc, { size: 24 }) }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl font-display font-bold text-slate-900", children: "Protective Layer Technology" })
            ]
          }),
      /* @__PURE__ */ jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-4 gap-6", children: coatings.map((tech, i) => /* @__PURE__ */ jsxs("div", {
              className: "p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-alt-orange/30 transition-all group", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-alt-orange group-hover:text-white transition-colors text-slate-500", children: /* @__PURE__ */ jsx(tech.icon, { size: 24 }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-slate-900 mb-2", children: tech.name }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500", children: tech.desc })
              ]
            }, i))
          })
          ]
        })
      })
    }),
    /* @__PURE__ */ jsx("section", {
      className: "px-6 md:px-12 pb-24", children: /* @__PURE__ */ jsxs("div", {
        className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsx(FadeIn, { children: /* @__PURE__ */ jsx("h2", { className: "text-3xl font-display font-bold text-slate-900 mb-8", children: "Product Catalog" }) }),
      /* @__PURE__ */ jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8", children: products.map((product) => /* @__PURE__ */ jsx(FadeIn, {
            className: "h-full", children: /* @__PURE__ */ jsxs("div", {
              className: "h-full flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group", children: [
        /* @__PURE__ */ jsxs("div", {
                className: "h-48 overflow-hidden relative", children: [
          /* @__PURE__ */ jsx("img", { src: product.image, alt: product.name, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" }),
          /* @__PURE__ */ jsx("div", { className: "absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 border border-slate-200 shadow-sm", children: "Specs Available" })
                ]
              }),
        /* @__PURE__ */ jsxs("div", {
                className: "p-6 flex-1 flex flex-col", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-slate-900 mb-2", children: product.name }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500 mb-6 flex-1 leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 mb-6", children: product.specs.map((spec, idx) => /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-alt-orange bg-alt-orange/10 px-2 py-1 rounded border border-alt-orange/20", children: spec }, idx)) }),
          /* @__PURE__ */ jsxs("button", {
                  className: "w-full py-3 rounded-xl bg-slate-50 text-slate-900 font-bold text-sm hover:bg-slate-100 border border-slate-200 transition-colors flex items-center justify-center gap-2", children: [
                    "Find Distributor ",
            /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
                  ]
                })
                ]
              })
              ]
            })
          }, product.id))
        })
        ]
      })
    })
    ]
  });
};
export {
  ProductsPage
};
