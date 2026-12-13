import type { Preview } from "@storybook/react-vite";
import "../src/styles/tokens.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      expanded: true,
    },
  },
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Yakuza UI theme",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: ["dark", "light"],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? "light";
      return (
        <div
          className={theme}
          style={{
            width: "100%",
            minWidth: "320px",
            minHeight: "320px",
            display: "grid",
            placeItems: "center",
            padding: "32px",
            background: "hsl(var(--background))",
            color: "hsl(var(--foreground))",
            fontFamily: "var(--yk-font-sans)",
            boxSizing: "border-box",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;