import { jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    }, { threshold: 0.1 });
    const current = domRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);
  const style = {
    transitionDelay: `${delay}ms`
  };
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: domRef,
      className: `transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"} ${className}`,
      style,
      children
    }
  );
};
export {
  FadeIn
};
