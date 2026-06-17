import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { ExpandMore } from '@mui/icons-material';

const SectionContainer = styled(Box)({
  padding: '120px 64px',
  background: 'linear-gradient(90deg, #0b1326 0%, #0b1326 100%)',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
});

const FAQAccordion = styled(Accordion)(({ theme }) => ({
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(17, 24, 39, 0.7)',
  border: '1px solid rgba(0, 0, 0, 0)',
  borderRadius: '16px',
  margin: '16px 0',
  elevation: 0,
  '&:before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    backgroundColor: 'rgba(17, 24, 39, 0.9)',
  },
}));

const FAQSummary = styled(AccordionSummary)({
  backgroundColor: 'transparent',
  padding: '24px',
  '& .MuiAccordionSummary-content': {
    margin: 0,
  },
});

const FAQDetails = styled(AccordionDetails)({
  backgroundColor: 'transparent',
  padding: '0 24px 24px 24px',
  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
});

const faqs = [
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary depending on scope and complexity. A typical small business website takes 4-8 weeks, while a full-stack application may take 3-6 months. I provide detailed timelines during the initial consultation.',
  },
  {
    question: 'Do you offer maintenance after launch?',
    answer: 'Yes! I offer post-launch support packages including bug fixes, performance optimization, feature updates, and security patches. We can discuss maintenance options during the consultation.',
  },
  {
    question: 'What is your development process?',
    answer: 'My process includes discovery & planning, design, development, testing, deployment, and post-launch support. I maintain regular communication throughout and provide progress updates.',
  },
  {
    question: 'Can you work with my existing codebase?',
    answer: 'Absolutely. I can integrate with, refactor, or extend existing projects. Whether you need bug fixes, feature additions, or code optimization, I\'m equipped to handle it.',
  },
];

function FAQSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <SectionContainer>
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center', marginBottom: '48px' }}>
          <Typography
            variant="body2"
            sx={{
              color: '#ffffff',
              fontSize: '16px',
              marginBottom: '8px',
            }}
          >
            Common Questions
          </Typography>
        </Box>

        <Box>
          {faqs.map((faq, index) => (
            <FAQAccordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`)}
              elevation={0}
            >
              <FAQSummary expandIcon={<ExpandMore sx={{ color: '#adc6ff' }} />}>
                <Typography
                  sx={{
                    color: '#ffffff',
                    fontSize: '18px',
                    fontWeight: 500,
                  }}
                >
                  {faq.question}
                </Typography>
              </FAQSummary>
              <FAQDetails>
                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '16px',
                    lineHeight: '1.6',
                  }}
                >
                  {faq.answer}
                </Typography>
              </FAQDetails>
            </FAQAccordion>
          ))}
        </Box>
      </Container>
    </SectionContainer>
  );
}

export default FAQSection;
