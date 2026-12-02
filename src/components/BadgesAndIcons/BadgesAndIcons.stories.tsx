import type { Meta, StoryObj } from "@storybook/react";
import { CategoryIcon } from "../CategoryIcon/CategoryIcon";
import { RatingSummary } from "../RatingSummary/RatingSummary";
import { GuestFavouriteBadge } from "../GuestFavouriteBadge/GuestFavouriteBadge";

const meta = {
  title: "Components/BadgesAndIcons",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=338-3373",
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** All three components together, matching the Figma layout. */
export const AllTogether: Story = {
  render: () => (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 24,
      padding: 32,
      background: "#FFFFFF",
      borderRadius: 12,
      fontFamily: "var(--font-sans)",
      minWidth: 400,
      alignItems: "center",
    }}>
      {/* Category Icons Row */}
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <CategoryIcon type="globe" />
        <CategoryIcon type="home" />
        <CategoryIcon type="luggage" />
        <CategoryIcon type="balloon" />
        <CategoryIcon type="bell" />
      </div>

      {/* Rating Summary */}
      <RatingSummary rating={4.23} reviewCount={493} />

      {/* Guest Favourite Badge */}
      <GuestFavouriteBadge />
    </div>
  ),
};

/** Category Icons — all 5 types side by side. */
export const CategoryIcons: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", padding: 16, background: "#FFFFFF" }}>
      <CategoryIcon type="globe" />
      <CategoryIcon type="home" />
      <CategoryIcon type="luggage" />
      <CategoryIcon type="balloon" />
      <CategoryIcon type="bell" />
    </div>
  ),
};

/** Rating Summary — compact rating and review count badge. */
export const RatingSummaryStory: Story = {
  render: () => (
    <div style={{ padding: 16, background: "#FFFFFF" }}>
      <RatingSummary rating={4.23} reviewCount={493} />
    </div>
  ),
};

/** Guest Favourite Badge — laurel wreath with centered text. */
export const GuestFavourite: Story = {
  render: () => (
    <div style={{ display: "flex", justifyContent: "center", padding: 16, background: "#FFFFFF" }}>
      <GuestFavouriteBadge />
    </div>
  ),
};
