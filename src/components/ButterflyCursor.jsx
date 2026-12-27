import { useEffect, useState } from "react";

export default function ButterflyCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [textInput, setTextInput] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!finePointer.matches) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const isText = Boolean(target.closest("input, textarea, select"));
        setTextInput(isText);
        setInteractive(
          !isText && Boolean(target.closest("a, button, [role='button']"))
        );
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!visible || textInput) return null;

  return (
    <div
      className={`butterfly-cursor ${interactive ? "is-interactive" : ""}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <img src="/butterfly.svg" alt="" />
    </div>
  );
}
