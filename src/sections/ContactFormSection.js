import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Alert,
  CircularProgress,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { CheckCircle, Security } from '@mui/icons-material';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: '120px 64px',
  background: 'linear-gradient(90deg, #0b1326 0%, #0b1326 100%)',
  '@media (max-width: 900px)': {
    padding: '80px 20px',
  },
}));

const FormContainer = styled(Box)(({ theme }) => ({
  backdropFilter: 'blur(12px)',
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '40px',
  padding: '65px',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-96px',
    left: '-96px',
    width: '384px',
    height: '384px',
    borderRadius: '9999px',
    backgroundColor: 'rgba(173, 198, 255, 0.1)',
    filter: 'blur(50px)',
    pointerEvents: 'none',
  },
  [theme.breakpoints.down('md')]: {
    padding: '40px',
    borderRadius: '24px',
  },
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(90deg, #adc6ff 0%, #4cd7f6 100%)',
  color: '#002e6a',
  fontWeight: 'bold',
  fontSize: '18px',
  padding: '20px 32px',
  borderRadius: '16px',
  textTransform: 'none',
  width: '100%',
  '&:hover': {
    background: 'linear-gradient(90deg, #c9deff 0%, #6ae8ff 100%)',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(11, 19, 38, 0.5)',
    borderRadius: '12px',
  },
}));

const APPSCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw6aqhss-PBA5uzTwD0AZ37l-8GM6Te4_6bEVALJpn5m_33hkKQj2ibqlXpynhPeLxu/exec';

function ContactFormSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate fields
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all required fields (Name, Email, Phone)');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });

      const url = `${APPSCRIPT_URL}?${params.toString()}`;

      const response = await fetch(url, {
        method: 'GET',
        mode: 'no-cors',
      });

      // Since mode is no-cors, we can't check response.ok
      // We'll assume success if no error is thrown
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionContainer>
      <Container maxWidth="md">
        <FormContainer>
          {/* Header */}
          <Box sx={{ textAlign: 'center', marginBottom: '48px', position: 'relative', zIndex: 1 }}>
            <Typography
              variant="h2"
              sx={{
                color: '#ffffff',
                fontSize: isMobile ? '36px' : '48px',
                marginBottom: '16px',
              }}
            >
              Let's Build Something Amazing
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#c2c6d6',
                fontSize: '18px',
              }}
            >
              Tell me about your project and I'll show you the best solution.
            </Typography>
          </Box>

          {/* Alerts */}
          {success && (
            <Alert
              severity="success"
              sx={{ marginBottom: '24px', position: 'relative', zIndex: 1 }}
              icon={<CheckCircle />}
            >
              Thank you! Your message has been sent successfully. I'll get back to you soon!
            </Alert>
          )}
          {error && (
            <Alert
              severity="error"
              sx={{ marginBottom: '24px', position: 'relative', zIndex: 1 }}
            >
              {error}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ position: 'relative', zIndex: 1 }}>
            <Grid container spacing={3} sx={{ marginBottom: '24px' }}>
              {/* Name Field */}
              <Grid item xs={12} sm={6}>
                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  Full Name
                </Typography>
                <StyledTextField
                  fullWidth
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  variant="outlined"
                  disabled={loading}
                />
              </Grid>

              {/* Email Field */}
              <Grid item xs={12} sm={6}>
                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  Email Address
                </Typography>
                <StyledTextField
                  fullWidth
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  variant="outlined"
                  disabled={loading}
                />
              </Grid>

              {/* Phone Field */}
              <Grid item xs={12}>
                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  Phone Number
                </Typography>
                <StyledTextField
                  fullWidth
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  required
                  variant="outlined"
                  disabled={loading}
                />
              </Grid>

              {/* Message Field */}
              <Grid item xs={12}>
                <Typography
                  sx={{
                    color: '#c2c6d6',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginBottom: '12px',
                  }}
                >
                  Project Details (Optional)
                </Typography>
                <StyledTextField
                  fullWidth
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your vision, goals, and any specific requirements..."
                  multiline
                  rows={6}
                  variant="outlined"
                  disabled={loading}
                />
              </Grid>
            </Grid>

            {/* Submit Button */}
            <SubmitButton
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{ marginBottom: '24px' }}
            >
              {loading ? (
                <>
                  <CircularProgress size={20} sx={{ marginRight: '8px' }} />
                  Sending...
                </>
              ) : (
                'Get Free Consultation'
              )}
            </SubmitButton>

            {/* Footer Text */}
            <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
              <Security sx={{ color: '#c2c6d6', fontSize: '14px' }} />
              <Typography
                sx={{
                  color: '#c2c6d6',
                  fontSize: '12px',
                  textAlign: 'center',
                }}
              >
                Fast response. Clear communication. No hidden costs.
              </Typography>
            </Box>
          </Box>
        </FormContainer>
      </Container>
    </SectionContainer>
  );
}

export default ContactFormSection;
