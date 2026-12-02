/* @ds-generated — Figma: Reviews (234:2300) */
import type { Meta, StoryObj } from "@storybook/react";
import { RatingBreakdown } from "../RatingBreakdown/RatingBreakdown";
import { ReviewCard } from "./ReviewCard";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=234-2300";

const meta = {
  title: "Components/Reviews",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Reviews section with rating breakdown and guest review card." } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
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
        borderRadius: "8px",
        padding: "24px",
        background: "#FFFFFF",
        display: "flex",
        alignItems: "flex-start",
        gap: "112px",
        width: "fit-content",
      }}>
        {/* Left: Rating Breakdown */}
        <RatingBreakdown />

        {/* Right: Review Card */}
        <ReviewCard
          name="Hanna"
          date="January 2023"
          comment="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
        />
      </div>
    </div>
  ),
};
