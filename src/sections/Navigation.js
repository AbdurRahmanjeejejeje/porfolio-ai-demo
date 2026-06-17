import React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Container,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backdropFilter: 'blur(12px)',
  backgroundColor: 'rgba(11, 19, 38, 0.7)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  height: '80px',
  display: 'flex',
  justifyContent: 'center',
}));

const Logo = styled(Box)({
  fontSize: '24px',
  fontWeight: 'bold',
  background: 'linear-gradient(90deg, #adc6ff 0%, #4cd7f6 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  minWidth: '180px',
});

const NavLinks = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '32px',
  alignItems: 'center',
  [theme.breakpoints.down('md')]: {
    gap: '16px',
  },
}));

const NavLink = styled(Button)(({ theme }) => ({
  color: '#c2c6d6',
  fontSize: '16px',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
  padding: '8px 0',
  textDecoration: 'none',
  transition: 'color 0.3s ease',
  '&:hover': {
    color: '#adc6ff',
    backgroundColor: 'transparent',
  },
  [theme.breakpoints.down('md')]: {
    fontSize: '14px',
  },
}));

const ActiveNavLink = styled(NavLink)({
  color: '#adc6ff',
  borderBottom: '2px solid #adc6ff',
  paddingBottom: '6px',
});

const HireButton = styled(Button)(({ theme }) => ({
  background: '#adc6ff',
  color: '#002e6a',
  fontWeight: 'bold',
  fontSize: '16px',
  padding: '8px 24px',
  borderRadius: '8px',
  textTransform: 'none',
  '&:hover': {
    background: '#c9deff',
  },
}));

function Navigation() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <StyledAppBar position="sticky" elevation={0}>
      <Toolbar disableGutters>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo>DEVFOLIO</Logo>
          
          {!isMobile && (
            <NavLinks>
              <ActiveNavLink disableRipple>HOME</ActiveNavLink>
              <NavLink disableRipple>ABOUT</NavLink>
              <NavLink disableRipple>SERVICES</NavLink>
              <NavLink disableRipple>PROJECTS</NavLink>
              <NavLink disableRipple>STACK</NavLink>
              <HireButton>Hire Me</HireButton>
            </NavLinks>
          )}
        </Container>
      </Toolbar>
    </StyledAppBar>
  );
}

export default Navigation;
