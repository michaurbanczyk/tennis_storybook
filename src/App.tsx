import {Box, CssBaseline, ThemeProvider, Typography} from '@mui/material';
import {Button} from './components/Button';
import {useState} from 'react';
import {wimbledonTheme} from './themes';


function App() {
    const [clickCount, setClickCount] = useState(0);

    return (
        <ThemeProvider theme={wimbledonTheme}>
            <CssBaseline/>
            <Box sx={{padding: 4}}>
                <Typography variant="h6" gutterBottom>
                    Button clicked: {clickCount} times
                </Typography>
                <Button
                    variant="outlined"
                    onClick={() => setClickCount(clickCount + 1)}
                >
                    Click Me! (Contained Primary)
                </Button>
            </Box>
        </ThemeProvider>
    );
}

export default App;