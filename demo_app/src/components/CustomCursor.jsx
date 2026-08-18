import AnimatedCursor from "react-animated-cursor";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkPointer = () => {
      setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    };

    checkPointer();
    window.addEventListener("resize", checkPointer);
    return () => window.removeEventListener("resize", checkPointer);
  }, []);

  if (isMobile) return null;

  return (
    <AnimatedCursor
      innerSize={10}
      outerSize={36}
      color="20, 184, 166"
      outerAlpha={0.1}
      innerScale={1}
      outerScale={1.5}
      clickables={[
        "a",
        'input[type="text"]',
        'input[type="email"]',
        'input[type="number"]',
        'input[type="submit"]',
        'input[type="image"]',
        "label[for]",
        "select",
        "textarea",
        "button",
        ".link",
      ]}
      innerStyle={{
        zIndex: 9999,
        border: "1.5px solid #ffffff",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.3)",
        willChange: "transform",
      }}
      outerStyle={{
        zIndex: 9998,
        border: "2px solid rgba(20, 184, 166, 0.5)",
        backgroundColor: "rgba(20, 184, 166, 0.1)",
        willChange: "transform",
      }}
    />
  );
}