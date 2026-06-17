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
  Source,
  Code,
  Speed,
  Lightbulb,
  Security,
  Accessibility,
} from '@mui/icons-material';

const SectionContainer = styled(Box)({
  padding: '120px 64px',
  background: 'linear-gradient(180deg, #0b1326 0%, #0f1a35 100%)',
  overflow: 'hidden',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
});

const AchievementCard = styled(Paper)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '16px',
  padding: '32px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '16px',
  minHeight: '200px',
  elevation: 0,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
    borderColor: 'rgba(173, 198, 255, 0.3)',
    transform: 'translateY(-8px)',
  },
}));

const achievements = [
  { title: 'Clean Code', icon: Source },
  { title: 'Fast Development', icon: Speed },
  { title: 'Creative Solutions', icon: Lightbulb },
  { title: 'Secure Systems', icon: Security },
  { title: 'Accessibility', icon: Accessibility },
  { title: 'Full Stack', icon: Code },
];

function AchievementsSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', marginBottom: '64px' }}>
          <Typography
            variant="h4"
            sx={{
              color: '#ffffff',
              fontWeight: 'bold',
              marginBottom: '16px',
            }}
          >
            Core Strengths
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#c2c6d6',
              fontSize: '16px',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Delivering excellence through expertise and innovation
          </Typography>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <AchievementCard elevation={0}>
                  <IconComponent
                    sx={{
                      color: '#adc6ff',
                      fontSize: '40px',
                    }}
                  />
                  <Typography
                    sx={{
                      color: '#ffffff',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    {achievement.title}
                  </Typography>
                </AchievementCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </SectionContainer>
  );
}

export default AchievementsSection;