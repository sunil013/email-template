import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  IconButton,
  Card,
  CardContent,
  Snackbar,
  Alert,
  Chip,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Send as SendIcon,
  ContentCopy as CopyIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';

const DEFAULT_SUBJECT = 'Daily Work Timings';
const DEFAULT_BODY = `Hi,

[TIMINGS_TABLE]

Thanks`;

function TimingsTool() {
  // State management
  const [toEmail, setToEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [timings, setTimings] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Load initial values from localStorage on component mount
  useEffect(() => {
    const storedEmail = localStorage.getItem('timingsTool_toEmail');
    const storedSubject = localStorage.getItem('timingsTool_subject');
    const storedBody = localStorage.getItem('timingsTool_body');

    if (storedEmail) setToEmail(storedEmail);
    if (storedSubject) setSubject(storedSubject);
    else setSubject(DEFAULT_SUBJECT);
    if (storedBody) setBody(storedBody);
    else setBody(DEFAULT_BODY);
  }, []);

  // Save to localStorage whenever values change
  useEffect(() => {
    if (toEmail) localStorage.setItem('timingsTool_toEmail', toEmail);
  }, [toEmail]);

  useEffect(() => {
    if (subject) localStorage.setItem('timingsTool_subject', subject);
  }, [subject]);

  useEffect(() => {
    if (body) localStorage.setItem('timingsTool_body', body);
  }, [body]);

  // Handler to add a new timing entry
  const handleAddDay = () => {
    const today = dayjs();
    const newTiming = {
      id: Date.now(),
      date: today,
      isWorkFromHome: false,
      login: today.hour(8).minute(10),
      logout: today.hour(16).minute(40),
    };
    setTimings([...timings, newTiming]);
  };

  // Handler to remove a timing entry by id
  const handleRemoveTiming = (id) => {
    setTimings(timings.filter((timing) => timing.id !== id));
  };

  // Handler to update a specific timing entry
  const handleUpdateTiming = (id, field, value) => {
    setTimings(
      timings.map((timing) =>
        timing.id === id ? { ...timing, [field]: value } : timing
      )
    );
  };

  // Format timings array into a human-readable string
  const formatTimingsForEmail = () => {
    if (timings.length === 0) {
      return 'No timings added yet.';
    }

    return timings
      .map((timing) => {
        const dateStr = timing.date.format('MMMM DD, YYYY');
        
        if (timing.isWorkFromHome) {
          return `${dateStr}\nWork from home`;
        } else {
          const loginStr = timing.login.format('hh:mm A');
          const logoutStr = timing.logout.format('hh:mm A');
          return `${dateStr}\nLogin: ${loginStr}\nLogout: ${logoutStr}`;
        }
      })
      .join('\n\n');
  };

  // Generate the final email content
  const generateEmailContent = () => {
    const formattedTimings = formatTimingsForEmail();
    return body.replace('[TIMINGS_TABLE]', formattedTimings);
  };

  // Handler for the "Copy Email" button
  const handleCopyEmail = () => {
    if (timings.length === 0) {
      showSnackbar('Please add at least one timing entry.', 'warning');
      return;
    }

    const emailContent = generateEmailContent();
    
    navigator.clipboard
      .writeText(emailContent)
      .then(() => {
        showSnackbar('Email content copied to clipboard!', 'success');
      })
      .catch(() => {
        showSnackbar('Failed to copy to clipboard.', 'error');
      });
  };

  // Handler for the "Send Mail" button - Opens Gmail
  const handleSendMail = () => {
    if (!toEmail) {
      showSnackbar('Please enter a recipient email address.', 'warning');
      return;
    }

    if (timings.length === 0) {
      showSnackbar('Please add at least one timing entry.', 'warning');
      return;
    }

    const finalEmailBody = generateEmailContent();
    const encodedSubject = encodeURIComponent(subject);

    // Copy the email body to clipboard first
    navigator.clipboard
      .writeText(finalEmailBody)
      .then(() => {
        // Small delay to ensure clipboard is ready
        setTimeout(() => {
          // Open Gmail compose in new tab with recipient and subject
          const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(toEmail)}&su=${encodedSubject}`;
          window.open(gmailUrl, '_blank');
          
          showSnackbar('✅ Email body copied! Press Ctrl+V (Cmd+V on Mac) to paste in Gmail.', 'success');
        }, 100);
      })
      .catch((error) => {
        console.error('Failed to copy to clipboard:', error);
        showSnackbar('Failed to copy to clipboard. Please use "Copy to Clipboard" button.', 'error');
      });
  };

  // Show snackbar notification
  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="md" sx={{ py: 6 }}>
        {/* Header */}
        <Box sx={{ mb: 5, textAlign: 'center' }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom
            sx={{ 
              fontWeight: 700,
              background: 'linear-gradient(45deg, #2E7D32 30%, #0288D1 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Work Timings Generator
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Generate and send your work timings with ease
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Email Configuration Card */}
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                  Recipient Email
                </Typography>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={toEmail}
                  onChange={(e) => setToEmail(e.target.value)}
                  placeholder="recipient@example.com"
                  variant="outlined"
                  size="medium"
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Timings Section */}
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">
                    Work Timings
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddDay}
                    size="medium"
                  >
                    Add Day
                  </Button>
                </Box>
                
                {timings.length === 0 ? (
                  <Box 
                    sx={{ 
                      textAlign: 'center', 
                      py: 6,
                      border: '2px dashed #e0e0e0',
                      borderRadius: 2,
                      backgroundColor: '#fafafa'
                    }}
                  >
                    <Typography color="text.secondary" variant="body1">
                      No timings added yet. Click "Add Day" to get started.
                    </Typography>
                  </Box>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {timings.map((timing, index) => (
                      <Card key={timing.id} variant="outlined" sx={{ backgroundColor: '#fafafa' }}>
                        <CardContent sx={{ p: 2 }}>
                          <Grid container spacing={2} alignItems="center">
                            <Grid item xs={12} sm={3}>
                              <DatePicker
                                label="Date"
                                value={timing.date}
                                onChange={(newValue) => handleUpdateTiming(timing.id, 'date', newValue)}
                                slotProps={{ textField: { fullWidth: true, size: 'medium' } }}
                              />
                            </Grid>
                            <Grid item xs={12} sm={2}>
                              <Button
                                fullWidth
                                variant={timing.isWorkFromHome ? 'contained' : 'outlined'}
                                color={timing.isWorkFromHome ? 'success' : 'inherit'}
                                onClick={() => handleUpdateTiming(timing.id, 'isWorkFromHome', !timing.isWorkFromHome)}
                                size="medium"
                              >
                                WFH
                              </Button>
                            </Grid>
                            {!timing.isWorkFromHome && (
                              <>
                                <Grid item xs={5} sm={3}>
                                  <TimePicker
                                    label="Login"
                                    value={timing.login}
                                    onChange={(newValue) => handleUpdateTiming(timing.id, 'login', newValue)}
                                    slotProps={{ textField: { fullWidth: true, size: 'medium' } }}
                                  />
                                </Grid>
                                <Grid item xs={5} sm={3}>
                                  <TimePicker
                                    label="Logout"
                                    value={timing.logout}
                                    onChange={(newValue) => handleUpdateTiming(timing.id, 'logout', newValue)}
                                    slotProps={{ textField: { fullWidth: true, size: 'medium' } }}
                                  />
                                </Grid>
                              </>
                            )}
                            <Grid item xs={2} sm={1} sx={{ textAlign: 'center' }}>
                              <IconButton
                                color="error"
                                onClick={() => handleRemoveTiming(timing.id)}
                                aria-label="delete"
                                size="medium"
                              >
                                <DeleteIcon />
                              </IconButton>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Subject and Body Template */}
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                  Email Template
                </Typography>
                
                <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Typography variant="body2" color="text.secondary">
                    Use
                  </Typography>
                  <Chip label="[TIMINGS_TABLE]" size="small" color="primary" variant="outlined" />
                  <Typography variant="body2" color="text.secondary">
                    as a placeholder. Format will be: Date, Login/Logout times, or "Work from home"
                  </Typography>
                </Box>

                <TextField
                  fullWidth
                  label="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  variant="outlined"
                  margin="normal"
                  required
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Email Body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  multiline
                  rows={10}
                  variant="outlined"
                  required
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Action Buttons */}
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<CopyIcon />}
                    onClick={handleCopyEmail}
                    sx={{ 
                      minWidth: 160,
                      py: 1.5,
                      fontSize: '1rem'
                    }}
                  >
                    Copy to Clipboard
                  </Button>
                  <Button
                    variant="contained"
                    color="success"
                    size="large"
                    startIcon={<SendIcon />}
                    onClick={handleSendMail}
                    sx={{ 
                      minWidth: 160,
                      py: 1.5,
                      fontSize: '1rem'
                    }}
                  >
                    Open Gmail
                  </Button>
                </Box>
                <Box 
                  sx={{ 
                    mt: 2, 
                    p: 2, 
                    backgroundColor: '#e3f2fd',
                    borderRadius: 2,
                    border: '1px solid #90caf9'
                  }}
                >
                  <Typography variant="body2" color="primary" sx={{ fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                    📋 How to use:
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block' }}>
                    1️⃣ Click "Open Gmail" → Gmail opens with recipient & subject
                    <br />
                    2️⃣ Press <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong> on Mac) to paste the email body
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </LocalizationProvider>
  );
}

export default TimingsTool;

