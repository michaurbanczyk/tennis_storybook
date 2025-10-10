import {createTheme} from "@mui/material/styles";
import {typography} from "./wimbledon.variables";

export const wimbledonTheme = createTheme({
    palette: {
        background: {
            default: "#f5f5f5",
        },
        primary: {
            light: "#79ce7c",
            main: "#1fad24",
            dark: "#136816",
            contrastText: "#ffffff"
        }
    },
    typography: {
        fontFamily: typography.font,
        fontWeightLight: typography.weight.light,
        fontWeightRegular: typography.weight.regular,
        fontWeightMedium: typography.weight.medium,
        fontWeightBold: typography.weight.bold,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 50,
                }
            }
        }
    }
});