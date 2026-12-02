/* @ds-generated — Figma: Navigation (234:2096) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navbar } from "./Navbar";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=234-2096";

const meta = {
  title: "Components/Navigation",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Navigation components including Navbar and SearchBar variants." } },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navbar")).toBeInTheDocument();
  },
};

export const AllNavigation: Story = {
  name: "Navigation",
  render: () => (
    <div style={{ fontFamily: "var(--font-sans)" }}>
      {/* Page Header */}
      <div style={{ background: "#F7F7F7", padding: "32px 40px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#222222", margin: 0 }}>Navigation</h1>
        <p style={{ fontSize: "12px", color: "#717171", margin: "8px 0 0", maxWidth: "448px" }}>
          Navigation that helps users move between different pages or sections of a website or application, often displayed as a menu or bar of links, buttons, or icons.
        </p>
      </div>

      {/* Component Showcase */}
      <div style={{
        background: "#FFFFFF",
        padding: "40px",
        overflowX: "auto",
        minWidth: "1150px",
        display: "flex",
        flexDirection: "column",
        gap: "48px",
      }}>
        {/* Row 1: Navbar */}
        <Navbar />

        {/* Row 2: Two Search Pill Variants */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "48px",
        }}>
          <SearchBar variant="compact" />
          <SearchBar variant="expanded-medium" />
        </div>

        {/* Row 3: Full-Width Expanded Search Pill */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <SearchBar variant="expanded-large" />
        </div>
      </div>
    </div>
  ),
};
