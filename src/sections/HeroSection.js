import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'hidden',
  background: 'linear-gradient(90deg, #0b1326 0%, #0b1326 100%)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at center, rgba(173, 198, 255, 0.1) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
}));

const StatusBadge = styled(Paper)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '7px 17px',
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(173, 198, 255, 0.2)',
  borderRadius: '9999px',
  marginBottom: '30.9px',
  elevation: 0,
}));

const GradientText = styled(Typography)({
  background: 'linear-gradient(90deg, #adc6ff 0%, #4cd7f6 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
});

const StatCard = styled(Paper)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  padding: '25px',
  borderRadius: '16px',
  textAlign: 'center',
  elevation: 0,
}));

const PrimaryButton = styled(Button)(({ theme }) => ({
  background: '#adc6ff',
  color: '#002e6a',
  fontWeight: 'bold',
  fontSize: '16px',
  padding: '16px 32px',
  borderRadius: '12px',
  textTransform: 'none',
  '&:hover': {
    background: '#c9deff',
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: '#ffffff',
  fontWeight: 'bold',
  fontSize: '16px',
  padding: '16px 32px',
  borderRadius: '12px',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
}));

function HeroSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <HeroContainer>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <Box>
              <StatusBadge elevation={0}>
                <Box
                  sx={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#4cd7f6',
                    boxShadow: '0 0 10px rgba(76, 215, 246, 0.5)',
                  }}
                />
                <Typography
                  sx={{
                    color: '#adc6ff',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  AVAILABLE FOR NEW PROJECTS
                </Typography>
              </StatusBadge>

              <Typography
                variant="h1"
                sx={{
                  fontSize: isMobile ? '48px' : '72px',
                  lineHeight: '1.1',
                  marginBottom: '30.9px',
                  color: '#ffffff',
                }}
              >
                Build Modern{' '}
                <GradientText
                  component="span"
                  sx={{
                    display: 'inline',
                    fontSize: 'inherit',
                  }}
                >
                  Websites
                </GradientText>
                {' '}& Apps
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#c2c6d6',
                  marginBottom: '40px',
                  maxWidth: '576px',
                  lineHeight: '1.6',
                }}
              >
                I don't just write code. I create complete digital experiences — from beautiful user interfaces to powerful backend systems.
              </Typography>

              <Box sx={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap' }}>
                <PrimaryButton>View Projects</PrimaryButton>
                <SecondaryButton>Free Consultation</SecondaryButton>
              </Box>
            </Box>
          </Grid>

          {/* Right Stats Grid */}
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <StatCard elevation={0}>
                  <Typography
                    sx={{
                      color: '#adc6ff',
                      fontSize: '24px',
                      fontWeight: 'bold',
                      marginBottom: '8px',
                    }}
                  >
                    50+
                  </Typography>
                  <Typography
                    sx={{
                      color: '#c2c6d6',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Projects Delivered
                  </Typography>
                </StatCard>
              </Grid>
              <Grid item xs={6}>
                <StatCard elevation={0}>
                  <Typography
                    sx={{
                      color: '#4cd7f6',
                      fontSize: '24px',
                      fontWeight: 'bold',
                      marginBottom: '8px',
                    }}
                  >
                    20+
                  </Typography>
                  <Typography
                    sx={{
                      color: '#c2c6d6',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Happy Clients
                  </Typography>
                </StatCard>
              </Grid>
              <Grid item xs={6}>
                <StatCard elevation={0}>
                  <Typography
                    sx={{
                      color: '#ffffff',
                      fontSize: '24px',
                      fontWeight: 'bold',
                      marginBottom: '8px',
                    }}
                  >
                    3+
                  </Typography>
                  <Typography
                    sx={{
                      color: '#c2c6d6',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Years Experience
                  </Typography>
                </StatCard>
              </Grid>
              <Grid item xs={6}>
                <StatCard elevation={0}>
                  <Typography
                    sx={{
                      color: '#adc6ff',
                      fontSize: '24px',
                      fontWeight: 'bold',
                      marginBottom: '8px',
                    }}
                  >
                    100%
                  </Typography>
                  <Typography
                    sx={{
                      color: '#c2c6d6',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Client Satisfaction
                  </Typography>
                </StatCard>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </HeroContainer>
  );
}

export default HeroSection;
