/* @ds-generated — Figma: Review Card (234:2300) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ReviewCard } from "./ReviewCard";

const meta = {
  title: "Components/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    name: "Hanna",
    date: "January 2023",
    comment: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
  argTypes: {
    name: { control: "text" },
    date: { control: "text" },
    comment: { control: "text" },
    avatarUrl: { control: "text" },
  },
} satisfies Meta<typeof ReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review-card")).toBeInTheDocument();
  },
};
