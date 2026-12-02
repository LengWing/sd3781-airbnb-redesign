import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";

export type LinkVariant = "plain" | "chevron" | "underline" | "legal";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Type */
  variant?: LinkVariant;
  children?: ReactNode;
}

const ChevronRightIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M6 3L11 8L6 13"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = "plain", className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-link",
    `ds-link--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      {...rest}
    >
      {children}
      {variant === "chevron" && <span className="ds-link__chevron"><ChevronRightIcon /></span>}
    </a>
  );
});
