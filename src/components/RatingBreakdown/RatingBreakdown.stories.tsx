/* @ds-generated — Figma: Rating Breakdown (234:2300) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RatingBreakdown } from "./RatingBreakdown";

const meta = {
  title: "Components/RatingBreakdown",
  component: RatingBreakdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof RatingBreakdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-rating-breakdown")).toBeInTheDocument();
  },
};
