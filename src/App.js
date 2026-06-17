import React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Navigation from './sections/Navigation.js';
import HeroSection from './sections/HeroSection.js';
import AchievementsSection from './sections/AchievementsSection.js';
import ServicesSection from './sections/ServicesSection.js';
import ProjectsSection from './sections/ProjectsSection.js';
import TechStackSection from './sections/TechStackSection.js';
import ConsultationSection from './sections/ConsultationSection.js';
import ContactFormSection from './sections/ContactFormSection.js';
import FAQSection from './sections/FAQSection.js';
import Footer from './sections/Footer.js';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#adc6ff',
    },
    secondary: {
      main: '#4cd7f6',
    },
    background: {
      default: '#0b1326',
      paper: '#111827',
    },
    text: {
      primary: '#ffffff',
      secondary: '#c2c6d6',
    },
  },
  typography: {
    fontFamily: [
      'Inter',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '72px',
      fontWeight: 'bold',
      letterSpacing: '-2.88px',
      fontFamily: 'Liberation Serif',
    },
    h2: {
      fontSize: '48px',
      fontWeight: 'bold',
      letterSpacing: '-0.96px',
      fontFamily: 'Liberation Serif',
    },
    h3: {
      fontSize: '32px',
      fontWeight: 'bold',
      letterSpacing: '-0.64px',
      fontFamily: 'Liberation Serif',
    },
    h4: {
      fontSize: '24px',
      fontFamily: 'Liberation Serif',
    },
    body1: {
      fontSize: '18px',
      fontWeight: 400,
    },
    body2: {
      fontSize: '16px',
      fontWeight: 400,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          textTransform: 'none',
          fontSize: '16px',
          fontWeight: 'bold',
          padding: '16px 32px',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          background: 'linear-gradient(90deg, #adc6ff 0%, #4cd7f6 100%)',
          color: '#002e6a',
          '&:hover': {
            background: 'linear-gradient(90deg, #c9deff 0%, #6ae8ff 100%)',
          },
        },
        outlined: {
          borderColor: 'rgba(255, 255, 255, 0.08)',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(11, 19, 38, 0.5)',
            borderRadius: '12px',
            '& fieldset': {
              borderColor: 'rgba(255, 255, 255, 0.1)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(255, 255, 255, 0.2)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#adc6ff',
            },
          },
          '& .MuiOutlinedInput-input': {
            color: '#ffffff',
            '&::placeholder': {
              color: 'rgba(255, 255, 255, 0.2)',
              opacity: 1,
            },
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navigation />
      <HeroSection />
      <AchievementsSection />
      <ServicesSection />
      <ProjectsSection />
      <TechStackSection />
      <ConsultationSection />
      <ContactFormSection />
      <FAQSection />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
