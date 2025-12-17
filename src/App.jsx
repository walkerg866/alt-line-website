import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StockTicker } from "./components/StockTicker";
import { ProfitSection } from "./components/ProfitSection";
import { ProjectSpotlight } from "./components/ProjectSpotlight";
import { MiniSplitFeature } from "./components/MiniSplitFeature";
import { Comparison } from "./components/Comparison";
import { Testimonials } from "./components/Testimonials";
import { BentoGrid } from "./components/BentoGrid";
import { Trust } from "./components/Trust";
import { AiAssistant } from "./components/AiAssistant";
import { Footer } from "./components/Footer";
import { ProductsPage } from "./components/ProductsPage";
import { AcademyPage } from "./components/AcademyPage";
import { ApplicationsPage } from "./components/ApplicationsPage";
import { DistributorsPage } from "./components/DistributorsPage";
function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const renderContent = () => {
    switch (currentPage) {
      case "products":
        return /* @__PURE__ */ jsx(ProductsPage, {});
      case "academy":
        return /* @__PURE__ */ jsx(AcademyPage, {});
      case "applications":
        return /* @__PURE__ */ jsx(ApplicationsPage, {});
      case "distributors":
        return /* @__PURE__ */ jsx(DistributorsPage, {});
      case "home":
      default:
        return /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Hero, {}),
          /* @__PURE__ */ jsx(StockTicker, {}),
          /* @__PURE__ */ jsx(ProfitSection, {}),
          /* @__PURE__ */ jsx(ProjectSpotlight, {}),
          /* @__PURE__ */ jsx(Comparison, {}),
          /* @__PURE__ */ jsx(MiniSplitFeature, {}),
          /* @__PURE__ */ jsx(BentoGrid, {}),
          /* @__PURE__ */ jsx(Testimonials, {}),
          /* @__PURE__ */ jsx(Trust, {}),
          /* @__PURE__ */ jsx("section", { className: "py-24 px-6 md:px-12 bg-slate-50", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto bg-gradient-to-br from-alt-orange to-red-600 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-orange-500/30 border border-white/20", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10", children: [
              /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-6xl font-display font-bold text-white mb-6", children: "Ready to make the switch?" }),
              /* @__PURE__ */ jsx("p", { className: "text-white/80 text-xl max-w-2xl mx-auto mb-10", children: "Join the thousands of contractors saving money and securing their jobsites with Alt-Line." }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row justify-center gap-4", children: [
                /* @__PURE__ */ jsx("button", { onClick: () => setCurrentPage("distributors"), className: "bg-white text-alt-orange hover:bg-slate-100 px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 shadow-lg", children: "Find a Distributor" }),
                /* @__PURE__ */ jsx("button", { className: "bg-black/20 hover:bg-black/30 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg backdrop-blur-md transition-colors", children: "Contact Sales" })
              ] })
            ] })
          ] }) })
        ] });
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen bg-slate-50 overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(Navbar, { onNavigate: setCurrentPage, currentPage }),
    /* @__PURE__ */ jsx("main", { children: renderContent() }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(AiAssistant, {})
  ] });
}
var App_default = App;
export {
  App_default as default
};
