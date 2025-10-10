import {createTheme} from "@mui/material/styles";

export const rolandGarrosTheme = createTheme({
    palette: {
        primary: {
            light: "#b38459",
            main: "#934f12",
            dark: "#67370d",
            contrastText: "#ffffff",
        }
    },
    typography: {
        fontFamily: "'Montserrat', sans-serif",
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 0,
                }
            }
        }
    }
});