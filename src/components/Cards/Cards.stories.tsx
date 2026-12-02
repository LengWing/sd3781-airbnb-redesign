/* @ds-generated — Figma: Cards (232:1780) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import {
  ListingCard,
  SuperhostCard,
  CompactCard,
  BedroomCard,
  BookingCard,
  OrderSummaryCard,
  HostCard,
} from "./Cards";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=232-1780";

const meta = {
  title: "Components/Cards",
  component: ListingCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Card component library with 6 listing/booking variants and a host profile card." } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-listing-card")).toBeInTheDocument();
  },
};

export const AllCards: Story = {
  name: "Cards",
  render: () => (
    <div style={{
      background: "#FAFAFA",
      padding: "40px",
      fontFamily: "var(--font-sans)",
      overflowX: "auto",
      minWidth: "1600px",
    }}>
      {/* Page Header */}
      <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#222222", margin: 0 }}>Cards</h1>
      <p style={{ fontSize: "12px", color: "#717171", margin: "4px 0 32px" }}>
        A card displays information and actions on a single topic in a compact and visually appealing format
      </p>

      {/* Top Row — 6 Card Variants (horizontal scroll, fixed widths) */}
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "32px",
      }}>
        <div style={{ width: "220px", flexShrink: 0 }}><ListingCard /></div>
        <div style={{ width: "220px", flexShrink: 0 }}><SuperhostCard /></div>
        <div style={{ width: "220px", flexShrink: 0 }}><CompactCard /></div>
        <div style={{ width: "220px", flexShrink: 0 }}><BedroomCard /></div>
        <div style={{ width: "320px", flexShrink: 0 }}><BookingCard /></div>
        <div style={{ width: "360px", flexShrink: 0 }}><OrderSummaryCard /></div>
      </div>

      {/* Bottom Row — Host Profile Card */}
      <div style={{ marginTop: "64px", marginLeft: "192px" }}>
        <HostCard />
      </div>
    </div>
  ),
};
