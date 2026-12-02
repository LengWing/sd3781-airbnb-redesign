/* @ds-generated — Figma: Links (238:2309) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Link } from "./Link";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=238-2309";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Text link component with 4 variants: plain, chevron, underline, and legal." } },
  },
  args: { href: "#", variant: "plain", children: "Link" },
  argTypes: {
    variant: { control: "inline-radio", options: ["plain", "chevron", "underline", "legal"] },
    children: { control: "text" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  args: { variant: "plain", children: "Cleaning fee" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};

export const Chevron: Story = {
  args: { variant: "chevron", children: "Show more" },
};

export const Underline: Story = {
  args: { variant: "underline", children: "Show" },
};

export const Legal: Story = {
  args: { variant: "legal", children: "Terms of Service" },
};

/** Showcase: 4 Rows × 2 Columns Matrix — Default and Focus states */
export const Showcase: Story = {
  name: "Links",
  parameters: {
    controls: { disable: true },
    layout: "fullscreen",
  },
  render: () => (
    <div style={{
      minHeight: "100vh",
      background: "#F7F7F7",
      padding: "48px",
      fontFamily: "var(--font-sans)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}>
      {/* Purple dashed container */}
      <div style={{
        border: "1.5px dashed #9747FF",
        borderRadius: "12px",
        padding: "32px",
        background: "#FFFFFF",
        width: "fit-content",
      }}>
        {/* 4×2 Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, auto)",
          columnGap: "80px",
          rowGap: "32px",
          alignItems: "center",
          justifyItems: "start",
        }}>
          {/* Row 1: Plain */}
          <Link href="#" variant="plain">Cleaning fee</Link>
          <Link href="#" variant="plain" className="link-focus-plain">Cleaning fee</Link>

          {/* Row 2: Chevron */}
          <Link href="#" variant="chevron">Show more</Link>
          <Link href="#" variant="chevron" className="link-focus-plain">Show more</Link>

          {/* Row 3: Underline */}
          <Link href="#" variant="underline">Show</Link>
          <Link href="#" variant="underline" className="link-focus-plain">Show</Link>

          {/* Row 4: Legal */}
          <Link href="#" variant="legal">Terms of Service</Link>
          <Link href="#" variant="legal" className="link-focus-legal">Terms of Service</Link>
        </div>
      </div>

      <style>{`
        .link-focus-plain {
          outline: 2px solid #222222 !important;
          outline-offset: 2px !important;
          padding: 4px 8px !important;
          border-radius: 6px !important;
        }
        .link-focus-legal {
          outline: 2px solid #004CC4 !important;
          outline-offset: 2px !important;
          padding: 4px 8px !important;
          border-radius: 6px !important;
        }
      `}</style>
    </div>
  ),
};
