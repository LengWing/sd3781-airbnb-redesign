import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "full" | "small";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Figma: State - Loading */
  loading?: boolean;
  children?: ReactNode;
}

const CameraIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M2.333 4.083V3.5C2.333 2.856 2.856 2.333 3.5 2.333H4.667L5.25 1.167H8.75L9.333 2.333H10.5C11.144 2.333 11.667 2.856 11.667 3.5V4.083C12.523 4.352 13.167 5.148 13.167 6.125V10.5C13.167 11.472 12.523 12.268 11.667 12.537V11.083C11.667 10.44 11.144 9.917 10.5 9.917H3.5C2.856 9.917 2.333 10.44 2.333 11.083V12.537C1.477 12.268 0.833 11.472 0.833 10.5V6.125C0.833 5.148 1.477 4.352 2.333 4.083ZM7 10.5C8.288 10.5 9.333 9.455 9.333 8.167C9.333 6.878 8.288 5.833 7 5.833C5.712 5.833 4.667 6.878 4.667 8.167C4.667 9.455 5.712 10.5 7 10.5Z" />
  </svg>
);

const GoogleGIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M15.6 8.18c0-.57-.05-1.12-.14-1.65H8.18v3.13h4.16a3.56 3.56 0 0 1-1.54 2.34v1.93h2.49c1.46-1.34 2.3-3.32 2.3-5.75z" fill="#4285F4"/>
    <path d="M8.18 14c2.08 0 3.82-.69 5.09-1.87l-2.49-1.93c-.69.46-1.57.74-2.6.74-2 0-3.7-1.36-4.3-3.18H1.32v2a7 7 0 0 0 6.86 4.24z" fill="#34A853"/>
    <path d="M3.88 7.76A4.67 4.67 0 0 1 3.63 6.5c0-.44.08-.86.25-1.26v-2H1.32A7 7 0 0 0 0 6.5c0 1.1.25 2.14.71 3.07l3.17-2.01z" fill="#FBBC05"/>
    <path d="M8.18 2.07c1.13 0 2.14.39 2.94 1.15l2.2-2.2C11.97.69 10.23 0 8.18 0A7 7 0 0 0 1.32 3.24l2.56 2A4.67 4.67 0 0 1 8.18 2.07z" fill="#EA4335"/>
  </svg>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "full", hasIcon = false, loading = false, className, children, type = "button", disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      {...rest}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
    >
      {loading ? (
        <span className="ds-button__loader" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      ) : variant === "tertiary" && hasIcon ? (
        <>
          <span className="ds-button__icon-left"><GoogleGIcon /></span>
          <span className="ds-button__label">{children}</span>
        </>
      ) : (
        <>
          {hasIcon && <span className="ds-button__icon"><CameraIcon /></span>}
          {children}
        </>
      )}
    </button>
  );
});
