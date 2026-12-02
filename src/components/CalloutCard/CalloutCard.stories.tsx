/* @ds-generated — Figma: Callout Cards (235:2642) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ReservationCard, RareFindCard } from "./CalloutCard";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=235-2642";

const meta = {
  title: "Components/CalloutCard",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Callout cards for reservations and rare find alerts." } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Callout Cards",
  render: () => (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "24px",
      alignItems: "stretch",
    }}>
      <ReservationCard
        title="tiny house, tiny farm"
        status="CANCELED"
        code="XMPQKAPZ6D"
      />
      <RareFindCard
        title="This is a rare find."
        description="Hope's place on Airbnb is usually fully booked."
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reservation-card")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-rare-find-card")).toBeInTheDocument();
  },
};

export const Reservation: Story = {
  render: () => (
    <ReservationCard
      title="tiny house, tiny farm"
      status="CANCELED"
      code="XMPQKAPZ6D"
    />
  ),
};

export const RareFind: Story = {
  render: () => (
    <RareFindCard
      title="This is a rare find."
      description="Hope's place on Airbnb is usually fully booked."
    />
  ),
};
