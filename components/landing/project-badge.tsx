import type { CSSProperties } from "react";

interface BadgeProps {
  text: string;
}

const BLACK = "#4A4A4A"; // text + corner handle border
const FRAME = "#C4C4C4"; // frame line
const HANDLE_FILL = "#E4E4E4"; // inside of corner handles 

const handle: CSSProperties = {
  position: "absolute",
  width: 8,
  height: 8,
  boxSizing: "border-box",
  border: `2px solid ${BLACK}`,
  background: HANDLE_FILL,
  boxShadow: "0 0 6px rgba(67, 114, 245, 0.05)",
};

const corners: CSSProperties[] = [
  { top: -5, left: -5 },
  { top: -5, right: -5 },
  { bottom: -5, left: -5 },
  { bottom: -5, right: -5 },
];

export default function Badge({ text }: BadgeProps) {
  return (
    <span className="dark:text-white *:text-black"
      style={{
        position: "relative",
        display: "inline-block",
        boxSizing: "border-box",
        height: 25,
        padding: "0 8px",
        border: `2px solid ${FRAME}`,
        fontSize: 16,
        lineHeight: "19px",
        whiteSpace: "nowrap",
        userSelect: "none",
      }}>
      {text}
      {corners.map((pos, i) => (
        <span key={i} aria-hidden style={{ ...handle, ...pos }} />
      ))}
    </span>
  );
}
