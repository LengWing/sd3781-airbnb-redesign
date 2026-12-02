/* @ds-generated — Figma: Buttons (238:2153, 238:2188) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=238-2153";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Button component with primary and secondary variants. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "full", hasIcon: false, loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["full", "small"] },
    hasIcon: { control: "boolean" },
    loading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { size: "small" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: "320px" }}><Story /></div>],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Small: Story = {
  args: { size: "small" },
};

export const Focus: Story = {
  args: { size: "full" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: "320px" }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await button.focus();
    await expect(button).toHaveFocus();
  },
};

export const Loading: Story = {
  args: { size: "full", loading: true },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: "320px" }}><Story /></div>],
};

export const Disabled: Story = {
  args: { size: "full", disabled: true },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: "320px" }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
  },
};

/** Storyboard: Primary Buttons — 2 Rows × 6 Columns Matrix */
export const PrimaryStoryboard: Story = {
  name: "Primary Buttons",
  parameters: {
    controls: { disable: true },
    layout: "fullscreen",
  },
  render: () => (
    <div style={{
      minHeight: "100vh",
      background: "#F7F7F7",
      padding: "24px",
      fontFamily: "var(--font-sans)",
      overflowX: "auto",
      display: "block",
    }}>
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ transform: "rotate(45deg)" }}>
          <rect width="16" height="16" x="4" y="4" fill="#7B61FF" rx="2"/>
        </svg>
        <h1 style={{
          fontSize: "28px",
          fontWeight: 600,
          color: "#7B61FF",
          margin: 0,
        }}>Primary Buttons</h1>
      </div>

      {/* Matrix Container */}
      <div style={{
        border: "1px dashed #9747FF",
        borderRadius: "12px",
        padding: "24px",
        background: "#FFFFFF",
        width: "max-content",
      }}>
        {/* Column Labels */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "120px repeat(6, 260px)",
          columnGap: "24px",
          rowGap: "20px",
          alignItems: "center",
        }}>
          <div></div>
          {["Default", "Hover", "Pressed", "Focus", "Loading", "Disabled"].map((label) => (
            <div key={label} style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#222222",
              textAlign: "center",
            }}>{label}</div>
          ))}
        </div>

        {/* Full-width Row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "120px repeat(6, 260px)",
          columnGap: "24px",
          rowGap: "20px",
          marginTop: "20px",
          alignItems: "center",
        }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#222222" }}>Full-width</div>
          <Button variant="primary" size="full">Button</Button>
          <Button variant="primary" size="full" className="btn-primary-hover">Button</Button>
          <Button variant="primary" size="full" className="btn-primary-pressed">Button</Button>
          <Button variant="primary" size="full" className="btn-focus">Button</Button>
          <Button variant="primary" size="full" loading>Loading</Button>
          <Button variant="primary" size="full" disabled>Button</Button>
        </div>

        {/* Small Row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "120px repeat(6, 260px)",
          columnGap: "24px",
          rowGap: "20px",
          marginTop: "20px",
          alignItems: "center",
        }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#222222" }}>Small</div>
          <Button variant="primary" size="small">Button</Button>
          <Button variant="primary" size="small" className="btn-primary-hover">Button</Button>
          <Button variant="primary" size="small" className="btn-primary-pressed">Button</Button>
          <Button variant="primary" size="small" className="btn-focus">Button</Button>
          <Button variant="primary" size="small" loading>Loading</Button>
          <Button variant="primary" size="small" disabled>Button</Button>
        </div>
      </div>

      <style>{`
        .btn-primary-hover { background: #D03660 !important; }
        .btn-primary-pressed { background: #F6475F !important; }
        .btn-focus { outline: 1.5px solid #222222; outline-offset: 3px; }
      `}</style>
    </div>
  ),
};

/** Storyboard: Secondary Buttons — 3 Rows × 6 Columns Matrix */
export const SecondaryStoryboard: Story = {
  name: "Secondary Buttons",
  parameters: {
    controls: { disable: true },
    layout: "fullscreen",
  },
  render: () => (
    <div style={{
      minHeight: "100vh",
      background: "#FFFFFF",
      padding: "48px",
      fontFamily: "var(--font-sans)",
      overflowX: "auto",
      display: "block",
    }}>
      {/* Bare 3×6 Matrix — no headers, labels, or borders */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 300px)",
        columnGap: "40px",
        rowGap: "24px",
        width: "max-content",
      }}>
        {/* Row 1: Full-width */}
        <Button variant="secondary" size="full" className="btn-sec">Button</Button>
        <Button variant="secondary" size="full" className="btn-sec">Button</Button>
        <Button variant="secondary" size="full" className="btn-sec">Button</Button>
        <Button variant="secondary" size="full" className="btn-sec btn-focus">Button</Button>
        <Button variant="secondary" size="full" className="btn-sec" loading>Loading</Button>
        <Button variant="secondary" size="full" className="btn-sec" disabled>Button</Button>

        {/* Row 2: Full-width + Icon */}
        <Button variant="secondary" size="full" className="btn-sec" hasIcon>Button</Button>
        <Button variant="secondary" size="full" className="btn-sec" hasIcon>Button</Button>
        <Button variant="secondary" size="full" className="btn-sec" hasIcon>Button</Button>
        <Button variant="secondary" size="full" className="btn-sec btn-focus" hasIcon>Button</Button>
        <Button variant="secondary" size="full" className="btn-sec" hasIcon loading>Loading</Button>
        <Button variant="secondary" size="full" className="btn-sec" hasIcon disabled>Button</Button>

        {/* Row 3: Small */}
        <Button variant="secondary" size="small" className="btn-sec btn-sec-small">Button</Button>
        <Button variant="secondary" size="small" className="btn-sec btn-sec-small">Button</Button>
        <Button variant="secondary" size="small" className="btn-sec btn-sec-small">Button</Button>
        <Button variant="secondary" size="small" className="btn-sec btn-sec-small btn-focus">Button</Button>
        <Button variant="secondary" size="small" className="btn-sec btn-sec-small" loading>Loading</Button>
        <Button variant="secondary" size="small" className="btn-sec btn-sec-small" disabled>Button</Button>
      </div>

      <style>{`
        .btn-sec {
          background: #222222 !important;
          height: 40px !important;
          border-radius: 6px !important;
          font-size: 14px !important;
        }
        .btn-sec-small {
          width: fit-content !important;
          padding: 0 16px !important;
          font-size: 12px !important;
        }
        .btn-focus {
          outline: 1px solid #222222 !important;
          outline-offset: 2px !important;
        }
      `}</style>
    </div>
  ),
};

