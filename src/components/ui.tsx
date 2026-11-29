import type { CSSProperties, ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

type Tone = "navy" | "amber" | "ocean" | "sky" | "white";

/** Small uppercase label with the brand's skewed amber marker. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{children}</p>;
}

/** Rounded square holding an icon. */
export function IconBadge({
  name,
  tone = "navy",
  size = "md",
}: {
  name: IconName;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
}) {
  const iconSize = size === "sm" ? 22 : size === "lg" ? 32 : 26;
  return (
    <span className={`ico ico--${tone} ico--${size}`}>
      <Icon name={name} size={iconSize} />
    </span>
  );
}

/** Amber circle with a check mark, used in feature lists. */
export function Check({ tone = "amber" }: { tone?: "amber" | "navy" }) {
  return (
    <span className={`chk chk--${tone}`}>
      <Icon name="check" size={14} strokeWidth={3} />
    </span>
  );
}

export function CheckList({
  items,
  tone = "amber",
  className = "",
}: {
  items: ReactNode[];
  tone?: "amber" | "navy";
  className?: string;
}) {
  return (
    <ul className={`list ${className}`}>
      {items.map((item, i) => (
        <li key={i}>
          <Check tone={tone} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type Stripe = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  width: number;
  height: number;
  color: "amber" | "sky" | "ocean" | "grey" | "amber-soft";
  opacity?: number;
};

/** Skewed decorative stripes echoing the slanted logo shape. Hidden on phones. */
export function Stripes({ items }: { items: Stripe[] }) {
  return (
    <>
      {items.map((s, i) => {
        const style: CSSProperties = {
          top: s.top,
          bottom: s.bottom,
          left: s.left,
          right: s.right,
          width: s.width,
          height: s.height,
          opacity: s.opacity,
        };
        return <span key={i} aria-hidden="true" className={`stripe stripe--${s.color}`} style={style} />;
      })}
    </>
  );
}

export const heroStripes: Stripe[] = [
  { right: "8%", top: "-40px", width: 120, height: 420, color: "ocean" },
  { right: "calc(8% + 150px)", top: "-40px", width: 44, height: 300, color: "sky", opacity: 0.5 },
  { right: "calc(8% - 70px)", top: "-40px", width: 30, height: 200, color: "amber" },
];
