import React from "react";
import { Box, Typography, Grid, useMediaQuery } from "@mui/material";
import contactImage from "../../ASSETS/IMAGES/contact.webp"; //     
import { Facebook, Instagram, YouTube ,Email} from "@mui/icons-material";

const ContactInfo = () => {
  const isXs = useMediaQuery("(max-width:600px)");

  return (
    <Box sx={{ px: { xs: 2, md: 16 }, py: 6,textAlign:'left',mt:4 }}>
      <Typography  sx={{ fontWeight: "bold", color: "#1EC164", mb: 0 ,textAlign:'left',  fontSize: { xs: '22px', md: '35px' },
}}>
        Contact <span style={{ color: "red" }}>Us</span>
      </Typography>

      <Grid container spacing={4} sx={{ }} direction={isXs ? "row" : "row"}>
        {/* Left Text Content */}
        <Grid item xs={6} md={6}>
          <Typography  sx={{ color: "white", mb: 1, fontSize: { xs: '20px', md: '25px' },fontWeight:'bold'
 }}>
            Chat, Call or Email
          </Typography>
          <Typography sx={{ color: "white", mb: 2 , fontSize: { xs: '10px', md: '18px' },
}}>
           We’re here to help! Feel free to reach out to us via chat, call, or email for any inquiries or support. Our team is available to assist you with any questions or concerns. Let’s connect!
          </Typography>

<Grid container spacing={1} sx={{ color: "white", mt: 2 }}>
  <Grid item xs={12} md={12}>
    <Typography sx={{ mb: 1, fontSize: { xs: '10px', md: '18px' } }}>
      <strong>Location:</strong><br />
      1550 Enterprise Rd. Suite 230C<br />
      Mississauga, ON L4W 4P4<br />
      Canada
    </Typography>
  </Grid>

  <Grid item xs={6} md={6}>
    <Typography sx={{ mb: 1, fontSize: { xs: '10px', md: '18px' } }}>
      <strong>Email:</strong><br />
      <a href="mailto:info@lifelineaid.ca" style={{ color: 'white', textDecoration: 'none' }}>
        info@lifelineaid.ca
      </a>
    </Typography>
  </Grid>

  <Grid item xs={6} md={6}>
    <Typography sx={{ mb: 1, fontSize: { xs: '10px', md: '18px' } }}>
      <strong>Phone:</strong><br />
      <a href="tel:+15146471353" style={{ color: 'white', textDecoration: 'none' }}>
        +1 (514) 647-1353
      </a>
    </Typography>
  </Grid>

  
</Grid>

        </Grid>

        {/* Right Image */}
        <Grid item xs={6} md={6} sx={{ textAlign: "center" }}>
          <Box
            component="img"
            src={contactImage}
            alt="Contact Us"
            sx={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "30px",
              padding:'6px',
              border: "2px solid white",
              marginTop:{xs:'-1rem',md:'-3rem'}
            }}
          />
        </Grid>
      </Grid>
      <Grid item xs={12}>
   <Box  sx={{ display: 'flex', alignItems: 'left', gap: 1, mt: 3,color:'white' }}>
  <Typography sx={{ fontSize: { xs: '15px', md: '22px' } }}>
    <strong>Follow us on social media:</strong>
    
  </Typography>

  <YouTube sx={{ fontSize: { xs: 20, md: 30 } }} />
  <Instagram sx={{ fontSize: { xs: 20, md: 30 } }} />
  <Facebook sx={{ fontSize: { xs: 20, md: 30 } }} />
</Box>

  </Grid>
    </Box>
  );
};

export default ContactInfo;
