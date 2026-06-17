import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Code,
  Favorite,
  Cloud,
  Palette,
  Storage,
  Settings,
} from '@mui/icons-material';

const SectionContainer = styled(Box)({
  padding: '120px 64px',
  background: 'linear-gradient(90deg, #0b1326 0%, #0b1326 100%)',
  overflow: 'hidden',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
});

const TechCard = styled(Paper)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '16px',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '16px',
  minHeight: '180px',
  elevation: 0,
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
    borderColor: 'rgba(173, 198, 255, 0.2)',
  },
}));

const techs = [
  { name: 'JavaScript', icon: Code },
  { name: 'React.js', icon: Favorite },
  { name: 'Node.js', icon: Cloud },
  { name: 'MongoDB', icon: Storage },
  { name: 'Tailwind', icon: Palette },
  { name: 'AWS/Vercel', icon: Settings },
];

function TechStackSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', marginBottom: '64px' }}>
          <Typography
            variant="body2"
            sx={{
              color: '#ffffff',
              fontSize: '16px',
              marginBottom: '32px',
            }}
          >
            My Technical Arsenal
          </Typography>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {techs.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <Grid item xs={6} sm={4} md={2} key={index}>
                <TechCard elevation={0}>
                  <IconComponent
                    sx={{
                      color: '#adc6ff',
                      fontSize: '40px',
                    }}
                  />
                  <Typography
                    sx={{
                      color: '#c2c6d6',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      textAlign: 'center',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {tech.name}
                  </Typography>
                </TechCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </SectionContainer>
  );
}

export default TechStackSection;