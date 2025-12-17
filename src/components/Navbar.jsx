import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, GraduationCap } from "lucide-react";
const Navbar = ({ onNavigate, currentPage = "home" }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleNav = (page, e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
      setMobileMenuOpen(false);
      window.scrollTo(0, 0);
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "nav",
      {
        className: `fixed top-4 left-4 right-4 md:left-8 md:right-8 z-50 transition-all duration-500 rounded-full px-6 py-4 flex items-center justify-between border ${scrolled || mobileMenuOpen ? "bg-white/90 backdrop-blur-xl border-slate-200 shadow-sm" : "bg-white/50 backdrop-blur-md border-white/50 shadow-sm"}`,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 cursor-pointer", onClick: (e) => handleNav("home", e), children: [
            /* @__PURE__ */ jsx("div", { className: "w-8 h-8 bg-alt-orange rounded-lg flex items-center justify-center", children: /* @__PURE__ */ jsx("span", { className: "text-white font-bold text-lg", children: "A" }) }),
            /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-xl tracking-tight text-slate-900", children: "Alt-Line" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center gap-8", children: [
            /* @__PURE__ */ jsx("a", { href: "#", onClick: (e) => handleNav("products", e), className: `text-sm font-medium transition-colors ${currentPage === "products" ? "text-alt-orange" : "text-slate-600 hover:text-slate-900"}`, children: "Products" }),
            /* @__PURE__ */ jsxs("a", { href: "#", onClick: (e) => handleNav("academy", e), className: `text-sm font-medium transition-colors flex items-center gap-2 group ${currentPage === "academy" ? "text-alt-orange" : "text-slate-600 hover:text-slate-900"}`, children: [
              /* @__PURE__ */ jsx("div", { className: `p-1 rounded-md transition-colors ${currentPage === "academy" ? "bg-alt-orange/20" : "bg-alt-orange/10 group-hover:bg-alt-orange/20"}`, children: /* @__PURE__ */ jsx(GraduationCap, { size: 16, className: "text-alt-orange" }) }),
              "Academy"
            ] }),
            /* @__PURE__ */ jsx("a", { href: "#", onClick: (e) => handleNav("applications", e), className: `text-sm font-medium transition-colors ${currentPage === "applications" ? "text-alt-orange" : "text-slate-600 hover:text-slate-900"}`, children: "Applications" }),
            /* @__PURE__ */ jsx("a", { href: "#", onClick: (e) => handleNav("distributors", e), className: `text-sm font-medium transition-colors ${currentPage === "distributors" ? "text-alt-orange" : "text-slate-600 hover:text-slate-900"}`, children: "Distributors" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center gap-4", children: [
            /* @__PURE__ */ jsx("button", { className: "text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors", children: "Login" }),
            /* @__PURE__ */ jsxs("button", { className: "bg-alt-orange hover:bg-alt-orange-hover text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20 group", children: [
              "Get Quote ",
              /* @__PURE__ */ jsx(ArrowRight, { size: 16, className: "group-hover:translate-x-0.5 transition-transform" })
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "md:hidden text-slate-900",
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              children: mobileMenuOpen ? /* @__PURE__ */ jsx(X, { size: 24 }) : /* @__PURE__ */ jsx(Menu, { size: 24 })
            }
          )
        ]
      }
    ),
    mobileMenuOpen && /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-24 px-6 md:hidden animate-fade-in-up", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-6 text-lg font-medium text-slate-900", children: [
      /* @__PURE__ */ jsx("a", { href: "#", onClick: (e) => handleNav("products", e), className: `border-b border-slate-100 pb-4 ${currentPage === "products" ? "text-alt-orange" : ""}`, children: "Products" }),
      /* @__PURE__ */ jsxs("a", { href: "#", onClick: (e) => handleNav("academy", e), className: `border-b border-slate-100 pb-4 flex items-center gap-2 font-bold ${currentPage === "academy" ? "text-alt-orange" : ""}`, children: [
        /* @__PURE__ */ jsx(GraduationCap, { size: 20 }),
        " Academy (Training)"
      ] }),
      /* @__PURE__ */ jsx("a", { href: "#", onClick: (e) => handleNav("applications", e), className: `border-b border-slate-100 pb-4 ${currentPage === "applications" ? "text-alt-orange" : ""}`, children: "Applications" }),
      /* @__PURE__ */ jsx("a", { href: "#", onClick: (e) => handleNav("distributors", e), className: `border-b border-slate-100 pb-4 ${currentPage === "distributors" ? "text-alt-orange" : ""}`, children: "Distributors" }),
      /* @__PURE__ */ jsx("button", { className: "bg-alt-orange text-white w-full py-3 rounded-xl mt-4 font-bold shadow-lg shadow-orange-500/20", children: "Get Quote" })
    ] }) })
  ] });
};
export {
  Navbar
};