/** Storyboard: Tertiary Buttons — 3 Rows × 6 Columns Matrix */
export const TertiaryStoryboard: Story = {
  name: "Tertiary Buttons",
  parameters: {
    controls: { disable: true },
    layout: "fullscreen",
  },
  render: () => (
    <div style={{
      minHeight: "100vh",
      background: "#FFFFFF",
      padding: "48px",
      fontFamily: "var(--font-sans)",
      overflowX: "auto",
      display: "block",
    }}>
      {/* Bare 3×6 Matrix — no headers, labels, or borders */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 300px)",
        columnGap: "40px",
        rowGap: "24px",
        width: "max-content",
      }}>
        {/* Row 1: Full-width */}
        <Button variant="tertiary" size="full" className="btn-ter">Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter btn-ter-hover">Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter btn-ter-pressed">Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter btn-focus">Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter" loading>Loading</Button>
        <Button variant="tertiary" size="full" className="btn-ter" disabled>Button</Button>

        {/* Row 2: Full-width + Google G Icon */}
        <Button variant="tertiary" size="full" className="btn-ter" hasIcon>Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter btn-ter-hover" hasIcon>Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter btn-ter-pressed" hasIcon>Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter btn-focus" hasIcon>Button</Button>
        <Button variant="tertiary" size="full" className="btn-ter" hasIcon loading>Loading</Button>
        <Button variant="tertiary" size="full" className="btn-ter" hasIcon disabled>Button</Button>

        {/* Row 3: Small */}
        <Button variant="tertiary" size="small" className="btn-ter btn-ter-small">Button</Button>
        <Button variant="tertiary" size="small" className="btn-ter btn-ter-small btn-ter-hover">Button</Button>
        <Button variant="tertiary" size="small" className="btn-ter btn-ter-small btn-ter-pressed">Button</Button>
        <Button variant="tertiary" size="small" className="btn-ter btn-ter-small btn-focus">Button</Button>
        <Button variant="tertiary" size="small" className="btn-ter btn-ter-small" loading>Loading</Button>
        <Button variant="tertiary" size="small" className="btn-ter btn-ter-small" disabled>Button</Button>
      </div>

      <style>{`
        .btn-ter {
          background: #FFFFFF !important;
          border: 1px solid #222222 !important;
          color: #222222 !important;
          height: 40px !important;
          border-radius: 6px !important;
          font-size: 14px !important;
        }
        .btn-ter-hover {
          background: #F7F7F7 !important;
        }
        .btn-ter-pressed {
          background: #EBEBEB !important;
        }
        .btn-ter-small {
          width: fit-content !important;
          padding: 0 16px !important;
          font-size: 12px !important;
        }
        .btn-focus {
          border-width: 1.5px !important;
          outline: 1px solid #222222 !important;
          outline-offset: 1px !important;
        }
      `}</style>
    </div>
  ),
};
