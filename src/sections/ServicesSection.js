import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Palette,
  Storage,
  Rocket,
  CheckCircle,
} from '@mui/icons-material';

const SectionContainer = styled(Box)({
  padding: '120px 64px',
  background: 'linear-gradient(90deg, #0b1326 0%, #0b1326 100%)',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
});

const ServiceCard = styled(Paper)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '24px',
  padding: '33px',
  overflow: 'hidden',
  position: 'relative',
  elevation: 0,
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
    borderColor: 'rgba(173, 198, 255, 0.2)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-16px',
    right: '-16px',
    width: '96px',
    height: '96px',
    borderRadius: '9999px',
    backgroundColor: 'rgba(173, 198, 255, 0.05)',
    filter: 'blur(20px)',
  },
}));

const services = [
  {
    title: 'Frontend Development',
    icon: Palette,
    items: ['Pixel Perfect UI', 'Interactive Animations', 'Accessibility Focused'],
  },
  {
    title: 'Backend & APIs',
    icon: Storage,
    items: ['RESTful & GraphQL', 'Serverless Architecture', 'Database Management'],
  },
  {
    title: 'Full Stack Package',
    icon: Rocket,
    items: ['MVP Development', 'Custom SaaS Solutions', 'Scalable Systems'],
  },
];

function ServicesSection() {
  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <Box sx={{ marginBottom: '64px' }}>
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
            MY SERVICES
          </Typography>
          <Typography variant="h2" sx={{ color: '#ffffff' }}>
            Engineering Excellence
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <ServiceCard elevation={0}>
                  <IconComponent
                    sx={{
                      color: '#adc6ff',
                      fontSize: '30px',
                      marginBottom: '16px',
                    }}
                  />
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#ffffff',
                      fontSize: '24px',
                      marginBottom: '16px',
                      fontWeight: 'normal',
                    }}
                  >
                    {service.title}
                  </Typography>
                  <List sx={{ padding: 0 }}>
                    {service.items.map((item, itemIndex) => (
                      <ListItem
                        key={itemIndex}
                        sx={{
                          padding: '12px 0',
                          alignItems: 'flex-start',
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: '24px',
                            marginRight: '8px',
                            color: '#adc6ff',
                          }}
                        >
                          <CheckCircle fontSize="small" />
                        </ListItemIcon>
                        <ListItemText
                          primary={item}
                          primaryTypographyProps={{
                            sx: {
                              color: '#c2c6d6',
                              fontSize: '16px',
                              fontWeight: 400,
                            },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </ServiceCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </SectionContainer>
  );
}

export default ServicesSection;