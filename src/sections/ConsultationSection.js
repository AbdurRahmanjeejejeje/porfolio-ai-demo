import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { CheckCircle } from '@mui/icons-material';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: '120px 64px',
  background: 'linear-gradient(90deg, #0b1326 0%, #0b1326 100%)',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
}));

const ConsultationCard = styled(Paper)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(173, 198, 255, 0.2)',
  borderRadius: '40px',
  padding: '65px',
  position: 'relative',
  overflow: 'hidden',
  elevation: 0,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(156.5deg, rgba(173, 198, 255, 0.05) 0%, rgba(173, 198, 255, 0) 100%)',
    pointerEvents: 'none',
  },
  [theme.breakpoints.down('md')]: {
    padding: '40px',
    borderRadius: '24px',
  },
}));

const PricingCard = styled(Paper)(({ theme }) => ({
  backgroundColor: 'rgba(11, 19, 38, 0.8)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  borderRadius: '24px',
  padding: '33px',
  textAlign: 'center',
  position: 'relative',
  elevation: 0,
  boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
}));

const PaymentButton = styled(Button)(({ theme }) => ({
  background: '#adc6ff',
  color: '#002e6a',
  fontWeight: 'bold',
  fontSize: '16px',
  padding: '20px 32px',
  borderRadius: '16px',
  textTransform: 'none',
  width: '100%',
  marginTop: '24px',
  '&:hover': {
    background: '#c9deff',
  },
}));

function ConsultationSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handlePayment = () => {
    window.location.href = 'https://payments.cashfree.com/forms/getaudit';
  };

  const benefits = [
    'Project Estimation',
    'Stack Recommendation',
    'UI/UX Audit',
    'Scaling Roadmap',
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <ConsultationCard elevation={0}>
          <Grid container spacing={6} alignItems="center">
            {/* Left Content */}
            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box
                  sx={{
                    display: 'inline-block',
                    backgroundColor: 'rgba(76, 215, 246, 0.2)',
                    padding: '8px 16px',
                    borderRadius: '9999px',
                    marginBottom: '32px',
                  }}
                >
                  <Typography
                    sx={{
                      color: '#4cd7f6',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    LIMITED OFFER
                  </Typography>
                </Box>

                <Typography
                  variant="h2"
                  sx={{
                    color: '#ffffff',
                    marginBottom: '24px',
                    fontSize: isMobile ? '36px' : '48px',
                  }}
                >
                  Let's Blueprint Your Success
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '18px',
                    marginBottom: '32px',
                    lineHeight: '1.6',
                  }}
                >
                  Book a personalized 30-minute consultation where we'll discuss your project goals, technical requirements, and budget.
                </Typography>

                <Grid container spacing={2} sx={{ marginBottom: '32px' }}>
                  {benefits.map((benefit, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <CheckCircle
                          sx={{
                            color: '#4cd7f6',
                            fontSize: '22px',
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          sx={{
                            color: '#dae2fd',
                            fontSize: '16px',
                          }}
                        >
                          {benefit}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Grid>

            {/* Right Pricing */}
            <Grid item xs={12} md={6}>
              <PricingCard elevation={0}>
                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginBottom: '16px',
                  }}
                >
                  Consultation Fee
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '4px', marginBottom: '24px' }}>
                  <Typography
                    sx={{
                      color: '#ffffff',
                      fontSize: '24px',
                      fontFamily: 'Liberation Serif',
                    }}
                  >
                    Rs.
                  </Typography>
                  <Typography
                    sx={{
                      color: '#adc6ff',
                      fontSize: '72px',
                      fontFamily: 'Liberation Serif',
                      fontWeight: 'bold',
                    }}
                  >
                    1
                  </Typography>
                </Box>

                <PaymentButton
                  variant="contained"
                  onClick={handlePayment}
                >
                  Claim Your Session Now
                </PaymentButton>

                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '12px',
                    marginTop: '16px',
                  }}
                >
                  Risk-free. Full refund if not satisfied.
                </Typography>
              </PricingCard>
            </Grid>
          </Grid>
        </ConsultationCard>
      </Container>
    </SectionContainer>
  );
}

export default ConsultationSection;
