/* @ds-generated — Figma: Tab Group (349:3101) */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { TabGroup } from "./TabGroup";

const FIGMA_URL =
  "https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=349-3101";

const meta = {
  title: "Components/TabGroup",
  component: TabGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Interactive tab group with 5 category tabs and active state switching." } },
  },
} satisfies Meta<typeof TabGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabGroup = canvas.getByTestId("ds-tab-group");
    await expect(tabGroup).toBeInTheDocument();

    const tabs = tabGroup.querySelectorAll('[role="tab"]');
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    await userEvent.click(tabs[2]!);
    await expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[0]).toHaveAttribute("aria-selected", "false");
  },
};
