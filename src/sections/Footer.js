import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#060e20',
  borderTop: '1px solid rgba(66, 71, 84, 0.2)',
  padding: '121px 64px 120px',
  '@media (max-width: 900px)': {
    padding: '60px 20px',
  },
}));

const LogoText = styled(Typography)({
  fontSize: '20px',
  fontWeight: 'bold',
  background: 'linear-gradient(90deg, #adc6ff 0%, #4cd7f6 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  marginBottom: '16px',
});

const FooterLink = styled(Button)(({ theme }) => ({
  color: '#c2c6d6',
  fontSize: '16px',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
  padding: 0,
  marginRight: '32px',
  '&:hover': {
    backgroundColor: 'transparent',
    color: '#adc6ff',
  },
}));

function Footer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <FooterContainer>
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ marginBottom: '48px' }}>
          {/* Brand Section */}
          <Grid item xs={12} md={6}>
            <LogoText>DEVFOLIO</LogoText>
            <Typography
              sx={{
                color: '#c2c6d6',
                fontSize: '16px',
                lineHeight: '1.5',
                maxWidth: '300px',
              }}
            >
              Crafting technical solutions with surgical precision and design-led thinking.
            </Typography>
          </Grid>

          {/* Links Section */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              <FooterLink disableRipple>GitHub</FooterLink>
              <FooterLink disableRipple>LinkedIn</FooterLink>
              <FooterLink disableRipple>Twitter</FooterLink>
              <FooterLink disableRipple>Resume</FooterLink>
            </Box>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box
          sx={{
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            paddingTop: '33px',
            textAlign: 'center',
          }}
        >
          <Typography
            sx={{
              color: '#c2c6d6',
              fontSize: '12px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            © 2024 DEVFOLIO. Engineered with precision.
          </Typography>
        </Box>
      </Container>
    </FooterContainer>
  );
}

export default Footer;
