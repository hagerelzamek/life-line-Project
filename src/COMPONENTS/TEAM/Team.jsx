import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActionArea, Divider, Button } from '@mui/material';
import bg2 from '../../ASSETS//IMAGES/bg2.webp';
import vest from '../../ASSETS//IMAGES/vest.webp';

const Team = () => {
    return (
      <>
              <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", marginBottom: "0rem",display:{xs:'flex',md:'none'} }} />
      
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: 'auto', md: '100vh' },
          padding: { xs: "0rem 1rem", md: "1rem 2rem" },
          backgroundColor: 'transparent',

        }}
      >
        
        {/* Background Image */}
        <Box
          component="img"
          src={bg2}
          alt="Current Project Banner"
          sx={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "1600px",
            zIndex: 0,
            display: { xs: 'none', sm: 'flex' },
            backgroundColor: 'transparent',
            display:{xs:'none',sm:'flex',md:'flex'}

          }}
        />

        <Grid container spacing={{ xs: 2, md: 4 }} columns={16} alignItems="center">
          <Grid item xs={8} md={8}>
            <Box sx={{ width: '100%', margin: { xs: '2rem 0', md: '7rem 6rem' }, textAlign: "left", position: 'relative', zIndex: 5 }}>
              <Typography 
                sx={{ color: 'rgba(30, 193, 100, 1)', fontSize: { xs: '2rem', md: '3rem' } }} 
                fontWeight="bold" 
                textAlign="left" 
                gutterBottom
              >
                Join Team <span style={{ color: 'red' }}>Life Line </span>
              </Typography>

              <Typography 
                sx={{ color: 'white', fontSize: { xs: '0.7rem', md: '1.2rem' }, maxWidth: '350px', mb: 2 }} 
                variant="body1"
                textAlign="left"
              >
                As a volunteer with LIFE LINE AID, you’re not just participating in our projects; you’re an integral part of our identity and success. Sign up today to join this transformative journey, where every individual is cherished, and every effort contributes significantly.
              </Typography>

              <Button
                href="https://www.zeffy.com/embed/donation-form/be-the-lifeline-donate-to-where-its-needed-most?modal=true"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  borderRadius: '10px',
                  marginBottom: '1rem',
                  background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%)`,
                  padding: { xs: '0.5rem 1rem', md: '0.6rem 1rem' },
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  fontSize: { xs: '0.8rem', md: '1rem' }
                }}
                variant="contained"
              >
                Join Us
              </Button>
            </Box>
          </Grid>

          <Grid item xs={7} md={8}>
            <Box
              component="img"
              src={vest}
              alt="Vest Image"
              sx={{
                marginTop: { xs: '0rem', md: '0rem' },
                width: { xs: '120%', md: '40%' },
                position: { xs: 'relative', md: 'absolute' },
                top: { md: 0 },
                left: { xs:'-20%',md: '50%' },
                zIndex: 4,
              }}
            />
          </Grid>
        </Grid>
        
      </Box>
      <Divider sx={{ width: "100%", height: "2px", backgroundColor: "white", marginBottom: "0rem",display:{xs:'flex',md:'none'} }} />
      </>
    );
}

export default Team;