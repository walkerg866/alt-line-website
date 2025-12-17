import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import { Send, X, Bot, Sparkles, Loader2 } from "lucide-react";
import { generateTechnicalResponse } from "../services/geminiService";
const AiAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "model",
      text: "Hello. I am the Alt-Line Technical Assistant. Ask me about steel grades, pressure ratings, or distributor locations.",
      timestamp: /* @__PURE__ */ new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);
  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", text: input, timestamp: /* @__PURE__ */ new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    const responseText = await generateTechnicalResponse(input);
    setMessages((prev) => [...prev, {
      role: "model",
      text: responseText,
      timestamp: /* @__PURE__ */ new Date()
    }]);
    setLoading(false);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setIsOpen(true),
        className: `fixed bottom-8 right-8 z-40 bg-alt-navy text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 ${isOpen ? "hidden" : "flex"}`,
        children: /* @__PURE__ */ jsx(Sparkles, { size: 24 })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: `fixed bottom-8 right-8 z-50 w-[90vw] md:w-[400px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col transition-all duration-500 origin-bottom-right ${isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-90 opacity-0 translate-y-10 pointer-events-none"}`, style: { height: "600px", maxHeight: "80vh" }, children: [
      /* @__PURE__ */ jsxs("div", { className: "p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-3xl", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-alt-orange to-red-500 rounded-full flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsx(Bot, { className: "text-white", size: 20 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-bold text-alt-navy", children: "Technical AI" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Powered by Gemini 2.5" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { onClick: () => setIsOpen(false), className: "text-slate-400 hover:text-alt-navy", children: /* @__PURE__ */ jsx(X, { size: 20 }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-y-auto p-6 space-y-4 bg-white", ref: scrollRef, children: [
        messages.map((msg, idx) => /* @__PURE__ */ jsx("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ jsx("div", { className: `max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === "user" ? "bg-alt-navy text-white rounded-br-none" : "bg-slate-100 text-slate-800 rounded-bl-none"}`, children: msg.text }) }, idx)),
        loading && /* @__PURE__ */ jsx("div", { className: "flex justify-start", children: /* @__PURE__ */ jsxs("div", { className: "bg-slate-100 p-4 rounded-2xl rounded-bl-none flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Loader2, { className: "animate-spin text-slate-400", size: 16 }),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-slate-400", children: "Analyzing specs..." })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "p-4 border-t border-slate-100 bg-white rounded-b-3xl", children: /* @__PURE__ */ jsxs("div", { className: "relative flex items-center", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: handleKeyDown,
            placeholder: "Ask about specs, grades, or logistics...",
            className: "w-full bg-slate-50 border border-slate-200 rounded-full py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-alt-orange/20 focus:border-alt-orange transition-all text-sm"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: handleSend,
            disabled: loading || !input.trim(),
            className: "absolute right-2 p-2 bg-alt-navy text-white rounded-full hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
            children: /* @__PURE__ */ jsx(Send, { size: 16 })
          }
        )
      ] }) })
    ] })
  ] });
};
export {
  AiAssistant
};
