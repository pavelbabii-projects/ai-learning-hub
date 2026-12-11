
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6658D3',
      light: '#8B80E8',
      dark: '#4D40AD',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#E9E6FA',
    },
    background: {
      default: '#F7F7FB',
      paper: '#FFFFFF',
    },
    success: {
      main: '#2E9D72',
    },
    warning: {
      main: '#E5A23B',
    },
    error: {
      main: '#D9534F',
    },
    text: {
      primary: '#25243A',
      secondary: '#77768A',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 20px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});