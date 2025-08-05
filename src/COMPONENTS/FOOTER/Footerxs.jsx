import React from "react";
import { Box, Typography, Grid, TextField, Button, Card, Divider, useMediaQuery } from "@mui/material";
import { Email, Language, Phone, Facebook, Instagram, YouTube, X } from "@mui/icons-material";
import lifelineLogo from "../../ASSETS/IMAGES/logoxs.png";

const data = [
  {
    type: "icons",
    icons: [Facebook, Instagram, YouTube, X],
  },
  {
    type: "text",
    description: "© Life Line Aid International Canada. All rights reserved",
  },
  {
    type: "text",
    description: "Powered by Hekaya Studio",
  },
];

const footerCards = [
  {
    title: "Emergencies",
    items: ["Palestine", "Sudan", "Yemen", "Nigeria"],
    padding: "0.2rem 1rem 1rem 1rem",    r: "25px",
    bgColor: "rgba(255, 255, 255, 0.1)",

  },
  {
    title: "Resources",
    items: ["Islamic Calendar", "Zakat Calculator", "Prayer Times", "Contact Us"],
    bgColor: "rgba(255, 255, 255, 0.1)",
    padding: "0.2rem 1rem 1rem 1rem",    r: "25px",
  },
  {
    title: "What We Do",
    items: [
      "Emergency Appeal",
      "Orphan Sponsorship",
      "Food Security",
      "Clean Water Supply",
      "Healthcare Aid",
      "Kids Education",
      "Empowering Women",
    ],
    bgColor:
      "linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%), linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))",
    padding: "0.2rem 1rem 1rem 1rem",
    r: "25px",
  },
];

const Footerxs = () => {
  const isXs = useMediaQuery("(max-width:600px)");

  return (
    <>
      <Divider sx={{ width: "100%", height: "1px", backgroundColor: "white", marginBottom: "3rem", marginTop: "3rem" }} />

      <Grid container spacing={0} justifyContent="center">
        {footerCards.map((card, index) => (
          <Grid item xs={4} sm={4} md={3} key={index}>
            <Card
              sx={{
                padding: card.padding,
                background: card.bgColor || "transparent",
                textAlign: "left",
                display: "inline-block",
                alignItems: "left",
                justifyContent: "left",
                boxShadow: "none",
                border: card.cardborder || "0px solid transparent",
                borderRadius: card.r,
                marginBottom: "0.5rem",
              }}
            >
              {card.title && (
                <Typography variant="h6" sx={{ color: "white", fontWeight: "bold", textDecoration: "underline",  fontSize: "16px", margin: "1rem 0rem 0.5rem 0rem" }}>
                  {card.title}
                </Typography>
              )}
              {card.content ||
                card.items?.map((item, i) => (
                  <Typography key={i} sx={{ color: "white", marginBottom: "0.4rem", fontSize: "11px" }}>
                    {item}
                  </Typography>
                ))}
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ mt: 3, px: isXs ? 2 : 8 }}>
      <Grid item xs={12} md={6}>
  <Card
    sx={{
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      borderRadius: "50px",
      padding: "1.2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "none",
    }}
  >
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={4} sm={4}>
        <TextField
          fullWidth
          placeholder=" Your Name"
          variant="outlined"
          sx={{ bgcolor: "rgba(219, 219, 219, 0.1)", borderRadius: 3, borderRadius: "50px" ,width:'110%', '& .MuiOutlinedInput-root': {
            borderRadius: '50px',
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            '& fieldset': {
              border: 'none', // يشيل البوردر الأسود
            },
            '&:hover fieldset': {
              border: 'none', // يشيله عند الهوفر
            },
            '&.Mui-focused fieldset': {
              border: 'none', // يشيله عند الفوكس كمان
            },
          },
          input: {
            color: 'white', // لو عايزة الخط أبيض
          },}}
        />
      </Grid>
      <Grid item xs={4} sm={4}>
        <TextField
          fullWidth
          placeholder="Your Email"
          variant="outlined"
          sx={{ bgcolor: "rgba(255, 255, 255, 0.1) ", borderRadius: 3, borderRadius: "50px",width:'110%', '& .MuiOutlinedInput-root': {
            borderRadius: '50px',
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            '& fieldset': {
              border: 'none', // يشيل البوردر الأسود
            },
            '&:hover fieldset': {
              border: 'none', // يشيله عند الهوفر
            },
            '&.Mui-focused fieldset': {
              border: 'none', // يشيله عند الفوكس كمان
            },
          },
          input: {
            color: 'white', // لو عايزة الخط أبيض
          }, }}
        />
      </Grid>
      <Grid item xs={4} sm={4}>
      <Button
              href="https://www.zeffy.com/embed/donation-form/be-the-lifeline-donate-to-where-its-needed-most?modal=true"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderRadius: { xs: '50px', md: '10px' },
                marginBottom: {xs:'0rem',md:'1rem'},
                background: `linear-gradient(87.99deg, #109247 1.17%, #0D6633 99.12%), linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))`,
                padding: { xs: '0.2rem 1.1rem', md: '0.6rem 1rem' },
                border: '1px solid rgba(255, 255, 255, 0.5)',
                fontSize: { xs: '15px', md: '18px' }
              }}
              variant="contained"
            >
            send
            </Button>
      </Grid>
    </Grid>
  </Card>
</Grid>

        <Grid item xs={12} md={6} sx={{marginTop:'2rem',marginBottom:'-2rem'}}>
  <Grid container spacing={2} alignItems="flex-start" justifyContent={isXs ? "center" : "flex-end"}>
    {/* Part 1: Logo */}
    <Grid item xs={4} sm={4}>
      <Box sx={{ display: "flex", justifyContent: isXs ? "center" : "flex-end" }}>
        <img src={lifelineLogo} alt="Lifeline Aid" style={{ width: "160px",borderRadius:'0px 0px 0px 0px',marginLeft:'2rem',zIndex:0 }} />
      </Box>
    </Grid>

    {/* Part 2: Contact Details */}
    <Grid item xs={4} sm={4}>
      <Box sx={{ textAlign: isXs ? "center" : "center",marginTop:'2.2rem',marginLeft:'2rem'}}>
        <Typography sx={{ color: "white", mb: 0.5 ,fontSize:"8px"}}>
          <Phone sx={{ mr: 1 }} fontSize="10px" /> +1 (514) 647-1353
        </Typography>
        <Typography sx={{ color: "white", mb: 0.5 ,fontSize:"8px"}}>
          <Email sx={{ mr: 1 }} fontSize="10px" /> info@lifelineaid.ca
        </Typography>
        <Typography sx={{ color: "white", mb: 0.5 ,fontSize:"8px"}}>
          <Language sx={{ mr: 1 }} fontSize="10px" /> www.lifelineaid.ca
        </Typography>
      </Box>
    </Grid>

    {/* Part 3: Icons + copyrights */}
    <Grid item xs={4} sm={4}>
      <Box sx={{ textAlign: isXs ? "center" : "right",marginTop:'1.8rem' }}>
        <Box sx={{ display: "flex", justifyContent: isXs ? "center" : "flex-end", gap: 1 }}>
          {data[0].icons.map((Icon, i) => (
            <Icon key={i} sx={{ color: "white", fontSize: 20 }} />
          ))}
        </Box>
        <Typography sx={{ color: "white", fontSize: 8, mt: 1 }}>{data[1].description}</Typography>
        <Typography sx={{ color: "white", fontSize: 8 }}>{data[2].description}</Typography>
      </Box>
    </Grid>
  </Grid>
</Grid>

      </Grid>

     
    </>
  );
};

export default Footerxs;