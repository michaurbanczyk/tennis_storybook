import {styled} from "@mui/material/styles";
import MuiButton, {type ButtonProps} from "@mui/material/Button";
import {clipPathPolygon} from "src/themes/australianOpen/australianOpen.theme.ts";

interface StyledButtonProps extends ButtonProps {
    borderRadius?: number;
}

export const StyledButton = styled(MuiButton, {
    shouldForwardProp: (prop) => prop !== 'borderRadius',
})<StyledButtonProps>(({borderRadius = 0}) => ({
    fontWeight: 600,
    clipPath: clipPathPolygon,
    textTransform: "none",
    borderRadius: borderRadius,
}));