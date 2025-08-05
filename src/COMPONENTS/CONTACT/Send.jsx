import React from "react";
import { Box, Typography, Grid, TextField, Button, useMediaQuery } from "@mui/material";

const ContactForm = () => {
  const isXs = useMediaQuery("(max-width:600px)");

  return (
    <Box sx={{ px: { xs: 2, md: 16 }, py: 6 }}>
      <Grid container spacing={4} direction={isXs ? "column" : "row"}>
        {/* Form Section */}
        <Grid item xs={12} md={8}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: "#1EC164", mb: 2 }}>
            Send Me <span style={{ color: 'red' }}>A Message</span>
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField  fullWidth placeholder="First name" variant="outlined" sx={inputStyle} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth placeholder="Last name" variant="outlined" sx={inputStyle} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth placeholder="Your Email" variant="outlined" sx={inputStyle} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth placeholder="+880" variant="outlined" sx={inputStyle} />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                placeholder="Type Your Message Here..."
                variant="outlined"
                sx={inputStyle}
              />
            </Grid>
          </Grid>

          <Button
            sx={{
              mt: 3,
              backgroundColor: '#1EC164',
              color: 'white',
              fontWeight: 'bold',
              borderRadius: '20px',
              px: 4,
              py: 1,
              '&:hover': {
                backgroundColor: '#109247',
              },
            }}
          >
            Send Message
          </Button>
        </Grid>

        {/* Green Box Section */}
        <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: isXs ? 'center' : 'start' }}>
          <Box
            sx={{
              backgroundColor: '#1EC164',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              maxWidth: '320px',
              textAlign: 'center',
              fontWeight: 'bold',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
            }}
          >
            Need a quick response? Drop us an email, and our team will get back to you as soon as possible.
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

const inputStyle = {
  backgroundColor: 'rgba(255,255,255,0.1)',
  borderRadius: '10px',
  input: { color: 'white' },
  '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
  '&:hover fieldset': { borderColor: '#1EC164' },
  '&.Mui-focused fieldset': { borderColor: '#1EC164' },
};

export default ContactForm;
