import type { Preview } from '@storybook/react-vite';
import { ThemeProvider, CssBaseline } from '@mui/material';
import {australianOpenTheme, rolandGarrosTheme, wimbledonTheme} from "../src/themes";
import {useMemo} from "react";

export const globalTypes = {
    theme: {
        name: "Theme",
        title: "Theme",
        description: "Theme for your components",
        defaultValue: "wimbledon",
        toolbar: {
            icon: "paintbrush",
            dynamicTitle: true,
            items: [
                { value: "wimbledon", title: "Wimbledon Mode" },
                { value: "rolandGarros", title: "Roland Garros Mode" },
                { value: "australianOpen", title: "Australian Open Mode" },
            ],
        },
    },
};

const THEMES = {
    wimbledon: wimbledonTheme,
    rolandGarros: rolandGarrosTheme,
    australianOpen: australianOpenTheme
};

export const withMuiTheme = (Story, context) => {
    const { theme: themeKey } = context.globals;
    const theme = useMemo(() => THEMES[themeKey] || THEMES["wimbledon"], [themeKey]);

    return (
        // @ts-ignore
        <ThemeProvider theme={theme}>
            {/*// @ts-ignore*/}
            <CssBaseline />
            {/*// @ts-ignore*/}
            <Story />
        </ThemeProvider>
    )
}

const preview: Preview = {
    decorators: [withMuiTheme],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;