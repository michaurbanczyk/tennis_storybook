import {createTheme} from "@mui/material/styles";
import {color} from "src/themes/australianOpen/australianOpen.variables.ts";

export const clipPathPolygon =
    "polygon(\n" +
    "        0% 0%,                         /* top-left */\n" +
    "        calc(100% - 15px) 0%,          /* before top-right cut */\n" +
    "        100% 15px,                     /* top-right cut */\n" +
    "        100% 100%,                     /* bottom-right */\n" +
    "        15px 100%,                     /* bottom-left cut */\n" +
    "        0% calc(100% - 15px)           /* before looping to top-left */\n" +
    "      )";

export const australianOpenTheme = createTheme({
    palette: {
        primary: {
            light: color.primary[300],
            main: color.primary[500],
            dark: color.primary[700],
            contrastText: color.white,
        },
        secondary: {
            light: color.secondary[300],
            main: color.secondary[500],
            dark: color.secondary[700],
            contrastText: color.black,
        },
        error: {
            light: color.error[300],
            main: color.error[500],
            dark: color.error[700],
            contrastText: color.black,
        },
        success: {
            light: color.success[300],
            main: color.success[500],
            dark: color.success[700],
            contrastText: color.black,
        }
    },
    typography: {
        fontFamily: "'Readex Proxxz', sans-serif",
    }
});