import {type ButtonProps as MuiButtonProps} from '@mui/material/Button';
import {StyledButton} from "src/components/Button.style";

type ButtonBaseProps = Omit<MuiButtonProps, "disableRipple">;

export interface ButtonProps extends ButtonBaseProps {
    borderRadius?: number;
}

export const Button = ({...props}: ButtonProps) => {
    return (
        <StyledButton {...props} borderRadius={props.borderRadius}/>
    );
};