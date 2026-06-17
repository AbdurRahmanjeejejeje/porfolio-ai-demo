import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Grid,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { ArrowRight } from '@mui/icons-material';

const SectionContainer = styled(Box)({
  padding: '120px 64px',
  background: 'rgba(6, 14, 32, 0.5)',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
});

const ProjectCard = styled(Paper)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '24px',
  padding: '9px',
  overflow: 'hidden',
  elevation: 0,
}));

const ProjectImage = styled(Box)({
  width: '100%',
  paddingBottom: '100%',
  position: 'relative',
  backgroundColor: 'rgba(0, 0, 0, 0.2)',
  borderRadius: '16px',
  overflow: 'hidden',
  backgroundImage: 'linear-gradient(135deg, rgba(173, 198, 255, 0.2) 0%, rgba(76, 215, 246, 0.1) 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const projects = [
  {
    title: 'E-Commerce Ecosystem',
    description: 'A full-scale online retail platform featuring real-time inventory tracking, secure Stripe integration, and an advanced admin dashboard for business analytics.',
    tags: ['REACT', 'NODE.JS'],
    hasDemo: true,
    hasCase: true,
  },
  {
    title: 'Enterprise Task Manager',
    description: 'Collaborative task management tool for remote teams, incorporating real-time updates via WebSockets and automated recurring task scheduling.',
    tags: ['EXPRESS', 'POSTGRESQL'],
    hasDemo: true,
    hasCase: false,
  },
];

function ProjectsSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '64px',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <Box>
            <Typography
              sx={{
                color: '#adc6ff',
                fontSize: '16px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '1.6px',
                marginBottom: '8px',
              }}
            >
              PORTFOLIO
            </Typography>
            <Typography variant="h2" sx={{ color: '#ffffff' }}>
              Recent Case Studies
            </Typography>
          </Box>
          <Button
            endIcon={<ArrowRight />}
            sx={{
              color: '#adc6ff',
              fontSize: '16px',
              fontWeight: 'bold',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'transparent',
                color: '#ffffff',
              },
            }}
          >
            View All Projects
          </Button>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '96px' }}>
          {projects.map((project, index) => (
            <Grid container spacing={6} key={index} alignItems="center">
              {index % 2 === 0 ? (
                <>
                  {/* Image Left */}
                  <Grid item xs={12} md={6}>
                    <ProjectCard elevation={0}>
                      <ProjectImage />
                    </ProjectCard>
                  </Grid>
                  {/* Content Right */}
                  <Grid item xs={12} md={6}>
                    <ContentCard project={project} />
                  </Grid>
                </>
              ) : (
                <>
                  {/* Content Left */}
                  <Grid item xs={12} md={6}>
                    <ContentCard project={project} />
                  </Grid>
                  {/* Image Right */}
                  <Grid item xs={12} md={6}>
                    <ProjectCard elevation={0}>
                      <ProjectImage />
                    </ProjectCard>
                  </Grid>
                </>
              )}
            </Grid>
          ))}
        </Box>
      </Container>
    </SectionContainer>
  );
}

function ContentCard({ project }) {
  return (
    <Box>
      <Box sx={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        {project.tags.map((tag, index) => (
          <Chip
            key={index}
            label={tag}
            sx={{
              backgroundColor: index === 0 ? 'rgba(173, 198, 255, 0.1)' : 'rgba(76, 215, 246, 0.1)',
              color: index === 0 ? '#adc6ff' : '#4cd7f6',
              fontSize: '12px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
            }}
          />
        ))}
      </Box>
      <Typography
        variant="h3"
        sx={{
          color: '#ffffff',
          fontSize: '32px',
          marginBottom: '24px',
          fontWeight: 'bold',
        }}
      >
        {project.title}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: '#c2c6d6',
          fontSize: '18px',
          lineHeight: '1.5',
          marginBottom: '24px',
        }}
      >
        {project.description}
      </Typography>
      <Box sx={{ display: 'flex', gap: '16px' }}>
        {project.hasDemo && (
          <Button
            sx={{
              color: '#ffffff',
              fontWeight: 'bold',
              fontSize: '16px',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'transparent',
              },
            }}
            endIcon={<ArrowRight fontSize="small" />}
          >
            Live Demo
          </Button>
        )}
        {project.hasCase && (
          <Button
            sx={{
              color: '#ffffff',
              fontWeight: 'bold',
              fontSize: '16px',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'transparent',
              },
            }}
            endIcon={<ArrowRight fontSize="small" />}
          >
            Case Study
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default ProjectsSection;
