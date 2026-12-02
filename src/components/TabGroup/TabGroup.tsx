import { useState } from "react";
import "./TabGroup.css";

export interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface TabGroupProps {
  tabs?: TabItem[];
  defaultActive?: string;
}

const IconImage = ({ src, alt, emoji }: { src: string; alt: string; emoji: string }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="ds-tab-group__icon-emoji" role="img" aria-label={alt}>{emoji}</span>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="ds-tab-group__icon-img"
      onError={() => setFailed(true)}
    />
  );
};

const defaultTabs: TabItem[] = [
  {
    id: "homes",
    label: "Homes",
    icon: <IconImage
      src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/House%20with%20Garden.png"
      alt="Homes"
      emoji="🏡"
    />,
  },
  {
    id: "experiences",
    label: "Experiences",
    icon: <IconImage
      src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Globe%20Showing%20Americas.png"
      alt="Experiences"
      emoji="🌍"
    />,
  },
  {
    id: "services",
    label: "Services",
    icon: <IconImage
      src="/icons/service.svg"
      alt="Services"
      emoji="🛎️"
    />,
  },
  {
    id: "adventures",
    label: "Adventures",
    icon: <IconImage
      src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Parachute.png"
      alt="Adventures"
      emoji="🎈"
    />,
  },
  {
    id: "luxury",
    label: "Luxury",
    icon: <IconImage
      src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Luggage.png"
      alt="Luxury"
      emoji="🧳"
    />,
  },
];

export function TabGroup({ tabs = defaultTabs, defaultActive = "homes" }: TabGroupProps) {
  const [activeId, setActiveId] = useState(defaultActive);

  return (
    <div className="ds-tab-group" data-testid="ds-tab-group" role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            className={`ds-tab-group__item ${isActive ? "ds-tab-group__item--active" : ""}`}
            onClick={() => setActiveId(tab.id)}
            type="button"
            aria-label={tab.label}
          >
            <div className="ds-tab-group__icon-wrapper">
              {tab.icon}
            </div>
            <span className="ds-tab-group__label">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
